"use client";

import { useState, type ReactNode } from "react";
import {
  Accordion,
  AccordionItem,
  Badge,
  Banner,
  BulkActionContainer,
  Button,
  Checkbox,
  ClientTableConfig,
  DataTable,
  Divider,
  Dropdown,
  FileUpload,
  Heading,
  Icon,
  IconButton,
  IndexTable,
  Input,
  InputDecoration,
  LanguageSelect,
  Markdown,
  Page,
  PageHeader,
  PageLayout,
  Paragraph,
  Popover,
  PopoverContent,
  PopoverTrigger,
  RadioGroup,
  SectionHeader,
  Select,
  Skeleton,
  Slider,
  Spinner,
  Stepper,
  Switch,
  TableCell,
  Tag,
  TextArea,
  Toast,
  ToastContainer,
  Tooltip,
  type TDroppedFile,
  type TToastListItem,
} from "@flatpay-dk/designsystem";
import { Link } from "@flatpay-miscellaneous/proto-portal-kit";
import {
  useReactTable,
  type ColumnDef,
  type PaginationState,
  type SortingState,
} from "@tanstack/react-table";
import { useDropzone } from "react-dropzone";
import "./i18n";
import { Toc } from "./toc";
import { Intro, type PackageInfo } from "./intro";
import { Demo, Example, ROW } from "./shared";
import { PORTAL_KIT_SECTIONS, PortalKitSections } from "./portal-kit";
import {
  MdAdd,
  MdArrowDropDown,
  MdDelete,
  MdEdit,
  MdInfo,
  MdOutlineChangeCircle,
  MdOutlineDelete,
  MdOutlineSell,
  MdRemoveRedEye,
  MdStorefront,
} from "react-icons/md";

/*
 * Showcase of every component exported by @flatpay-dk/designsystem@0.1.1.
 * Usage and props follow the Flatpay Portal Storybook docs.
 */

const SECTIONS = [
  { id: "typography", title: "Typography" },
  { id: "actions", title: "Actions" },
  { id: "feedback", title: "Status & feedback" },
  { id: "inputs", title: "Inputs" },
  { id: "selection", title: "Selection" },
  { id: "upload", title: "File upload" },
  { id: "navigation", title: "Steps & disclosure" },
  { id: "overlays", title: "Overlays" },
  { id: "layout", title: "Page layout" },
  { id: "shell", title: "Portal shell" },
  { id: "tables", title: "Tables" },
] as const;


/* ------------------------------ table data ------------------------------ */

type Payment = {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: "Settled" | "Pending" | "Refunded";
};

const PAYMENTS: Payment[] = [
  { id: "p1", date: "2026-10-12T09:14:00.000Z", description: "Card payment · Terminal 1", amount: 1249.5, status: "Settled" },
  { id: "p2", date: "2026-10-12T08:02:00.000Z", description: "Card payment · Terminal 2", amount: 89, status: "Settled" },
  { id: "p3", date: "2026-10-11T17:45:00.000Z", description: "Online order #4821", amount: 340.25, status: "Pending" },
  { id: "p4", date: "2026-10-11T12:30:00.000Z", description: "Refund · Order #4790", amount: -120, status: "Refunded" },
  { id: "p5", date: "2026-10-10T19:21:00.000Z", description: "Card payment · Terminal 1", amount: 56.8, status: "Settled" },
  { id: "p6", date: "2026-10-10T14:08:00.000Z", description: "Online order #4812", amount: 2100, status: "Settled" },
  { id: "p7", date: "2026-10-09T10:55:00.000Z", description: "Card payment · Terminal 3", amount: 18.4, status: "Pending" },
];

const STATUS_COLOR = {
  Settled: "success",
  Pending: "warning",
  Refunded: "default",
} as const;

const columns: ColumnDef<Payment>[] = [
  {
    accessorKey: "date",
    header: "Date",
    meta: { isSortable: true },
    cell: ({ getValue }) => (
      <TableCell.DateTime value={getValue<string>()} mode="datetime" />
    ),
  },
  {
    accessorKey: "description",
    header: "Description",
    meta: { isMobileColumn: true },
    cell: ({ getValue }) => <TableCell.Text value={getValue<string>()} />,
  },
  {
    accessorKey: "amount",
    header: "Amount",
    meta: { isSortable: true, isMobileColumn: true },
    cell: ({ getValue }) => (
      <TableCell.Amount value={getValue<number>()} currency="DKK" />
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ getValue }) => (
      <TableCell.Badge
        label={getValue<Payment["status"]>()}
        color={STATUS_COLOR[getValue<Payment["status"]>()]}
      />
    ),
  },
];

