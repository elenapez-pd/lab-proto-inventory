"use client";

import { useState } from "react";
import { Button, Paragraph } from "@flatpay-dk/designsystem";
import {
  AnimatedSuccessMark,
  Avatar,
  AvatarGroup,
  CallToAction,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Chart,
  CoachMark,
  ColumnsMenu,
  Combobox,
  CopyField,
  Currency,
  DATE_FILTER_DEFAULT_PRESETS,
  DataRow,
  DateFilterPicker,
  DatePicker,
  DateRangePicker,
  DateTime,
  DateTimeRange,
  DetailField,
  Drawer,
  DrawerBody,
  DrawerFooter,
  DrawerHeader,
  Duration,
  Faq,
  FaqItem,
  FilterBar,
  FilterDrawer,
  FilterSearchField,
  FiltersIconButton,
  FlatpayLogo,
  FlatpayMarque,
  Hero,
  Link,
  MetricCard,
  MetricsGroup,
  MobileFilterBar,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  NavCard,
  PERIOD_PRESET_SUBSETS,
  Pagination,
  PartnerBlock,
  Search,
  SegmentedControl,
  Sheet,
  SheetBody,
  SheetFooter,
  SheetHeader,
  StatementBlock,
  SuccessScreen,
  SummaryBox,
  Tabs,
  Testimonial,
  Timeline,
  TransferAvatar,
  TransferGroup,
  TransferRow,
  formatCurrency,
  formatDateTime,
  formatDuration,
  formatPeriodLabel,
  resolvePeriod,
  useAnimatedNumber,
  useTabs,
  type DateFilterValue,
  type DateRange,
  type FilterDef,
  type MonthValue,
  type PeriodPreset,
  type SearchSuggestion,
} from "@flatpay-miscellaneous/proto-portal-kit";
import {
  MdBolt,
  MdOutlineDescription,
  MdOutlineSettings,
  MdStorefront,
} from "react-icons/md";
import { Demo, Example, ROW } from "./shared";

/*
 * Showcase of the components exported by
 * @flatpay-miscellaneous/proto-portal-kit@10.1.0. Props follow the package's
 * type declarations. The kit builds on @flatpay-dk/designsystem, so the base
 * primitives (Button, inputs, tables, page shell) are on the designsystem
 * side above. This section covers what the kit adds on top.
 */

export const PORTAL_KIT_SECTIONS = [
  { id: "kit-formatting", title: "Formatting" },
  { id: "kit-identity", title: "Identity & links" },
  { id: "kit-metrics", title: "Metrics & charts" },
  { id: "kit-data", title: "Data display" },
  { id: "kit-navigation", title: "Navigation & filters" },
  { id: "kit-pickers", title: "Pickers" },
  { id: "kit-overlays", title: "Dialogs" },
  { id: "kit-marketing", title: "Landing & success" },
] as const;

const NOW = new Date("2026-10-18T14:30:00Z");
const HOUR = 3_600_000;

const FILTERS: FilterDef[] = [
  { id: "status", label: "Status", options: ["Paid", "Pending", "Failed"] },
  { id: "terminal", label: "Terminal", options: ["Counter 1", "Counter 2"] },
];

const COLUMNS = [
  { id: "date", label: "Date" },
  { id: "description", label: "Description" },
  { id: "amount", label: "Amount" },
];

const SEARCH_ITEMS: SearchSuggestion[] = [
  { id: "1", label: "Copenhagen Central", description: "Location" },
  { id: "2", label: "Counter 1", description: "Terminal" },
  { id: "3", label: "Settlement 2026-10", description: "Report" },
];

const WEEK = [
  { day: "Mon", sales: 1240, previous: 980 },
  { day: "Tue", sales: 1520, previous: 1310 },
  { day: "Wed", sales: 980, previous: 1100 },
  { day: "Thu", sales: 1810, previous: 1500 },
  { day: "Fri", sales: 2460, previous: 2100 },
  { day: "Sat", sales: 3120, previous: 2890 },
  { day: "Sun", sales: 1730, previous: 1650 },
];

const TREND = [
  { x: new Date("2026-10-01"), y: 4200 },
  { x: new Date("2026-10-05"), y: 5100 },
  { x: new Date("2026-10-09"), y: 4700 },
  { x: new Date("2026-10-13"), y: 6200 },
  { x: new Date("2026-10-17"), y: 5900 },
];

