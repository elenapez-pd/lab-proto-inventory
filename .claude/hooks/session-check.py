#!/usr/bin/env python3
"""Flatpay Lab session check (SessionStart hook).

Looks for five things and, if any apply, hands Claude a short note to relay to the
user (Claude asks before running anything):
  1. required plugins that are not installed
  2. this clone is behind its own origin
  3. a newer version of the starter this repo was created from
  4. a weekly reminder to sign in to OAuth MCP servers (/mcp)
  5. GitHub access not set up (no package token, or gh missing / signed out)

Never prints tokens. Any failure (offline, no gh, no git) is silent: exit 0, no output.
Network checks are throttled; state lives in ~/.cache/flatpay-lab-ship.
"""
import json, os, pathlib, subprocess, sys, time

try:
    root = pathlib.Path(os.environ.get("CLAUDE_PROJECT_DIR") or os.getcwd())
    cfg = json.loads((root / ".claude" / "starter.json").read_text())
except Exception:
    sys.exit(0)

home = pathlib.Path.home()
cache = pathlib.Path(os.environ.get("XDG_CACHE_HOME") or home / ".cache") / "flatpay-lab-ship"
repo_key = root.name


def run(cmd, timeout=8):
    try:
        r = subprocess.run(cmd, cwd=root, capture_output=True, text=True, timeout=timeout)
        return r.stdout.strip() if r.returncode == 0 else None
    except Exception:
        return None


def due(name, hours):
    """True if the throttled check `name` has not run in the last `hours`."""
    stamp = cache / f"{name}-{repo_key}"
    try:
        return time.time() - stamp.stat().st_mtime > hours * 3600
    except FileNotFoundError:
        return True


def mark(name):
    try:
        cache.mkdir(parents=True, exist_ok=True)
        (cache / f"{name}-{repo_key}").touch()
    except Exception:
        pass


notes = []

# 1. required plugins ---------------------------------------------------------
try:
    plugins_dir = home / ".claude" / "plugins"
    installed = json.loads((plugins_dir / "installed_plugins.json").read_text()).get("plugins", {})
    try:
        known = json.loads((plugins_dir / "known_marketplaces.json").read_text())
    except Exception:
        known = {}

    def is_installed(spec):
        for e in installed.get(spec, []):
            if e.get("scope") == "user" or e.get("projectPath") == str(root):
                return True
        return False

    missing = [p for p in cfg.get("plugins", []) if not is_installed(p)]
    if missing:
        cmds = []
        for name, repo in cfg.get("marketplaces", {}).items():
            if name not in known and any(m.endswith("@" + name) for m in missing):
                cmds.append(f"claude plugin marketplace add {repo}")
        cmds += [f"claude plugin install {m} --scope project" for m in missing]
        notes.append(
            "Required plugins are not installed: " + ", ".join(missing) + ". "
            "Offer to run, in order: " + "; ".join(cmds) + ". Then they must restart Claude Code."
        )
except Exception:
    pass

# 2. clone behind origin ------------------------------------------------------
try:
    if due("behind", 6) and run(["git", "rev-parse", "--git-dir"]):
        upstream = run(["git", "rev-parse", "--abbrev-ref", "@{u}"])
        if upstream:
            run(["git", "fetch", "--quiet", "--no-tags"], timeout=12)
            behind = int(run(["git", "rev-list", "--count", "HEAD..@{u}"]) or 0)
            mark("behind")
            if behind:
                dirty = bool(run(["git", "status", "--porcelain"]))
                branch = run(["git", "rev-parse", "--abbrev-ref", "HEAD"])
                notes.append(
                    f"This clone is {behind} commit(s) behind {upstream}. "
                    + ("There are uncommitted changes, so do not pull until the user decides what to do with them."
                       if dirty else f"The working tree is clean; offer `git pull --ff-only` on {branch}.")
                )
except Exception:
    pass

# 3. newer starter ------------------------------------------------------------
try:
    starter = cfg.get("starter")
    origin = run(["git", "remote", "get-url", "origin"]) or ""
    is_starter_itself = bool(starter) and origin.rstrip("/").removesuffix(".git").endswith(starter.split("/")[-1])
    if starter and not is_starter_itself and due("starter", 12):
        raw = run(["gh", "api", f"repos/{starter}/contents/.claude/starter.json",
                   "-H", "Accept: application/vnd.github.raw"], timeout=10)
        if raw:
            mark("starter")
            latest = json.loads(raw).get("version", 0)
            have = cfg.get("version", 0)
            if latest > have:
                notes.append(
                    f"A newer version of the starter ({starter}) exists: v{latest}, this repo is on v{have}. "
                    "Offer to run /update-starter, which updates only the shared Flatpay Lab files "
                    "(skills, hooks, settings, .vercelignore) and opens a PR. It never touches the user's own work."
                )
except Exception:
    pass

# 5. GitHub access not set up --------------------------------------------------
try:
    import shutil
    npmrc = home / ".npmrc"
    has_pkg_token = bool(os.environ.get("GITHUB_TOKEN"))
    if not has_pkg_token and npmrc.exists():
        has_pkg_token = any(
            l.startswith("//npm.pkg.github.com/:_authToken=") and len(l.strip()) > len("//npm.pkg.github.com/:_authToken=")
            for l in npmrc.read_text().splitlines()
        )
    gradle_ok = True
    if (root / "gradlew").exists():
        gp = home / ".gradle" / "gradle.properties"
        gradle_ok = gp.exists() and any(l.startswith("gpr.key=") and len(l.strip()) > 8 for l in gp.read_text().splitlines())
    gh_ok = bool(shutil.which("gh")) and run(["gh", "auth", "status"], timeout=6) is not None
    problems = []
    if not has_pkg_token:
        problems.append("the Flatpay design-system packages cannot be installed (no package token)")
    if not gradle_ok:
        problems.append("Gradle cannot download the design system (no credentials in ~/.gradle/gradle.properties)")
    if not gh_ok:
        problems.append("the GitHub tool is missing or not signed in")
    if problems:
        notes.append(
            "GitHub access is not set up on this computer: " + "; ".join(problems) + ". "
            "Offer to run /product-assistant:setup-github (they should choose the publishing option for their project; if the "
            "product-assistant plugin is not installed yet, install it first as listed above). It guides the user step by step in plain language "
            "(assume they are not technical). "
            "Never ask them to paste a token into the chat."
        )
except Exception:
    pass

# 4. weekly MCP sign-in reminder ----------------------------------------------
try:
    servers = cfg.get("mcpAuth", [])
    if servers and due("mcp-auth", 24 * 7):
        mark("mcp-auth")
        notes.append(
            "Weekly reminder: these MCP servers need a browser sign-in: " + ", ".join(servers) + ". "
            "Suggest the user runs /mcp and signs in to any that show 'needs authentication'."
        )
except Exception:
    pass

if notes:
    text = (
        "Flatpay Lab setup check. Before starting the user's task, tell them the points below in a short "
        "bullet list and offer to fix each. Do not run any command until they agree.\n- " + "\n- ".join(notes)
    )
    print(json.dumps({"hookSpecificOutput": {"hookEventName": "SessionStart", "additionalContext": text}}))