function PaymentsTable() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 5,
  });
  const table = useReactTable(
    new ClientTableConfig(PAYMENTS, columns)
      .addSorting(sorting, setSorting)
      .addPagination(pagination, setPagination)
      .build(),
  );
  return <DataTable table={table} />;
}

function ReorderableTable() {
  const [rows, setRows] = useState<Payment[]>(PAYMENTS.slice(0, 4));
  const table = useReactTable(
    new ClientTableConfig(rows, columns)
      .addDragAndDrop((row) => row.id)
      .build(),
  );
  return <IndexTable table={table} onRowReorder={setRows} />;
}

function EmptyTable() {
  const table = useReactTable(new ClientTableConfig<Payment>([], columns).build());
  return (
    <DataTable
      table={table}
      emptyState={{
        Icon: MdStorefront,
        label: "No payments yet",
        description: "Payments will show up here once your terminals are live.",
      }}
    />
  );
}

/* ------------------------------ file upload ------------------------------ */

const UPLOAD_TRANSLATIONS = {
  removeFile: "Remove file",
  openFile: "Open file",
  uploadFile: "Upload file",
  dragAndDrop: "Drag & drop or browse to upload",
  dropFileHere: "Drop file here",
  fileTypes: "File must be png, jpg, jpeg, webp, pdf smaller than 20MB.",
};

function toDroppedFile(file: File): TDroppedFile {
  const src = URL.createObjectURL(file);
  return {
    file,
    fileName: file.name,
    src,
    preview: src,
    type: file.type === "application/pdf" ? "pdf" : "image",
  };
}

function SingleUpload() {
  const [file, setFile] = useState<TDroppedFile | undefined>();
  const dropzoneState = useDropzone({
    multiple: false,
    onDrop: (accepted) => {
      if (accepted[0]) setFile(toDroppedFile(accepted[0]));
    },
  });
  return (
    <FileUpload
      variant="single"
      file={file}
      dropzoneState={dropzoneState}
      translations={UPLOAD_TRANSLATIONS}
      onFileRemove={() => setFile(undefined)}
    />
  );
}

function MultiUpload() {
  const [files, setFiles] = useState<TDroppedFile[]>([]);
  const dropzoneState = useDropzone({
    onDrop: (accepted) =>
      setFiles((prev) => [...prev, ...accepted.map(toDroppedFile)]),
  });
  return (
    <FileUpload
      variant="multiple"
      files={files}
      dropzoneState={dropzoneState}
      translations={{
        ...UPLOAD_TRANSLATIONS,
        uploadFile: "Upload files",
        dropFileHere: "Drop files here",
        fileTypes: "Files must be PNG or JPG smaller than 2MB.",
      }}
      onFileRemove={(removed) =>
        setFiles((prev) => prev.filter((f) => f !== removed))
      }
    />
  );
}

/* --------------------------------- page --------------------------------- */

const FRUIT_OPTIONS = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
  { value: "durian", label: "Durian", disabled: true },
];

const RADIO_OPTIONS = [
  { value: "1", label: "Standard", description: "Payout in 2 business days." },
  { value: "2", label: "Express", description: "Payout the next business day." },
  { value: "3", label: "Instant", description: "Payout within minutes." },
];

const LANGUAGES = [
  { id: "en-GB", languageIso: "en", country: "GB" },
  { id: "da-DK", languageIso: "da", country: "DK" },
  { id: "sv-SE", languageIso: "sv", country: "SE" },
  { id: "nb-NO", languageIso: "nb", country: "NO" },
];

