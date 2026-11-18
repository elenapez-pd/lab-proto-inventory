#!/usr/bin/env python3
"""Merge the starter's .claude/settings.json into the project's, keeping the user's own entries.

usage: merge_settings.py <project settings.json> <starter settings.json>
- enabledPlugins / extraKnownMarketplaces: add what the starter lists; never override a key
  the project already has (so a user's explicit `false` is respected).
- hooks: add any starter hook command the project does not already run.
- every other key is left exactly as the project has it.
"""
import json, pathlib, sys

mine_p, theirs_p = map(pathlib.Path, sys.argv[1:3])
mine = json.loads(mine_p.read_text()) if mine_p.exists() else {}
theirs = json.loads(theirs_p.read_text())

for key in ("enabledPlugins", "extraKnownMarketplaces"):
    for k, v in theirs.get(key, {}).items():
        mine.setdefault(key, {}).setdefault(k, v)

for event, groups in theirs.get("hooks", {}).items():
    existing = mine.setdefault("hooks", {}).setdefault(event, [])
    have = {h.get("command") for g in existing for h in g.get("hooks", [])}
    for g in groups:
        if any(h.get("command") not in have for h in g.get("hooks", [])):
            existing.append(g)

mine_p.parent.mkdir(parents=True, exist_ok=True)
mine_p.write_text(json.dumps(mine, indent=2) + "\n")
print(f"merged {theirs_p} into {mine_p}")
