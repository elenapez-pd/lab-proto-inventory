"use client";

import { useState } from "react";
import {
  Badge,
  IconButton,
  NavigationLayout,
  PageLayout,
  Paragraph,
  type TNavigationEntry,
  type TNavigationRenderLink,
} from "@flatpay-dk/designsystem";
import { Search } from "@flatpay-miscellaneous/proto-portal-kit";
import {
  MdAccountBalance,
  MdAccountCircle,
  MdDevicesOther,
  MdHelpOutline,
  MdHome,
  MdPayments,
  MdPeople,
  MdSettings,
  MdSwapHoriz,
  MdTextSnippet,
} from "react-icons/md";
import "../designsystem/i18n";

/*
 * Demo for NavigationLayout, embedded on the home page showcase. It is a full
 * viewport shell, so it lives on its own route. Links are intercepted so the
 * prototype stays on one page and only the active item changes.
 */

const ITEMS: TNavigationEntry[] = [
  { label: "Frontpage", href: "/frontpage", icon: MdHome },
  { label: "Payments", href: "/payments", icon: MdSwapHoriz },
  { label: "Payouts", href: "/payouts", icon: MdPayments, badge: <Badge label="New" color="success" /> },
  { label: "Reports", href: "/reports", icon: MdTextSnippet },
  "divider",
  {
    group: "Manage",
    items: [
      {
        label: "Devices",
        icon: MdDevicesOther,
        children: [
          { label: "Terminals", href: "/devices/terminals" },
          { label: "Printers", href: "/devices/printers" },
        ],
      },
      {
        label: "Staff",
        icon: MdPeople,
        children: [
          { label: "Employees", href: "/staff/employees" },
          { label: "Roles", href: "/staff/roles" },
        ],
      },
      { label: "Accounting", href: "/accounting", icon: MdAccountBalance },
      { label: "Location settings", href: "/settings", icon: MdSettings },
    ],
  },
];

const LABELS: Record<string, string> = {
  "/frontpage": "Frontpage",
  "/payments": "Payments",
  "/payouts": "Payouts",
  "/reports": "Reports",
  "/devices/terminals": "Terminals",
  "/devices/printers": "Printers",
  "/staff/employees": "Employees",
  "/staff/roles": "Roles",
  "/accounting": "Accounting",
  "/settings": "Location settings",
};

const LOCATIONS = [
  { merchant: "Ristorantes Argentinos Streetfood ApS", location: "Berlin West" },
  { merchant: "Ristorantes Argentinos Streetfood ApS", location: "Copenhagen Central" },
] as const;

export default function NavigationDemo() {
  const [active, setActive] = useState("/payouts");
  const [currentName, setCurrentName] = useState<string>("Berlin West");
  const [search, setSearch] = useState("");

  const renderLink: TNavigationRenderLink = ({ href, onClick, children, ...rest }) => (
    <a
      href={href}
      {...rest}
      onClick={(event) => {
        event.preventDefault();
        setActive(href);
        onClick();
      }}
    >
      {children}
    </a>
  );

  const current = LOCATIONS.find((option) => option.location === currentName) ?? LOCATIONS[0]!;
  const location = {
    ...current,
    options: [
      LOCATIONS.map((option) => ({
        ...option,
        selected: option.location === currentName,
        onSelect: () => setCurrentName(option.location),
      })),
    ],
  };

  return (
    <NavigationLayout
      items={ITEMS}
      location={location}
      activeHref={active}
      renderLink={renderLink}
      search={
        <Search
          value={search}
          onValueChange={setSearch}
          placeholder="Search the portal..."
          aria-label="Search the portal"
          size="sm"
        />
      }
      utility={
        <>
          <IconButton variant="transparent" type="button" Icon={MdHelpOutline} label="Help" />
          <IconButton variant="transparent" type="button" Icon={MdAccountCircle} label="Account" />
        </>
      }
    >
      <PageLayout
        header={{
          title: LABELS[active] ?? "Page",
          description: `${location.location}. Pick another item in the sidebar to move the active state.`,
        }}
      >
        <Paragraph label="Page content renders here, inside the shell's main area." />
      </PageLayout>
    </NavigationLayout>
  );
}