const COUNTRIES = [
  { value: "dk", label: "Denmark", description: "DKK" },
  { value: "se", label: "Sweden", description: "SEK" },
  { value: "no", label: "Norway", description: "NOK" },
  { value: "fi", label: "Finland", description: "EUR" },
  { value: "is", label: "Iceland", description: "ISK", disabled: true },
];

function ComboboxDemo() {
  const [country, setCountry] = useState<string | null>("dk");
  const [markets, setMarkets] = useState<string[]>(["dk", "se"]);
  return (
    <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
      <Combobox
        label="Country"
        placeholder="Search countries"
        options={COUNTRIES}
        value={country}
        onValueChange={setCountry}
      />
      <Combobox
        multiple
        showSelectAll
        label="Markets"
        placeholder="Search markets"
        options={COUNTRIES}
        value={markets}
        onValueChange={setMarkets}
      />
    </div>
  );
}

function DatePickersDemo() {
  const [day, setDay] = useState<Date | null>(new Date("2026-10-18"));
  const [typed, setTyped] = useState<Date | null>(null);
  const [month, setMonth] = useState<MonthValue | null>({ year: 2026, month: 10 });
  const [range, setRange] = useState<DateRange | null>(null);
  return (
    <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
      <DatePicker label="Date" value={day} onValueChange={setDay} />
      <DatePicker
        variant="typeable"
        label="Payout date"
        helpText="Type dd/MM/yyyy or pick from the calendar"
        value={typed}
        onValueChange={setTyped}
      />
      <DatePicker granularity="month" label="Statement month" value={month} onValueChange={setMonth} />
      <DateRangePicker label="Period" value={range} onValueChange={setRange} />
    </div>
  );
}

function DateFilterDemo() {
  const [value, setValue] = useState<DateFilterValue | null>(null);
  return (
    <div className={ROW}>
      <DateFilterPicker
        label="Date range"
        showEndDate
        presets={DATE_FILTER_DEFAULT_PRESETS}
        value={value}
        onValueChange={setValue}
      />
      <DateFilterPicker
        variant="stepper"
        granularity="month"
        label="Month"
        defaultValue={null}
      />
    </div>
  );
}

function AnimatedNumber() {
  const value = useAnimatedNumber(124_500, { durationMs: 1500 });
  return (
    <Paragraph
      label={formatCurrency(value, "DKK", { format: "integer" })}
      size="lg"
      weight="semibold"
      color="black"
    />
  );
}

function TabsDemo() {
  const tabs = useTabs(0);
  return (
    <Tabs
      ariaLabel="Payments views"
      items={[
        { label: "All" },
        { label: "Disputes", count: 3 },
        { label: "Refunds", badge: { label: "12", variant: "neutral" } },
        { label: "Reports", newBadge: true, subtitle: "21 files" },
      ]}
      {...tabs}
    />
  );
}

function SegmentedDemo() {
  const [value, setValue] = useState("daily");
  return (
    <SegmentedControl
      ariaLabel="Time range"
      value={value}
      onChange={setValue}
      options={[
        { value: "daily", label: "Daily" },
        { value: "weekly", label: "Weekly" },
        { value: "monthly", label: "Monthly" },
      ]}
    />
  );
}

function PaginationDemo() {
  const [page, setPage] = useState(3);
  return (
    <div className="flex flex-col gap-4">
      <Pagination page={page} totalPages={12} onPageChange={setPage} />
      <Pagination page={page} totalPages={12} onPageChange={setPage} variant="compact" />
    </div>
  );
}

function SearchDemo() {
  const [query, setQuery] = useState("co");
  const results = SEARCH_ITEMS.filter((i) =>
    i.label.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <div className="max-w-md">
      <Search
        value={query}
        onValueChange={setQuery}
        suggestions={results}
        placeholder="Search locations, terminals, reports"
        aria-label="Search"
      />
    </div>
  );
}