export default function DesignSystemShowcase({ packages }: { packages: ReadonlyArray<PackageInfo> }) {
  const [fruit, setFruit] = useState("apple");
  const [placeholderFruit, setPlaceholderFruit] = useState<string | undefined>();
  const [delivery, setDelivery] = useState("1");
  const [cardDelivery, setCardDelivery] = useState("2");
  const [checked, setChecked] = useState(true);
  const [switchOn, setSwitchOn] = useState(true);
  const [slider, setSlider] = useState(40);
  const [language, setLanguage] = useState("en-GB");
  const [notes, setNotes] = useState("");
  const [step, setStep] = useState(1);
  const [toasts, setToasts] = useState<TToastListItem[]>([]);

  const showToast = (toast: Omit<TToastListItem, "id">) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 5000);
  };

  return (
    <Page layout="full">
      <Page.Header>
        <PageHeader
          title="You're ready to build"
          description="Compose portal pages from the Flatpay components below."
        />
      </Page.Header>
      <Page.Body>
        <Intro packages={packages} />
        <div className="flex gap-10 pb-24">
          <Toc
            groups={[
              { label: "designsystem", items: SECTIONS },
              { label: "proto-portal-kit", items: PORTAL_KIT_SECTIONS },
            ]}
          />
          <div className="flex min-w-0 flex-1 flex-col gap-12">
          <nav aria-label="Sections" className="flex flex-col gap-3 xl:hidden">
            <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
              <Paragraph label="designsystem" size="sm" weight="semibold" color="black" />
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="text-sm underline-offset-4 hover:underline"
                >
                  {s.title}
                </a>
              ))}
            </div>
            <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
              <Paragraph label="proto-portal-kit" size="sm" weight="semibold" color="black" />
              {PORTAL_KIT_SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="text-sm underline-offset-4 hover:underline"
                >
                  {s.title}
                </a>
              ))}
            </div>
          </nav>

          <Demo id="typography" title="Typography">
            <Example name="Heading" note="variant h1–h6">
              <div className="flex flex-col gap-2">
                {(["h1", "h2", "h3", "h4", "h5", "h6"] as const).map((v) => (
                  <Heading key={v} variant={v} label={`Heading ${v}`} />
                ))}
              </div>
            </Example>
            <Example name="Paragraph" note="size xs–lg, weight, color, shade, truncate">
              <div className="flex flex-col gap-2">
                <Paragraph label="Extra small paragraph" size="xs" />
                <Paragraph label="Small paragraph" size="sm" />
                <Paragraph label="Medium paragraph" size="md" />
                <Paragraph label="Large paragraph" size="lg" />
                <Paragraph label="Semibold paragraph" size="md" weight="semibold" color="black" />
                <Paragraph label="Dark shade 3" color="dark" shade="3" />
                <div className="w-64">
                  <Paragraph
                    label="This is a very long piece of text that is truncated with an ellipsis"
                    truncate
                  />
                </div>
              </div>
            </Example>
            <Example name="Markdown">
              <Markdown>{`## Markdown heading

Some text with **bold** and *italic*.

- a list
- with bullet points

1. a numbered list
2. with two items`}</Markdown>
            </Example>
            <Example name="Icon" note="size sm–2xl, from react-icons">
              <div className={ROW}>
                {(["sm", "md", "lg", "xl", "2xl"] as const).map((size) => (
                  <Icon key={size} icon={MdStorefront} size={size} />
                ))}
              </div>
            </Example>
          </Demo>

          <Demo id="actions" title="Actions">
            <Example name="Button variants">
              <div className={ROW}>
                <Button label="Primary" variant="primary" />
                <Button label="Secondary" variant="secondary" />
                <Button label="Tertiary" variant="tertiary" />
                <Button label="Transparent" variant="transparent" />
                <Button label="Danger" variant="danger" />
                <Button label="Critical" variant="critical" />
              </div>
            </Example>
            <Example name="Button sizes and states">
              <div className={ROW}>
                <Button label="Small" size="sm" />
                <Button label="Medium" size="md" />
                <Button label="Large" size="lg" />
                <Button label="Disabled" disabled />
                <Button label="Loading" loading />
                <Button label="Left icon" LeftIcon={MdAdd} />
                <Button label="Right icon" RightIcon={MdAdd} />
              </div>
            </Example>
            <Example name="Button, full width">
              <div className="w-96 max-w-full">
                <Button label="Full width button" fullWidth />
              </div>
            </Example>
            <Example name="IconButton" note="always pass a label for the accessible name">
              <div className={ROW}>
                <IconButton variant="primary" type="button" Icon={MdAdd} label="Add" />
                <IconButton variant="secondary" type="button" Icon={MdEdit} label="Edit" />
                <IconButton variant="tertiary" type="button" Icon={MdRemoveRedEye} label="View" />
                <IconButton variant="transparent" type="button" Icon={MdInfo} label="Info" />
                <IconButton variant="danger" type="button" Icon={MdDelete} label="Delete" />
              </div>
            </Example>
            <Example name="Dropdown">
              <div className={ROW}>
                <Dropdown
                  label="Actions"
                  variant="primary"
                  triggerButtonProps={{ RightIcon: MdArrowDropDown, size: "md" }}
                  options={[
                    { label: "Add product", value: "add", LeftIcon: MdAdd },
                    { label: "Edit product", value: "edit", LeftIcon: MdEdit, disabled: true },
                    { label: "View product", value: "view", LeftIcon: MdRemoveRedEye },
                    { label: "Delete product", value: "delete", LeftIcon: MdDelete, color: "danger" },
                  ]}
                />
              </div>
            </Example>
            <Example name="BulkActionContainer" note="shown when table rows are selected">
              <BulkActionContainer
                leadingContent={
                  <div>
                    <Paragraph label="4 selected" size="md" weight="semibold" color="black" />
                    <Paragraph label="(4 products · 1 assembled)" size="xs" />
                  </div>
                }
                actions={[
                  { label: "VAT rate", Icon: MdOutlineSell, priority: 2, onSelect: () => {} },
                  { label: "Change category", Icon: MdOutlineChangeCircle, priority: 1, onSelect: () => {} },
                ]}
                pinnedActions={[{ label: "Delete", Icon: MdOutlineDelete, onSelect: () => {} }]}
              />
            </Example>
          </Demo>

          <Demo id="feedback" title="Status & feedback">
            <Example name="Badge colors">
              <div className={ROW}>
                {(["default", "success", "warning", "danger", "info", "caution", "discovery"] as const).map(
                  (color) => (
                    <Badge key={color} color={color} label={color} />
                  ),
                )}
              </div>
            </Example>
            <Example name="Badge sizes, radius, icon, indicator, closable">
              <div className={ROW}>
                {(["xs", "sm", "md", "lg"] as const).map((size) => (
                  <Badge key={size} size={size} label={`Size ${size}`} />
                ))}
                <Badge label="Square" radius="none" />
                <Badge label="With icon" LeftIcon={MdInfo} />
                <Badge label="Empty" indicator="empty" />
                <Badge label="Partial" indicator="partial" />
                <Badge label="Full" indicator="full" />
                <Badge label="Closable" onClose={() => {}} />
                <Badge label="Disabled" isDisabled />
              </div>
            </Example>
            <Example name="Tag">
              <div className={ROW}>
                <Tag type="selectable" label="Selectable" />
                <Tag type="selectable" label="Selected" selected />
                <Tag type="removable" label="Static" removable={false} />
                <Tag type="removable" label="Removable" removable />
              </div>
            </Example>
            <Example name="Banner">
              <div className="flex max-w-2xl flex-col gap-3">
                <Banner variant="success" label="Order saved" />
                <Banner variant="warning" label="Order needs review" />
                <Banner variant="error" label="Order cancelled" />
                <Banner
                  variant="info"
                  label="Select a table to move."
                  link={{ label: "Get help", to: "https://design.flatpay.dev" }}
                />
              </div>
            </Example>
            <Example name="Toast" note="toasts close themselves after 4 seconds; a toast with content stays until dismissed">
              <div className={ROW}>
                {(["success", "info", "warning", "error"] as const).map((variant) => (
                  <Button
                    key={variant}
                    label={`Show ${variant} toast`}
                    variant="secondary"
                    onClick={() => showToast({ variant, message: `This is a ${variant} toast` })}
                  />
                ))}
              </div>
              <ToastContainer toasts={toasts} />
            </Example>
            <Example name="Toast, with content">
              <div className="flex max-w-2xl flex-col gap-3">
                <Toast variant="success" message="Settings saved" content="Your changes are live." />
                <Toast variant="error" message="Could not save changes" content="Check your connection and try again." />
              </div>
            </Example>
            <Example name="Spinner and Skeleton">
              <div className={ROW}>
                <Spinner size={24} variant="black" />
                <Skeleton radius="md" width={10} height={3} />
                <Skeleton radius="md" width={6} height={6} />
              </div>
            </Example>
          </Demo>

          <Demo id="inputs" title="Inputs">
            <Example name="Input" note="wrap in InputDecoration for label, description and error">
              <div className="flex max-w-md flex-col gap-6">
                <Input placeholder="Plain input" fullWidth />
                <InputDecoration label="Price" description="Use a memorable, unique name.">
                  <Input placeholder="Price" fullWidth />
                </InputDecoration>
                <InputDecoration label="First name" error="This field is required">
                  <Input placeholder="First name" error fullWidth />
                </InputDecoration>
                <InputDecoration label="Search">
                  <Input placeholder="Search products" LeftIcon={MdStorefront} fullWidth />
                </InputDecoration>
                <Input placeholder="Disabled" disabled fullWidth />
              </div>
            </Example>
            <Example name="TextArea">
              <div className="max-w-md">
                <InputDecoration
                  label="Notes"
                  characterCount={{ count: notes.length, max: 200 }}
                >
                  <TextArea
                    placeholder="Add a note"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={4}
                    fullWidth
                  />
                </InputDecoration>
              </div>
            </Example>
            <Example name="Slider">
              <div className="flex w-96 max-w-full flex-col gap-2">
                <Slider min={0} max={100} step={1} value={slider} onChange={setSlider} />
                <Paragraph label={`Value: ${slider}`} size="sm" />
              </div>
            </Example>
          </Demo>

          <Demo id="selection" title="Selection">
            <Example name="Checkbox">
              <div className="flex flex-col gap-3">
                <Checkbox
                  label="By checking this box, you agree to the terms and conditions."
                  value={checked}
                  onChange={setChecked}
                />
                <Checkbox label="Partially selected" value={false} subselected onChange={() => {}} />
                <Checkbox label="Disabled" value disabled onChange={() => {}} />
                <Checkbox
                  label="With error"
                  value={false}
                  error
                  errorMessage="You must accept to continue"
                  onChange={() => {}}
                />
              </div>
            </Example>
            <Example name="Switch">
              <div className="flex flex-col gap-4">
                <InputDecoration
                  layout="horizontal"
                  label="Enable setting"
                  description="Horizontal layout with a switch"
                >
                  <Switch value={switchOn} onChange={setSwitchOn} />
                </InputDecoration>
                <Switch disabled />
              </div>
            </Example>
            <Example name="RadioGroup">
              <div className="max-w-md">
                <RadioGroup options={RADIO_OPTIONS} value={delivery} onChange={setDelivery} />
              </div>
            </Example>
            <Example name="RadioGroup, card variant">
              <RadioGroup
                variant="card"
                direction="horizontal"
                options={RADIO_OPTIONS}
                value={cardDelivery}
                onChange={setCardDelivery}
              />
            </Example>
            <Example name="Select">
              <div className="flex w-72 max-w-full flex-col gap-4">
                <Select options={FRUIT_OPTIONS} value={fruit} onChange={setFruit} />
                <Select
                  options={FRUIT_OPTIONS}
                  placeholder="Choose a fruit"
                  value={placeholderFruit}
                  onChange={setPlaceholderFruit}
                />
                <Select options={FRUIT_OPTIONS} value="apple" disabled />
                <Select options={FRUIT_OPTIONS} value="apple" error />
              </div>
            </Example>
            <Example name="LanguageSelect">
              <div className="w-72 max-w-full">
                <LanguageSelect languages={LANGUAGES} value={language} onChange={setLanguage} />
              </div>
            </Example>
          </Demo>

          <Demo id="upload" title="File upload">
            <Example name="FileUpload, single">
              <div className="max-w-xl">
                <SingleUpload />
              </div>
            </Example>
            <Example name="FileUpload, multiple">
              <div className="max-w-xl">
                <MultiUpload />
              </div>
            </Example>
          </Demo>

          <Demo id="navigation" title="Steps & disclosure">
            <Example name="Stepper">
              <div className="max-w-2xl">
                <Stepper
                  currentStep={step}
                  stepLabels={["Service point", "Review", "Confirm"]}
                  filledSteps={[step > 0, step > 1, step > 2]}
                  onStepClick={setStep}
                />
              </div>
            </Example>
            <Example name="Accordion" note="single opens one item at a time">
              <div className="max-w-2xl">
                <Accordion single defaultIndex={0}>
                  <AccordionItem title="First section">Content for the first section.</AccordionItem>
                  <AccordionItem title="Second section">Content for the second section.</AccordionItem>
                  <AccordionItem title="Third section">Content for the third section.</AccordionItem>
                </Accordion>
              </div>
            </Example>
            <Example name="AccordionItem, status badge">
              <div className="max-w-2xl">
                <Accordion>
                  <AccordionItem title="Business details" status={{ label: "Complete", color: "success" }}>
                    Your business details are verified.
                  </AccordionItem>
                  <AccordionItem title="Bank account" status={{ label: "Action needed", color: "warning" }}>
                    Add a bank account to receive payouts.
                  </AccordionItem>
                </Accordion>
              </div>
            </Example>
          </Demo>

          <Demo id="overlays" title="Overlays">
            <Example name="Tooltip">
              <div className={ROW}>
                <Tooltip content="Short, descriptive help text">
                  <Button label="Hover me" variant="secondary" />
                </Tooltip>
              </div>
            </Example>
            <Example name="Popover">
              <div className={ROW}>
                <Popover>
                  <PopoverTrigger>
                    <Button label="Export reports" variant="secondary" RightIcon={MdArrowDropDown} />
                  </PopoverTrigger>
                  <PopoverContent anchor="bottom start">
                    <div className="flex flex-col gap-4 p-6">
                      <Heading variant="h3" label="Export reports" />
                      <Paragraph label="Export an instant summary or request a full transaction breakdown." />
                      <Divider orientation="horizontal" />
                      <div className="flex items-center justify-between gap-6">
                        <Paragraph label="Payout summary PDF" color="black" weight="semibold" />
                        <Button label="Download" variant="primary" size="sm" />
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </Example>
          </Demo>

          <Demo id="layout" title="Page layout">
            <Example name="Page" note="the frame of this page: Page.Header, Page.Title, Page.Actions, Page.Body, Page.Footer">
              <Paragraph
                label="This showcase is itself built with Page, Page.Header, PageHeader and Page.Body."
                size="sm"
              />
            </Example>
            <Example name="PageHeader">
              <PageHeader
                title="Settlements"
                description="Today's payouts, grouped by terminal."
                rightElement={<Button label="Download report" variant="secondary" />}
              />
            </Example>
            <Example name="SectionHeader" note="variant h1–h6, default h3">
              <div className="flex flex-col gap-4">
                <SectionHeader title="By terminal" description="Payouts per terminal" />
                <SectionHeader title="By day" variant="h4" />
              </div>
            </Example>
            <Example name="PageLayout" note="variant: information, overview, onboarding, marketing">
              <div className="rounded-lg border p-4">
                <PageLayout header={{ title: "Overview", description: "Summary of your account activity" }}>
                  <Paragraph label="Content goes inside the layout." />
                </PageLayout>
              </div>
            </Example>
            <Example name="Divider" note="horizontal and vertical">
              <div className="flex h-5 items-center gap-4">
                <Paragraph label="POS" />
                <Divider orientation="vertical" />
                <Paragraph label="Terminal" />
                <Divider orientation="vertical" />
                <Paragraph label="Portal" />
              </div>
            </Example>
          </Demo>

          <Demo
            id="shell"
            title="Portal shell"
            description="NavigationLayout is the full-viewport portal frame: top bar with the merchant and location switcher, sidebar navigation, and a main area for the page. It picks expanded, mini rail or drawer from the viewport width, so each example below is its own page in a frame."
          >
            <Example
              name="NavigationLayout, desktop"
              note="items (links, groups, collapsible parents, badges), location, search, utility, activeHref and renderLink. Click items to move the active state, use the top bar chip to switch location."
            >
              <iframe
                title="NavigationLayout, desktop"
                src="/navigation-demo"
                className="h-[640px] w-full rounded-lg border"
              />
              <Link href="/navigation-demo" target="_blank">Open as a full page</Link>
            </Example>
            <Example
              name="NavigationLayout, mobile"
              note="Below md the sidebar becomes a drawer opened from the top bar, and the utility buttons move into its footer."
            >
              <iframe
                title="NavigationLayout, mobile"
                src="/navigation-demo"
                className="h-[640px] w-[375px] max-w-full rounded-lg border"
              />
            </Example>
          </Demo>

          <Demo id="tables" title="Tables">
            <Example
              name="DataTable"
              note="ClientTableConfig with sorting and pagination. Click Date or Amount to sort."
            >
              <PaymentsTable />
            </Example>
            <Example name="DataTable, empty state">
              <EmptyTable />
            </Example>
            <Example name="IndexTable" note="drag rows to reorder">
              <ReorderableTable />
            </Example>
          </Demo>

          <section id="portal-kit" className="flex scroll-mt-8 flex-col gap-12">
            <SectionHeader
              title="proto-portal-kit"
              description="@flatpay-miscellaneous/proto-portal-kit v10.1.0. Builds on the designsystem and adds formatting, metrics, charts, pickers, dialogs and landing blocks."
              variant="h1"
            />
            <PortalKitSections />
          </section>
          </div>
        </div>
      </Page.Body>
    </Page>
  );
}