function FilterDemo() {
  const [search, setSearch] = useState("");
  const [date, setDate] = useState(new Date("2026-10-18"));
  const [values, setValues] = useState<Record<string, string | undefined>>({});
  const [hidden, setHidden] = useState<Set<string>>(new Set(["description"]));
  const [drawer, setDrawer] = useState(false);
  const [small, setSmall] = useState("");
  const [quick, setQuick] = useState("");
  const applied = Object.values(values).filter(Boolean).length;
  return (
    <div className="flex flex-col gap-10">
      <Example name="FilterBar" note="search, date, filter chips and a columns button">
        <FilterBar
          search={search}
          onSearchChange={setSearch}
          date={date}
          onDateChange={setDate}
          filters={FILTERS}
          values={values}
          onValueChange={(id, value) => setValues((v) => ({ ...v, [id]: value }))}
        />
      </Example>
      <Example name="FilterSearchField and FiltersIconButton">
        <div className="flex items-center gap-3">
          <FilterSearchField value={quick} onChange={setQuick} placeholder="Search" />
          <FiltersIconButton ariaLabel="Open filters" onClick={() => setDrawer(true)} active={applied > 0}>
            <MdOutlineSettings size={20} />
          </FiltersIconButton>
        </div>
      </Example>
      <Example
        name="MobileFilterBar"
        note="the FilterDrawer is absolutely positioned, so it needs a relative frame. Tap the filters button."
      >
        <div className="relative h-80 max-w-sm overflow-hidden rounded-lg border border-grey-250 p-3">
          <MobileFilterBar
            search={small}
            onSearchChange={setSmall}
            appliedCount={applied}
            onOpenFilters={() => setDrawer(true)}
          />
          <FilterDrawer
            open={drawer}
            onClose={() => setDrawer(false)}
            filters={FILTERS}
            values={values}
            onApply={(next) => {
              setValues(next);
              setDrawer(false);
            }}
          />
        </div>
      </Example>
      <Example
        name="ColumnsMenu"
        note="a dropdown panel that opens below its anchor, so the anchor wrapper is relative. Description is hidden to start."
      >
        <div className="flex h-64 max-w-xs justify-end">
          <div className="relative h-10">
            <FiltersIconButton ariaLabel="Columns" active>
              <MdOutlineSettings size={20} />
            </FiltersIconButton>
            <ColumnsMenu
              columns={COLUMNS}
              hidden={hidden}
              onToggle={(id) =>
                setHidden((prev) => {
                  const next = new Set(prev);
                  if (next.has(id)) next.delete(id);
                  else next.add(id);
                  return next;
                })
              }
            />
          </div>
        </div>
      </Example>
    </div>
  );
}

function DialogsDemo() {
  const [modal, setModal] = useState(false);
  const [alert, setAlert] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [drawer, setDrawer] = useState(false);
  return (
    <>
      <div className={ROW}>
        <Button label="Modal (form)" variant="secondary" onClick={() => setModal(true)} />
        <Button label="Modal (alert)" variant="secondary" onClick={() => setAlert(true)} />
        <Button label="Sheet" variant="secondary" onClick={() => setSheet(true)} />
        <Button label="Drawer" variant="secondary" onClick={() => setDrawer(true)} />
      </div>

      <Modal open={modal} onOpenChange={setModal}>
        <ModalHeader title="Issue a refund" description="The amount goes back to the card." />
        <ModalBody>
          <DataRow label="Payment" value="#4821" />
          <DataRow label="Amount" value={<Currency value={1249.5} code="DKK" />} />
        </ModalBody>
        <ModalFooter>
          <Button label="Cancel" variant="secondary" onClick={() => setModal(false)} />
          <Button label="Refund" onClick={() => setModal(false)} />
        </ModalFooter>
      </Modal>

      <Modal open={alert} onOpenChange={setAlert} size="sm">
        <ModalHeader title="Delete this report?" description="You can't undo this." />
        <ModalFooter layout="stack">
          <Button label="Delete" onClick={() => setAlert(false)} />
          <Button label="Keep it" variant="secondary" onClick={() => setAlert(false)} />
        </ModalFooter>
      </Modal>

      <Sheet open={sheet} onOpenChange={setSheet}>
        <SheetHeader title="Terminal details" />
        <SheetBody>
          <DataRow label="Name" value="Counter 1" />
          <DataRow label="Status" value="Online" />
        </SheetBody>
        <SheetFooter>
          <Button label="Close" variant="secondary" onClick={() => setSheet(false)} />
        </SheetFooter>
      </Sheet>

      <Drawer open={drawer} onOpenChange={setDrawer}>
        <DrawerHeader title="Notifications" description="Last 7 days" />
        <DrawerBody>
          <Paragraph label="Nothing new." />
        </DrawerBody>
        <DrawerFooter>
          <Button label="Done" onClick={() => setDrawer(false)} />
        </DrawerFooter>
      </Drawer>
    </>
  );
}

function SuccessDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button label="Show success screen" variant="secondary" onClick={() => setOpen(true)} />
      {open ? (
        <div className="fixed inset-0 z-50 overflow-auto">
          <SuccessScreen
            ariaLabel="Card activated"
            title="Welcome aboard"
            supporting="Your new card is ready to use."
            steps={[
              { label: "Apply", state: "done" },
              { label: "Approve", state: "current" },
              { label: "Activate" },
            ]}
            actions={[{ label: "Close", onClick: () => setOpen(false), variant: "primary" }]}
          />
        </div>
      ) : null}
    </>
  );
}

export function PortalKitSections() {
  const [period, setPeriod] = useState<PeriodPreset>("last_7_days");
  const resolved = resolvePeriod(period, { now: NOW, timezone: "Europe/Copenhagen" });

  return (
    <>
      <Demo
        id="kit-formatting"
        title="Formatting"
        description="Rules-compliant currency, date and duration output. Currency uses the symbol (kr), not the ISO code."
      >
        <Example name="Currency" note="standard, integer, compact and signed">
          <div className={ROW}>
            <Currency value={1249.5} code="DKK" />
            <Currency value={1249.5} code="EUR" />
            <Currency value={1249.5} code="GBP" />
            <Currency value={1249.5} code="USD" />
            <Currency value={1249.5} code="DKK" format="integer" />
            <Currency value={1_234_567} code="DKK" format="compact" />
            <Currency value={-200} code="EUR" />
            <Currency value={89} code="DKK" signDisplay="always" />
          </div>
        </Example>
        <Example name="DateTime and DateTimeRange" note="format and locale props">
          <div className="flex flex-col gap-1">
            <DateTime value={NOW} />
            <DateTime value={NOW} format="datetime" timezone="Europe/Copenhagen" />
            <DateTime value={NOW} format="long" locale="da-DK" />
            <DateTime value={new Date(NOW.getTime() - 3 * HOUR)} format="relative" now={NOW} />
            <DateTimeRange from="2026-10-05" to="2026-10-10" />
            <DateTimeRange from="2026-01-03" to="2026-10-07" locale="da-DK" />
          </div>
        </Example>
        <Example name="Duration" note="compact, long, digital and approximate">
          <div className="flex flex-col gap-1">
            <Duration ms={8_040_000} />
            <Duration ms={8_040_000} format="long" />
            <Duration ms={8_040_000} format="digital" />
            <Duration ms={8_040_000} format="approximate" />
            <Duration from="2026-10-18T08:00:00Z" to="2026-10-18T10:14:00Z" locale="da-DK" />
          </div>
        </Example>
        <Example
          name="Period helpers"
          note="formatPeriodLabel and resolvePeriod. Pick a preset from PERIOD_PRESET_SUBSETS.product."
        >
          <div className="flex flex-col gap-3">
            <SegmentedControl
              ariaLabel="Period preset"
              size="sm"
              value={period}
              onChange={(v) => setPeriod(v as PeriodPreset)}
              options={PERIOD_PRESET_SUBSETS.product.map((p) => ({
                value: p,
                label: formatPeriodLabel(p),
              }))}
            />
            <Paragraph
              size="sm"
              label={`${formatPeriodLabel(period, "da-DK")}: ${formatDateTime(resolved.from, { locale: "da-DK" })} to ${formatDateTime(resolved.to, { locale: "da-DK" })}`}
            />
            <Paragraph size="sm" label={`formatDuration(5_400_000) = ${formatDuration(5_400_000)}`} />
          </div>
        </Example>
        <Example name="useAnimatedNumber" note="counts up on mount, respects reduced motion">
          <AnimatedNumber />
        </Example>
      </Demo>

      <Demo id="kit-identity" title="Identity & links">
        <Example name="Avatar" note="initial, square, status and sizes">
          <div className={ROW}>
            <Avatar size="xs" initial="A" label="Anna" />
            <Avatar size="sm" initial="AB" label="Anna B" />
            <Avatar size="md" initial="C" status="success" label="Casper" />
            <Avatar size="lg" initial="D" status="warning" label="Dorte" />
            <Avatar size="xl" initial="E" status="danger" label="Emil" />
            <Avatar shape="square" size="lg" label="Product photo" />
          </div>
        </Example>
        <Example name="AvatarGroup" note="max with a +N overflow">
          <AvatarGroup max={3} total={7} label="Team">
            <Avatar initial="A" />
            <Avatar initial="B" />
            <Avatar initial="C" />
            <Avatar initial="D" />
          </AvatarGroup>
        </Example>
        <Example name="TransferAvatar" note="internal, counterparty, method and failed">
          <div className={ROW}>
            <TransferAvatar kind="internal" direction="received" />
            <TransferAvatar kind="internal" direction="sent" />
            <TransferAvatar kind="counterparty" counterparty={{ name: "Bageriet", initials: "B" }} />
            <TransferAvatar kind="method" method="card" />
            <TransferAvatar kind="method" method="online" />
            <TransferAvatar kind="method" method="directDebit" failed />
          </div>
        </Example>
        <Example name="FlatpayLogo and FlatpayMarque">
          <div className="flex items-center gap-6">
            <FlatpayLogo className="h-6" />
            <FlatpayMarque className="h-6" />
          </div>
        </Example>
        <Example name="Link" note="inline, standalone, subtle, external and disabled">
          <div className={ROW}>
            <Link href="#kit-identity">Inline link</Link>
            <Link href="#kit-identity" variant="standalone">Standalone</Link>
            <Link href="#kit-identity" variant="subtle">Subtle</Link>
            <Link href="https://flatpay.dk">External</Link>
            <Link href="#kit-identity" disabled>Disabled</Link>
          </div>
        </Example>
      </Demo>

      <Demo id="kit-metrics" title="Metrics & charts">
        <Example name="MetricsGroup and MetricCard" note="comparison tones, compact density and selected">
          <MetricsGroup label="Today">
            <MetricCard
              label="Net sales"
              value="12.480,00 kr"
              comparison={{ tone: "positive", value: "+8,2%", period: "last week" }}
            />
            <MetricCard
              label="Refunds"
              value="640,00 kr"
              comparison={{ tone: "negative", value: "-1,2%", period: "last week" }}
            />
            <MetricCard label="Payments" value="184" selected onClick={() => {}} />
          </MetricsGroup>
          <MetricCard
            density="compact"
            label="Average sale"
            value="67,80 kr"
            comparison={{ tone: "neutral", value: "0%", period: "last week" }}
          />
        </Example>
        <Example name="SummaryBox" note="bare, with status and with a trend">
          <div className="grid max-w-5xl gap-4 sm:grid-cols-3">
            <SummaryBox label="Total">12.480 kr</SummaryBox>
            <SummaryBox label="Payout" status={{ label: "Pending", variant: "warning" }}>
              9.120 kr
            </SummaryBox>
            <SummaryBox
              label="Net sales"
              trend={{ tone: "positive", value: "+8,2%", period: "past 30 days" }}
            >
              48.310 kr
            </SummaryBox>
          </div>
        </Example>
        <Example name="Chart, bar" note="columnar data API, with a comparison series">
          <Chart
            ariaLabel="Sales this week against last week"
            data={WEEK}
            xKey="day"
            columns={[
              { key: "sales", label: "This week" },
              { key: "previous", label: "Last week", kind: "comparison" },
            ]}
            yCurrency="DKK"
            height={260}
          />
        </Example>
        <Example name="Chart, line and area" note="time x-axis">
          <div className="grid gap-6 lg:grid-cols-2">
            <Chart
              type="line"
              ariaLabel="Sales in October"
              series={[{ id: "s", label: "Sales", data: TREND }]}
              xType="time"
              yCurrency="DKK"
              locale="da-DK"
              height={220}
            />
            <Chart
              type="area"
              ariaLabel="Sales in October, area"
              series={[{ id: "s", label: "Sales", data: TREND }]}
              xType="time"
              yCurrency="DKK"
              locale="da-DK"
              height={220}
            />
          </div>
        </Example>
        <Example name="Chart, donut and stacked bar">
          <div className="grid gap-6 lg:grid-cols-2">
            <Chart
              type="donut"
              ariaLabel="Payment methods"
              segments={[
                { id: "card", label: "Card", value: 62 },
                { id: "mobile", label: "Mobile", value: 25 },
                { id: "cash", label: "Other", value: 13 },
              ]}
              height={220}
            />
            <Chart
              ariaLabel="Sales by method"
              data={[
                { day: "Mon", card: 800, mobile: 300 },
                { day: "Tue", card: 1000, mobile: 420 },
                { day: "Wed", card: 700, mobile: 280 },
              ]}
              xKey="day"
              columns={[
                { key: "card", label: "Card", stack: "a" },
                { key: "mobile", label: "Mobile", stack: "a" },
              ]}
              height={220}
            />
          </div>
        </Example>
      </Demo>

      <Demo id="kit-data" title="Data display">
        <Example name="DataRow" note="wrap rows in a dl for dividers">
          <dl className="m-0 max-w-md divide-y divide-black/10 p-0">
            <DataRow label="Cash advance" value="500.000 kr" />
            <DataRow label="Fixed fee" value="50.000 kr" />
            <DataRow label="Status" value="Active" />
          </dl>
        </Example>
        <Example name="DetailField" note="click a row to copy">
          <div className="grid max-w-xl gap-4 sm:grid-cols-2">
            <DetailField label="IBAN" value="DK50 2000 0123 4567 89" copyValue="DK5020000123456789" />
            <DetailField label="Store ID" value="st_8a92cb1" />
          </div>
        </Example>
        <Example name="CopyField" note="read-only input with a copy button">
          <div className="max-w-md">
            <CopyField label="API key" defaultValue="fp_live_8a92cb1d4e" helperText="Keep this secret." />
          </div>
        </Example>
        <Example name="Card" note="with header, content and footer">
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>Settlement</CardTitle>
              <CardDescription>October 2026</CardDescription>
            </CardHeader>
            <CardContent>
              <Paragraph label="9.120,00 kr will be paid out on 21 October." />
            </CardContent>
            <CardFooter>
              <Button label="View report" variant="secondary" size="sm" />
            </CardFooter>
          </Card>
        </Example>
        <Example name="TransferGroup and TransferRow" note="default, negative amount and chevron">
          <div className="max-w-xl">
            <TransferGroup label="Today">
              <TransferRow
                leading={<TransferAvatar kind="method" method="card" />}
                title="Card payment"
                supporting={<DateTime value={NOW} format="time" />}
                trailing={<Currency value={249} code="DKK" />}
                trailingTone="positive"
              />
              <TransferRow
                leading={<TransferAvatar kind="internal" direction="sent" />}
                title="Refund"
                supporting="Order #4821"
                trailing={<Currency value={-89} code="DKK" />}
                trailingTone="negative"
                chevron
              />
            </TransferGroup>
          </div>
        </Example>
        <Example name="Timeline" note="default and process variants">
          <div className="grid gap-10 lg:grid-cols-2">
            <Timeline
              activeIndex={1}
              items={[
                { title: "Applied", caption: "12 Oct" },
                { title: "In review", caption: "14 Oct", description: "We are checking your details." },
                { title: "Approved" },
              ]}
            />
            <Timeline
              variant="process"
              activeIndex={1}
              items={[
                { title: "Details" },
                {
                  title: "Sign the agreement",
                  action: {
                    title: "One step left",
                    body: "Sign with MitID to finish.",
                    ctaLabel: "Sign now",
                    onClick: () => {},
                  },
                },
                { title: "Payout" },
              ]}
            />
          </div>
        </Example>
      </Demo>

      <Demo id="kit-navigation" title="Navigation & filters">
        <Example name="Tabs" note="count, badge, new and subtitle slots">
          <TabsDemo />
        </Example>
        <Example name="SegmentedControl">
          <SegmentedDemo />
        </Example>
        <Example name="Pagination" note="labeled and compact">
          <PaginationDemo />
        </Example>
        <Example name="NavCard" note="default and compact density">
          <div className="grid max-w-xl gap-3">
            <NavCard
              leading={<MdStorefront size={24} />}
              title="Store settings"
              description="Name, address and opening hours"
              href="#kit-navigation"
            />
            <NavCard
              density="compact"
              leading={<MdOutlineDescription size={20} />}
              title="Documents"
              onClick={() => {}}
            />
          </div>
        </Example>
        <Example name="Search" note="combobox with suggestions. Try typing 'co'.">
          <SearchDemo />
        </Example>
        <FilterDemo />
      </Demo>

      <Demo id="kit-pickers" title="Pickers">
        <Example name="Combobox" note="single and multiple, with descriptions and a disabled option">
          <ComboboxDemo />
        </Example>
        <Example name="DatePicker, DateRangePicker" note="button, typeable and month variants">
          <DatePickersDemo />
        </Example>
        <Example name="DateFilterPicker" note="preset sidebar with range, and a month stepper">
          <DateFilterDemo />
        </Example>
      </Demo>

      <Demo id="kit-overlays" title="Dialogs" description="Modal, Sheet and Drawer share Header, Body and Footer parts.">
        <Example name="Modal, Sheet and Drawer">
          <DialogsDemo />
        </Example>
        <Example name="CoachMark" note="a static callout. Position sets the arrow.">
          <div className="max-w-sm">
            <CoachMark
              title="New: bulk refunds"
              body="Select several payments and refund them in one go."
              primaryLabel="Got it"
              secondaryLabel="Later"
              onPrimary={() => {}}
              onSecondary={() => {}}
            />
          </div>
        </Example>
      </Demo>

      <Demo id="kit-marketing" title="Landing & success">
        <Example name="Hero" note="neutral and accent">
          <div className="flex flex-col gap-6">
            <Hero
              eyebrow="Capital"
              title="Grow without waiting"
              description="Funding that follows your card sales."
              actions={<Button label="Apply now" />}
              detail="No paperwork"
            />
            <Hero accent="yellow" title="Pay less, sell more" align="left" />
          </div>
        </Example>
        <Example name="CallToAction" note="bar (inline) and hero">
          <div className="flex flex-col gap-6">
            <CallToAction
              inline
              title="Your report is ready"
              description="October settlement."
              action={{ label: "Open", onClick: () => {} }}
              secondaryAction={{ label: "Later", onClick: () => {} }}
              onDismiss={() => {}}
            />
            <CallToAction
              variant="hero"
              surface="green"
              eyebrow="Capital"
              title="Up to 150.000 kr"
              subtitle="for your next advance."
              description="Repaid as a share of card sales."
              action={{ label: "See my offer", href: "#kit-marketing" }}
            />
          </div>
        </Example>
        <Example name="StatementBlock, Testimonial and PartnerBlock">
          <div className="grid gap-6 lg:grid-cols-3">
            <StatementBlock icon={<MdBolt size={32} />} title="Fast approval">
              Answers in minutes, not days.
            </StatementBlock>
            <Testimonial
              quote="Setup took ten minutes and payouts are always on time."
              name="Mette J."
              role="Café owner"
              avatar={<Avatar initial="M" />}
            />
            <PartnerBlock logo={<FlatpayLogo className="h-5" />}>
              Offered by Flatpay Financial Services A/S, a regulated entity.
            </PartnerBlock>
          </div>
        </Example>
        <Example name="Faq" note="single-open and flush variants">
          <div className="grid gap-6 lg:grid-cols-2">
            <Faq title="Questions" single defaultOpenId="a">
              <FaqItem id="a" question="How fast is payout?">Next business day.</FaqItem>
              <FaqItem id="b" question="Are there fees?">One fixed fee, shown up front.</FaqItem>
            </Faq>
            <Faq title="Flush variant" variant="flush">
              <FaqItem question="Can I cancel?">Yes, any time.</FaqItem>
            </Faq>
          </div>
        </Example>
        <Example name="AnimatedSuccessMark and SuccessScreen" note="SuccessScreen is full-viewport, so it opens over the page">
          <div className="flex flex-wrap items-center gap-6">
            <AnimatedSuccessMark size={64} />
            <AnimatedSuccessMark size={64} ariaLabel="Done" />
            <SuccessDemo />
          </div>
        </Example>
      </Demo>
    </>
  );
}
