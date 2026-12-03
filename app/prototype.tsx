"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import {
  Badge,
  Banner,
  BulkActionContainer,
  Button,
  Checkbox,
  ClientTableConfig,
  DataTable,
  Divider,
  FileUpload,
  Heading,
  Input,
  InputDecoration,
  Modal,
  NavigationLayout,
  Page,
  Paragraph,
  RadioGroup,
  Select,
  SectionHeader,
  SelectionHeaderCell,
  Switch,
  TableCell,
  ToastContainer,
  type TDroppedFile,
  type TToastListItem,
} from "@flatpay-dk/designsystem";
import { SegmentedControl } from "@flatpay-miscellaneous/proto-portal-kit";
import { createColumnHelper, useReactTable, type RowSelectionState } from "@tanstack/react-table";
import { useDropzone } from "react-dropzone";
import {
  MdAccountBalance,
  MdAddBox,
  MdCheckroom,
  MdHiking,
  MdWatch,
  MdCalculate,
  MdDelete,
  MdDevices,
  MdInsertChartOutlined,
  MdInventory2,
  MdOutlineNotificationsActive,
  MdPayments,
  MdPeople,
  MdPointOfSale,
  MdPublic,
  MdReceiptLong,
  MdSearch,
  MdSettings,
  MdStorefront,
  MdTextSnippet,
  MdTune,
} from "react-icons/md";
import "./i18n";
import {
  DETECTED_ROWS,
  INITIAL_PRODUCTS,
  REASONS,
  eur,
  type DetectedRow,
  TEMPLATE_CSV,
  type Product,
} from "./data";

type Screen = "stock" | "products" | "product" | "import" | "review";
type Scenario = "empty" | "existing";
type Mode = "add" | "remove" | "set";
type Status = "out" | "low" | "ok";

const ALL = "all";
const productCol = createColumnHelper<Product>();
const detectedCol = createColumnHelper<DetectedRow>();

const statusOf = (p: Product): Status => (p.stock <= 0 ? "out" : p.stock <= p.lowStockAlert ? "low" : "ok");
const RANK: Record<Status, number> = { out: 0, low: 1, ok: 2 };

const toSignedInt = (v: string) => {
  const n = parseInt(v, 10);
  return Number.isNaN(n) ? 0 : n;
};

const toInt = (v: string) => {
  const n = parseInt(v, 10);
  return Number.isNaN(n) ? 0 : Math.max(0, n);
};

const normName = (n: string) => n.trim().toLowerCase();

const seed = (scenario: Scenario): Product[] => (scenario === "empty" ? [] : INITIAL_PRODUCTS.map((p) => ({ ...p })));

export default function Prototype() {
  const [scenario, setScenario] = useState<Scenario>("empty");
  const [products, setProducts] = useState<Product[]>(() => seed("empty"));
  const [screen, setScreen] = useState<Screen>("stock");
  const [returnTo, setReturnTo] = useState<"stock" | "products">("products");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<TToastListItem[]>([]);

  const [adjustIds, setAdjustIds] = useState<string[] | null>(null);
  const [alertIds, setAlertIds] = useState<string[] | null>(null);
  const [addStockOpen, setAddStockOpen] = useState(false);

  const [file, setFile] = useState<TDroppedFile | undefined>();
  const [detected, setDetected] = useState<DetectedRow[]>(DETECTED_ROWS);
  const [dupImport, setDupImport] = useState<DetectedRow[] | null>(null);

  const resetTo = (next: Scenario) => {
    setScenario(next);
    setProducts(seed(next));
    setScreen((cur) => (cur === "stock" || cur === "products" ? cur : "stock"));
    setToasts([]);
    setAdjustIds(null);
    setAlertIds(null);
    setAddStockOpen(false);
    setFile(undefined);
    setDetected(DETECTED_ROWS);
    setEditingId(null);
    setDupImport(null);
  };

  const patchProducts = useCallback(
    (ids: string[], patch: (p: Product) => Partial<Product>) =>
      setProducts((prev) => prev.map((p) => (ids.includes(p.id) ? { ...p, ...patch(p) } : p))),
    [],
  );

  const notify = (message: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, variant: "success" }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4500);
  };

  const openImport = (from: "stock" | "products") => {
    setReturnTo(from);
    setScreen("import");
  };

  const addToStock = (ids: string[]) => {
    const newly = products.filter((p) => ids.includes(p.id) && !p.tracked).length;
    patchProducts(ids, () => ({ tracked: true }));
    notify(`${newly} ${newly === 1 ? "product" : "products"} added to Stock.`);
    setAddStockOpen(false);
  };

  const downloadTemplate = () => {
    const url = URL.createObjectURL(new Blob([TEMPLATE_CSV], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "flatpay-product-import-template.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const existingNames = new Set(products.map((p) => normName(p.name)));

  // Warn when the file contains products whose name already exists in Products.
  const requestImport = () => {
    const dups = detected.filter((r) => existingNames.has(normName(r.name)));
    if (dups.length === 0) finishImport(detected);
    else setDupImport(dups);
  };

  const finishImport = (rows: DetectedRow[]) => {
    setDupImport(null);
    if (rows.length === 0) {
      setFile(undefined);
      setDetected(DETECTED_ROWS);
      notify("No products imported. They already exist in Products.");
      setScreen("products");
      return;
    }
    const added: Product[] = rows.map((r, i) => ({
      id: `imp-${Date.now()}-${i}`,
      name: r.name,
      category: r.category,
      channels: ["POS"],
      barcode: r.barcode,
      costPrice: r.costPrice,
      salesPrice: r.salesPrice,
      stock: 0,
      lowStockAlert: 10,
      tracked: false,
    }));
    setProducts((prev) => [...prev, ...added]);
    setFile(undefined);
    setDetected(DETECTED_ROWS);
    notify(`${added.length} products imported.`);
    setScreen("products");
  };

  const navItems = [
    { label: "Dashboard", icon: MdInsertChartOutlined, href: "#dashboard" },
    { label: "Sales", icon: MdReceiptLong, href: "#sales" },
    { label: "Payouts", icon: MdPayments, href: "#payouts" },
    { label: "Reports", icon: MdTextSnippet, href: "#reports" },
    {
      label: "POS",
      icon: MdPointOfSale,
      href: "#pos",
      children: [
        { label: "Products", href: "/products", matchPaths: ["/products"] },
        { label: "Stock", href: "/stock", matchPaths: ["/stock"] },
      ],
    },
    { label: "Devices", icon: MdDevices, href: "#devices" },
    { label: "Staff", icon: MdPeople, href: "#staff" },
    { label: "Online", icon: MdPublic, href: "#online", badge: <Badge label="New" color="info" /> },
    { label: "Capital", icon: MdAccountBalance, href: "#capital", badge: <Badge label="New" color="info" /> },
    { label: "Accounting", icon: MdCalculate, href: "#accounting" },
    { label: "Settings", icon: MdSettings, href: "#settings" },
    { label: "My business", icon: MdStorefront, href: "#business" },
  ];

  const activeHref = screen === "stock" || (screen === "import" && returnTo === "stock") ? "/stock" : "/products";
  const adjustProducts = adjustIds ? products.filter((p) => adjustIds.includes(p.id)) : [];
  const untracked = products.filter((p) => !p.tracked);

  return (
    <NavigationLayout
      items={navItems}
      location={{ merchant: "Nordkap Apparel", location: "Flatpay" }}
      activeHref={activeHref}
      utility={
        <div className="flex items-center gap-2">
          <SegmentedControl
            ariaLabel="Prototype start state"
            value={scenario}
            onChange={resetTo}
            options={[
              { value: "empty", label: "New merchant" },
              { value: "existing", label: "Has products" },
            ]}
          />
          <Button label="Reset" variant="tertiary" onClick={() => resetTo(scenario)} />
        </div>
      }
      renderLink={(p) => (
        <a
          href={p.href}
          className={p.className}
          aria-label={p["aria-label"]}
          aria-current={p["aria-current"]}
          onClick={(e) => {
            e.preventDefault();
            p.onClick();
            if (p.href === "/stock") setScreen("stock");
            if (p.href === "/products") setScreen("products");
          }}
        >
          {p.children}
        </a>
      )}
    >
      {screen === "stock" && (
        <StockPage
          products={products}
          onImport={() => openImport("stock")}
          onGoProducts={() => setScreen("products")}
          onAddProducts={() => setAddStockOpen(true)}
          onTemplate={downloadTemplate}
          onAdjust={setAdjustIds}
          onSetAlerts={setAlertIds}
          onSaveAlerts={(drafts) => {
            const ids = Object.keys(drafts);
            patchProducts(ids, (p) => ({ lowStockAlert: drafts[p.id] }));
            notify(`Low stock alert saved for ${ids.length} ${ids.length === 1 ? "product" : "products"}.`);
          }}
          onStopTracking={(ids) => {
            patchProducts(ids, () => ({ tracked: false }));
            notify(`${ids.length} ${ids.length === 1 ? "product" : "products"} removed from Stock.`);
          }}
        />
      )}

      {screen === "products" && (
        <ProductsPage
          products={products}
          onImport={() => openImport("products")}
          onOpen={(id) => {
            setEditingId(id);
            setScreen("product");
          }}
          onAddToStock={addToStock}
          onAddProducts={() => setAddStockOpen(true)}
        />
      )}

      {screen === "product" && editingId && (
        <ProductPage
          key={editingId}
          product={products.find((p) => p.id === editingId)!}
          onDiscard={() => setScreen("products")}
          onSave={(patch) => {
            patchProducts([editingId], () => patch);
            notify("Changes saved.");
            setScreen("products");
          }}
        />
      )}

      {screen === "import" && (
        <ImportScreen file={file} setFile={setFile} onBack={() => setScreen(returnTo)} onScan={() => setScreen("review")} />
      )}

      {screen === "review" && (
        <ReviewScreen
          detected={detected}
          setDetected={setDetected}
          onBack={() => setScreen("import")}
          onImport={requestImport}
          existingNames={existingNames}
        />
      )}

      {adjustIds && adjustProducts.length > 0 && (
        <AdjustModal
          products={adjustProducts}
          onClose={() => setAdjustIds(null)}
          onSave={(next, alert) => {
            if (alert !== undefined) patchProducts(adjustProducts.map((p) => p.id), () => ({ lowStockAlert: alert }));
            patchProducts(Object.keys(next), (p) => ({ stock: next[p.id] }));
            const what = alert !== undefined && adjustProducts.every((p) => next[p.id] === p.stock) ? "Low stock alert updated" : "Stock adjusted";
            notify(`${what} for ${adjustProducts.length} ${adjustProducts.length === 1 ? "product" : "products"}.`);
            setAdjustIds(null);
          }}
        />
      )}

      {alertIds && (
        <LowStockAlertModal
          count={alertIds.length}
          onClose={() => setAlertIds(null)}
          onSave={(value) => {
            patchProducts(alertIds, () => ({ lowStockAlert: value }));
            notify(`Low stock alert set to ${value} for ${alertIds.length} products.`);
            setAlertIds(null);
          }}
        />
      )}

      {addStockOpen && (
        <AddToStockModal
          products={untracked}
          onClose={() => setAddStockOpen(false)}
          onConfirm={addToStock}
        />
      )}

      {dupImport && (
        <DuplicateImportModal
          dups={dupImport}
          total={detected.length}
          onClose={() => setDupImport(null)}
          onConfirm={(skip) => finishImport(skip ? detected.filter((r) => !dupImport.some((d) => d.id === r.id)) : detected)}
        />
      )}

      <ToastContainer toasts={toasts} />
    </NavigationLayout>
  );
}

/* ------------------------------------------------------------------ */
/* Stock                                                                */
/* ------------------------------------------------------------------ */

function StockPage({
  products,
  onImport,
  onGoProducts,
  onAddProducts,
  onTemplate,
  onAdjust,
  onSetAlerts,
  onSaveAlerts,
  onStopTracking,
}: {
  products: Product[];
  onImport: () => void;
  onGoProducts: () => void;
  onAddProducts: () => void;
  onTemplate: () => void;
  onAdjust: (ids: string[]) => void;
  onSetAlerts: (ids: string[]) => void;
  onSaveAlerts: (drafts: Record<string, number>) => void;
  onStopTracking: (ids: string[]) => void;
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(ALL);
  const [statusFilter, setStatusFilter] = useState("all");
  const [selection, setSelection] = useState<RowSelectionState>({});
  const [drafts, setDrafts] = useState<Record<string, number>>({});

  const tracked = useMemo(() => products.filter((p) => p.tracked), [products]);
  const untrackedCount = products.length - tracked.length;

  const categories = useMemo(() => [...new Set(tracked.map((p) => p.category))], [tracked]);

  // Out of stock first, then low stock, then in stock.
  const rows = useMemo(
    () =>
      tracked
        .filter((p) => {
          const st = statusOf(p);
          return (
            (category === ALL || p.category === category) &&
            p.name.toLowerCase().includes(search.trim().toLowerCase()) &&
            (statusFilter === "all" || (statusFilter === "attention" ? st !== "ok" : st === statusFilter))
          );
        })
        .sort((a, b) => RANK[statusOf(a)] - RANK[statusOf(b)] || a.name.localeCompare(b.name)),
    [tracked, category, search, statusFilter],
  );

  const columns = useMemo(
    () => [
      selectColumn<Product>(),
      productCol.accessor("name", { header: "Product name", meta: { isMobileColumn: true }, cell: ({ row }) => <TableCell.Text alignment="left" value={row.original.name} /> }),
      productCol.accessor("category", { header: "Category name", cell: ({ row }) => <TableCell.Text alignment="left" value={row.original.category} /> }),
      productCol.accessor("costPrice", { header: "Cost price", cell: ({ row }) => <TableCell.Number value={eur(row.original.costPrice)} /> }),
      productCol.display({ id: "value", header: "Stock value", cell: ({ row }) => <TableCell.Number value={eur(row.original.costPrice * row.original.stock)} /> }),
      productCol.display({
        id: "alert",
        header: "Low stock alert",
        cell: ({ row }) => {
          const id = row.original.id;
          const dirty = id in drafts;
          return (
            <EditableCell
              numeric
              dirty={dirty}
              label="Low stock alert"
              value={String(dirty ? drafts[id] : row.original.lowStockAlert)}
              onCommit={(v) => {
                const n = toInt(v);
                setDrafts((d) => {
                  const next = { ...d };
                  if (n === row.original.lowStockAlert) delete next[id];
                  else next[id] = n;
                  return next;
                });
              }}
            />
          );
        },
      }),
      productCol.accessor("stock", { header: "In stock", meta: { isMobileColumn: true }, cell: ({ row }) => <TableCell.Number value={row.original.stock} /> }),
      productCol.display({
        id: "status",
        header: "Status",
        meta: { isMobileColumn: true },
        cell: ({ row }) => {
          const st = statusOf(row.original);
          return (
            <TableCell.Badge
              alignment="left"
              label={st === "out" ? "Out of stock" : st === "low" ? "Low stock" : "In stock"}
              color={st === "out" ? "danger" : st === "low" ? "warning" : "success"}
            />
          );
        },
      }),
      productCol.display({
        id: "adjust",
        header: "",
        meta: { isMobileColumn: true },
        cell: ({ row }) => <TableCell.Icon alignment="right" Icon={MdTune} label="Adjust stock" onClick={() => onAdjust([row.original.id])} />,
      }),
    ],
    [drafts, onAdjust],
  );

  const table = useReactTable(
    new ClientTableConfig(rows, columns)
      .addRowSelection(selection, setSelection, (r) => r.id)
      .build(),
  );

  const selectedIds = Object.keys(selection).filter((k) => selection[k]);
  const stockValue = tracked.reduce((s, p) => s + p.costPrice * p.stock, 0);
  const salesValue = tracked.reduce((s, p) => s + p.salesPrice * p.stock, 0);
  const dirtyCount = Object.keys(drafts).length;

  const emptyState =
    products.length === 0
      ? {
          Icon: MdInventory2,
          label: "No products yet",
          description: "Import your product list first. Then you can choose which products to keep track of in Stock.",
          actions: [{ label: "Import products", onClick: onGoProducts }],
        }
      : tracked.length === 0
        ? {
            Icon: MdInventory2,
            label: "No products in Stock yet",
            description: "Stock only lists products you track. Add some of your products to start managing their quantities.",
            actions: [
              { label: "Add products to stock", onClick: onAddProducts },
              { label: "Go to Products", onClick: onGoProducts, variant: "secondary" as const },
            ],
          }
        : { Icon: MdSearch, label: "No products match your filters", description: "Try a different search, category or status." };

  return (
    <Page layout="full">
      <Page.Header>
        <Page.Title title="Stock" description="Here you can manage your inventory in real time. How to use inventory management." />
        <Page.Actions
          menuLabel="More actions"
          menu={[
            { value: "template", label: "Download spreadsheet template", onClick: onTemplate },
          ]}
          primary={products.length > 0 ? { label: "Add products", onClick: onAddProducts, isDisabled: untrackedCount === 0 } : undefined}
          secondary={products.length > 0 ? { label: "Import products", onClick: onImport } : undefined}
        />
      </Page.Header>
      <Page.Body>
        <div className="flex flex-col gap-6">
          {tracked.length > 0 && (
            <div className="flex flex-wrap gap-4">
              <StatTile value={String(tracked.length)} label="Total number of products" />
              <StatTile value={eur(stockValue)} label="Total stock value" />
              <StatTile value={eur(salesValue)} label="Total sales value" />
            </div>
          )}
          <div className="flex flex-col gap-4">
            {tracked.length > 0 && (
              <div className="flex flex-wrap items-center gap-3">
                <div className="w-72 shrink-0">
                  <Input fullWidth LeftIcon={MdSearch} placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>
                <Select
                  value={category}
                  onChange={(v) => setCategory(String(v))}
                  options={[{ value: ALL, label: "Category" }, ...categories.map((c) => ({ value: c, label: c }))]}
                />
                <Select
                  value={statusFilter}
                  onChange={(v) => setStatusFilter(String(v))}
                  options={[
                    { value: "all", label: "All statuses" },
                    { value: "attention", label: "Needs attention" },
                    { value: "out", label: "Out of stock" },
                    { value: "low", label: "Low stock" },
                    { value: "ok", label: "In stock" },
                  ]}
                />
              </div>
            )}
            {selectedIds.length > 0 && (
              <BulkActionContainer
                leadingContent={<Paragraph label={`${selectedIds.length} selected`} weight="semibold" />}
                actions={[
                  { label: "Adjust quantity", Icon: MdTune, priority: 1, onSelect: () => onAdjust(selectedIds) },
                  { label: "Set low stock alert", Icon: MdInventory2, priority: 2, onSelect: () => onSetAlerts(selectedIds) },
                ]}
                pinnedActions={[
                  {
                    label: "Remove from stock",
                    Icon: MdDelete,
                    onSelect: () => {
                      onStopTracking(selectedIds);
                      setSelection({});
                    },
                  },
                ]}
              />
            )}
            <DataTable table={table} emptyState={emptyState} />
          </div>
        </div>
      </Page.Body>
      {dirtyCount > 0 && (
        <Page.Footer>
          <div className="flex w-full items-center justify-between gap-4">
            <Paragraph label={`${dirtyCount} unsaved low stock ${dirtyCount === 1 ? "change" : "changes"}`} weight="semibold" />
            <div className="flex gap-2">
              <Button label="Discard" variant="secondary" onClick={() => setDrafts({})} />
              <Button
                label="Save changes"
                onClick={() => {
                  onSaveAlerts(drafts);
                  setDrafts({});
                }}
              />
            </div>
          </div>
        </Page.Footer>
      )}
    </Page>
  );
}

/* ------------------------------------------------------------------ */
/* Products                                                             */
/* ------------------------------------------------------------------ */

function ProductsPage({
  products,
  onImport,
  onOpen,
  onAddToStock,
  onAddProducts,
}: {
  products: Product[];
  onImport: () => void;
  onOpen: (id: string) => void;
  onAddToStock: (ids: string[]) => void;
  onAddProducts: () => void;
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(ALL);
  const [selection, setSelection] = useState<RowSelectionState>({});

  const categories = useMemo(() => [...new Set(products.map((p) => p.category))], [products]);
  const rows = useMemo(
    () =>
      products.filter(
        (p) =>
          (category === ALL || p.category === category) &&
          p.name.toLowerCase().includes(search.trim().toLowerCase()),
      ),
    [products, category, search],
  );

  const columns = useMemo(
    () => [
      selectColumn<Product>(),
      productCol.accessor("name", { header: "Name", meta: { isMobileColumn: true }, cell: ({ row }) => <TableCell.Text alignment="left" value={row.original.name} /> }),
      productCol.display({ id: "channel", header: "Sales channel", cell: ({ row }) => <TableCell.Text alignment="left" value={row.original.channels.join(", ") || "-"} /> }),
      productCol.accessor("category", { header: "Category", cell: ({ row }) => <TableCell.Text alignment="left" value={row.original.category} /> }),
      productCol.accessor("barcode", { header: "Barcode", cell: ({ row }) => <TableCell.Text alignment="left" value={row.original.barcode} /> }),
      productCol.accessor("salesPrice", { header: "Sales price", cell: ({ row }) => <TableCell.Number value={eur(row.original.salesPrice)} /> }),
    ],
    [],
  );

  const table = useReactTable(
    new ClientTableConfig(rows, columns)
      .addRowSelection(selection, setSelection, (r) => r.id)
      .build(),
  );

  const selectedIds = Object.keys(selection).filter((k) => selection[k]);
  const selectedUntracked = products.filter((p) => selectedIds.includes(p.id) && !p.tracked).length;

  return (
    <Page layout="full">
      <Page.Header>
        <Page.Title title="Products" description="Create and manage products for sale, including stock levels." />
        <Page.Actions
          menuLabel="More actions"
          primary={{ label: "Add products", onClick: onAddProducts }}
          secondary={{ label: "Import products", onClick: onImport }}
        />
      </Page.Header>
      <Page.Body>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            {products.length > 0 && (
              <div className="flex flex-wrap items-center gap-3">
                <div className="w-72 shrink-0">
                  <Input fullWidth LeftIcon={MdSearch} placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>
                <Select
                  value={category}
                  onChange={(v) => setCategory(String(v))}
                  options={[{ value: ALL, label: "Category" }, ...categories.map((c) => ({ value: c, label: c }))]}
                />
              </div>
            )}
            {selectedIds.length > 0 && (
              <BulkActionContainer
                leadingContent={
                  <div>
                    <Paragraph label={`${selectedIds.length} selected`} weight="semibold" />
                    <Paragraph label={`${selectedUntracked} not in Stock yet`} size="xs" />
                  </div>
                }
                actions={[
                  {
                    label: "Add to stock",
                    Icon: MdAddBox,
                    priority: 1,
                    disabled: selectedUntracked === 0,
                    onSelect: () => {
                      onAddToStock(selectedIds);
                      setSelection({});
                    },
                  },
                ]}
              />
            )}
            <DataTable
              table={table}
              onRowClick={(row) => onOpen(row.original.id)}
              emptyState={{
                Icon: MdInventory2,
                label: "No products yet",
                description: "Import your product list with AI. Prices and barcodes are filled in for you.",
                actions: [{ label: "Import products", onClick: onImport }],
              }}
            />
          </div>
        </div>
      </Page.Body>
    </Page>
  );
}

/* ------------------------------------------------------------------ */
/* Product page                                                         */
/* ------------------------------------------------------------------ */

function ProductPage({
  product,
  onSave,
  onDiscard,
}: {
  product: Product;
  onSave: (patch: Partial<Product>) => void;
  onDiscard: () => void;
}) {
  const [tracked, setTracked] = useState(product.tracked);
  const [stock, setStock] = useState(String(product.stock));
  const [alert, setAlert] = useState(String(product.lowStockAlert));

  const stockNum = toSignedInt(stock);
  const alertNum = toInt(alert);
  const low = tracked && stockNum > 0 && stockNum <= alertNum;
  const out = tracked && stockNum <= 0;

  return (
    <Page layout="full">
      <Page.Header>
        <Page.CloseTrigger variant="back" label="Back" onClick={onDiscard} />
        <Page.Title title={product.name} description={`${product.category} · ${product.barcode} · ${eur(product.salesPrice)}`} />
      </Page.Header>
      <Page.Body>
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
          <SectionHeader variant="h4" title="Stock" description="Count this product and keep its quantity up to date. Tracked products are managed on the Stock page." />
          <Divider />
          <InputDecoration
            layout="horizontal"
            label="Track this product"
            description="Count it down with every sale and show it on the Stock page."
          >
            <Switch value={tracked} onChange={setTracked} />
          </InputDecoration>
          {tracked && (
            <>
              <Divider />
              <div className="flex items-center gap-2">
                <Paragraph label="Status" weight="semibold" />
                {out ? <Badge label="Out of stock" color="danger" /> : low ? <Badge label="Low stock" color="warning" /> : <Badge label="In stock" color="success" />}
              </div>
              <div className="grid items-start gap-6 sm:grid-cols-2">
                <InputDecoration label="Quantity in stock" description="Can go below zero if more is sold than counted.">
                  <Input fullWidth type="number" value={stock} onChange={(e) => setStock(e.target.value)} />
                </InputDecoration>
                <InputDecoration label="Low stock alert" description="Once a day, one email lists all products that are low on stock.">
                  <Input fullWidth type="number" value={alert} onChange={(e) => setAlert(e.target.value)} />
                </InputDecoration>
              </div>
              {out ? (
                <Banner variant="warning" label="At the POS, the cashier sees a warning">
                  {`“${product.name}” doesn’t have enough in stock. If you complete the sale, inventory will become negative.`}
                </Banner>
              ) : (
                <Paragraph size="sm" label="When this product runs out, the POS warns the cashier. The sale can still go through." />
              )}
            </>
          )}
        </div>
      </Page.Body>
      <Page.Footer>
        <div className="flex w-full items-center justify-between">
          <Button label="Discard" variant="secondary" onClick={onDiscard} />
          <Button label="Save changes" onClick={() => onSave({ tracked, stock: stockNum, lowStockAlert: alertNum })} />
        </div>
      </Page.Footer>
    </Page>
  );
}

/* ------------------------------------------------------------------ */
/* Import + review                                                      */
/* ------------------------------------------------------------------ */

function ImportScreen({
  file,
  setFile,
  onBack,
  onScan,
}: {
  file: TDroppedFile | undefined;
  setFile: (f: TDroppedFile | undefined) => void;
  onBack: () => void;
  onScan: () => void;
}) {
  const dropzoneState = useDropzone({
    multiple: false,
    maxSize: 20 * 1024 * 1024,
    onDrop: (accepted) => {
      const f = accepted[0];
      if (!f) return;
      setFile({
        file: f,
        fileName: f.name,
        src: URL.createObjectURL(f),
        type: f.type === "application/pdf" ? "pdf" : "image",
      });
    },
  });

  return (
    <Page layout="full">
      <Page.Header>
        <Page.CloseTrigger variant="back" label="Back" onClick={onBack} />
        <Page.Title title="Import products with AI" />
      </Page.Header>
      <Page.Body>
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-4">
          <Heading variant="h3" label="Upload a menu or product list" />
          <Paragraph label="Drop a CSV/XLSX list, a PDF, or a photo of your product list. Make sure product names, and prices are clearly visible. The clearer the file, the better the results." />
          <FileUpload
            variant="single"
            file={file}
            dropzoneState={dropzoneState}
            onFileRemove={() => setFile(undefined)}
            translations={{
              uploadFile: "Upload files",
              dragAndDrop: "Drag & drop or browse to upload",
              dropFileHere: "Drop file here",
              fileTypes: "Images (PNG, JPG, WEBP, HEIC, HEIF), documents (PDF), or spreadsheets (CSV, XLSX). Max 20MB.",
              removeFile: "Remove file",
              openFile: "Open file",
            }}
          />
          <div>
            <Button label="Scan with AI" disabled={!file} onClick={onScan} />
          </div>
        </div>
      </Page.Body>
    </Page>
  );
}

function ReviewScreen({
  existingNames,
  detected,
  setDetected,
  onBack,
  onImport,
}: {
  existingNames: Set<string>;
  detected: DetectedRow[];
  setDetected: React.Dispatch<React.SetStateAction<DetectedRow[]>>;
  onBack: () => void;
  onImport: () => void;
}) {
  const edit = useCallback(
    (id: string, patch: Partial<DetectedRow>) => setDetected((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r))),
    [setDetected],
  );

  const columns = useMemo(
    () => [
      detectedCol.accessor("category", { header: "Category", cell: ({ row }) => <EditableCell value={row.original.category} label="Category" onCommit={(v) => edit(row.original.id, { category: v })} /> }),
      detectedCol.accessor("name", { header: "Product name", meta: { isMobileColumn: true }, cell: ({ row }) => <EditableCell value={row.original.name} label="Product name" onCommit={(v) => edit(row.original.id, { name: v })} /> }),
      detectedCol.accessor("salesPrice", { header: "Sales price", cell: ({ row }) => <EditableCell numeric display={eur(row.original.salesPrice)} value={String(row.original.salesPrice)} label="Sales price" onCommit={(v) => edit(row.original.id, { salesPrice: Number(v) || 0 })} /> }),
      detectedCol.accessor("vat", { header: "VAT rate", cell: ({ row }) => <EditableCell value={row.original.vat} label="VAT rate" onCommit={(v) => edit(row.original.id, { vat: v })} /> }),
      detectedCol.accessor("costPrice", { header: "Cost price", cell: ({ row }) => <EditableCell numeric display={eur(row.original.costPrice)} value={String(row.original.costPrice)} label="Cost price" onCommit={(v) => edit(row.original.id, { costPrice: Number(v) || 0 })} /> }),
      detectedCol.accessor("barcode", { header: "Barcode", cell: ({ row }) => <EditableCell value={row.original.barcode} label="Barcode" onCommit={(v) => edit(row.original.id, { barcode: v })} /> }),
      detectedCol.display({
        id: "warning",
        header: "",
        cell: ({ row }) => (existingNames.has(normName(row.original.name)) ? <Badge label="Already in Products" color="warning" /> : null),
      }),
      detectedCol.display({
        id: "remove",
        header: "",
        cell: ({ row }) => <TableCell.Icon alignment="right" Icon={MdDelete} label="Remove row" onClick={() => setDetected((prev) => prev.filter((r) => r.id !== row.original.id))} />,
      }),
    ],
    [edit, setDetected, existingNames],
  );
  const table = useReactTable(new ClientTableConfig(detected, columns).build());

  return (
    <Page layout="full">
      <Page.Header>
        <Page.CloseTrigger variant="back" label="Back" onClick={onBack} />
        <Page.Title
          title="Review detected products"
          description="We've prefilled prices and barcodes from your file. Every field is editable: click a cell to change anything that looks off, then finish the import."
        />
      </Page.Header>
      <Page.Body>
        <DataTable table={table} />
      </Page.Body>
      <Page.Footer>
        <div className="flex w-full items-center justify-between">
          <Button label="Cancel" variant="secondary" onClick={onBack} />
          <Button label={`Import ${detected.length} products`} onClick={onImport} disabled={detected.length === 0} />
        </div>
      </Page.Footer>
    </Page>
  );
}

/* ------------------------------------------------------------------ */
/* Modals                                                               */
/* ------------------------------------------------------------------ */

function AdjustModal({
  products,
  onClose,
  onSave,
}: {
  products: Product[];
  onClose: () => void;
  onSave: (next: Record<string, number>, alert?: number) => void;
}) {
  const [mode, setMode] = useState<Mode>("add");
  const [qty, setQty] = useState("");
  const [reason, setReason] = useState<string | undefined>();
  const multi = products.length > 1;
  const [alertVal, setAlertVal] = useState(multi ? "" : String(products[0]?.lowStockAlert ?? ""));
  const alertChanged = alertVal !== "" && (multi || toInt(alertVal) !== products[0]?.lowStockAlert);

  const n = qty === "" ? null : mode === "set" ? toSignedInt(qty) : toInt(qty);
  const nextOf = (p: Product) => (n === null ? null : mode === "add" ? p.stock + n : mode === "remove" ? p.stock - n : n);
  const below = products.filter((p) => {
    const nx = nextOf(p);
    return nx !== null && nx < 0;
  });
  const labels: Record<Mode, string> = { add: "Quantity to add", remove: "Quantity to remove", set: "New quantity" };
  const invalid = n === null && !alertChanged;

  return (
    <Modal
      variant="confirm"
      isOpen
      title="Adjust inventory"
      description={multi ? `${products.length} products selected` : products[0]?.name}
      confirmButtonLabel="Save changes"
      confirmButtonProps={{ disabled: invalid }}
      onConfirm={() => {
        if (invalid) return;
        const next: Record<string, number> = {};
        products.forEach((p) => (next[p.id] = nextOf(p) ?? p.stock));
        onSave(next, alertChanged ? toInt(alertVal) : undefined);
      }}
      onCancel={onClose}
    >
      <div className="flex flex-col gap-4">
        <SegmentedControl
          ariaLabel="Adjustment type"
          value={mode}
          onChange={setMode}
          options={[
            { value: "add", label: "Add" },
            { value: "remove", label: "Remove" },
            { value: "set", label: "Set to" },
          ]}
        />
        <InputDecoration label={labels[mode]}>
          <Input fullWidth type="number" value={qty} onChange={(e) => setQty(e.target.value)} />
        </InputDecoration>
        {below.length > 0 && (
          <Banner variant="warning" label={multi ? `${below.length} ${below.length === 1 ? "product" : "products"} will go below zero` : "Stock will go below zero"}>
            At the POS, the cashier sees a warning and can still complete the sale.
          </Banner>
        )}
        {n !== null && (
        <InputDecoration label="Reason">
          <Select
            placeholder="Reason (optional)"
            value={reason}
            onChange={(v) => setReason(String(v))}
            options={REASONS.map((r) => ({ value: r, label: r }))}
          />
        </InputDecoration>
        )}
        <div className="flex flex-col gap-2">
          <Paragraph label="Preview" weight="semibold" />
          <div className="flex max-h-48 flex-col overflow-y-auto rounded-lg border border-solid ui:border-accent-neutral-overlay">
            {products.map((p) => {
              const nx = nextOf(p);
              return (
                <div key={p.id} className="flex items-center gap-3 border-b border-solid p-3 last:border-b-0 ui:border-accent-neutral-overlay">
                  <ProductThumb category={p.category} />
                  <div className="min-w-0 flex-1">
                    <Paragraph label={p.name} weight="semibold" />
                    <Paragraph label={p.category} size="sm" />
                  </div>
                  {nx === null ? (
                    <span className="tabular-nums font-semibold">{p.stock}</span>
                  ) : (
                    <div className="flex items-center gap-2 tabular-nums font-semibold">
                      <span className="line-through ui:text-secondary">{p.stock}</span>
                      <span aria-hidden>→</span>
                      <span className={nx < 0 ? "ui:text-numeric-negative" : "ui:text-primary"}>{nx}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex flex-col gap-3 rounded-lg p-4 ui:bg-accent-neutral-raised">
          <Heading variant="h5" label="Low stock alert" />
        <InputDecoration
          label="Alert me when stock reaches"
          description={multi ? "Leave empty to keep each product's current alert." : "Once a day, one email lists all products that are low on stock."}
        >
          <Input fullWidth LeftIcon={AlertIcon} type="number" value={alertVal} onChange={(e) => setAlertVal(e.target.value)} />
        </InputDecoration>
        </div>
      </div>
    </Modal>
  );
}

const AlertIcon: typeof MdOutlineNotificationsActive = (props) => <MdOutlineNotificationsActive {...props} size={16} />;

function ProductThumb({ category }: { category: string }) {
  const Icon = category === "Shoes" ? MdHiking : category === "Accessories" ? MdWatch : MdCheckroom;
  return (
    <div className="flex size-12 shrink-0 items-center justify-center rounded-lg ui:bg-accent-neutral-raised">
      <Icon size={24} aria-hidden />
    </div>
  );
}

function LowStockAlertModal({
  count,
  onClose,
  onSave,
}: {
  count: number;
  onClose: () => void;
  onSave: (value: number) => void;
}) {
  const [value, setValue] = useState("");
  return (
    <Modal
      variant="confirm"
      isOpen
      title="Set low stock alert"
      description={`${count} ${count === 1 ? "product" : "products"} selected`}
      confirmButtonLabel="Save"
      confirmButtonProps={{ disabled: value === "" }}
      onConfirm={() => value !== "" && onSave(toInt(value))}
      onCancel={onClose}
    >
      <InputDecoration label="Low stock alert" description="Once a day, one email lists all products that are low on stock.">
        <Input fullWidth type="number" value={value} onChange={(e) => setValue(e.target.value)} />
      </InputDecoration>
    </Modal>
  );
}

function DuplicateImportModal({
  dups,
  total,
  onClose,
  onConfirm,
}: {
  dups: DetectedRow[];
  total: number;
  onClose: () => void;
  onConfirm: (skip: boolean) => void;
}) {
  const [choice, setChoice] = useState<"skip" | "all">("skip");
  const fresh = total - dups.length;
  return (
    <Modal
      variant="confirm"
      isOpen
      title={dups.length === 1 ? "A product already exists" : "Some products already exist"}
      description={`${dups.length} of ${total} products in your file have the same name as a product in Products.`}
      confirmButtonLabel={choice === "all" ? `Import all ${total}` : fresh > 0 ? `Import ${fresh} new ${fresh === 1 ? "product" : "products"}` : "Skip duplicates"}
      cancelButtonLabel="Back to review"
      onConfirm={() => onConfirm(choice === "skip")}
      onCancel={onClose}
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <Paragraph label="Already in Products" weight="semibold" />
          <div className="flex max-h-44 flex-col overflow-y-auto rounded-lg border border-solid ui:border-accent-neutral-overlay">
            {dups.map((d, i) => (
              <div key={d.id}>
                {i > 0 && <Divider />}
                <div className="flex items-center justify-between gap-4 px-4 py-3">
                  <Paragraph label={d.name} weight="semibold" />
                  <Badge label={d.category} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Paragraph label="What should we do with them?" weight="semibold" />
          <RadioGroup
            variant="card"
            direction="vertical"
            value={choice}
            onChange={(v) => setChoice(v as "skip" | "all")}
            options={[
              { value: "skip", label: "Skip duplicates", description: "Only import products that do not exist yet." },
              { value: "all", label: "Import them anyway", description: "You will have two products with the same name." },
            ]}
          />
        </div>
      </div>
    </Modal>
  );
}

function AddToStockModal({
  products,
  onClose,
  onConfirm,
}: {
  products: Product[];
  onClose: () => void;
  onConfirm: (ids: string[]) => void;
}) {
  const [picked, setPicked] = useState<string[]>([]);
  const all = picked.length === products.length && products.length > 0;
  return (
    <Modal
      variant="confirm"
      isOpen
      title="Add products to stock"
      description="Choose the products you want to keep track of. Their quantities will then be managed on the Stock page."
      confirmButtonLabel={picked.length > 0 ? `Add ${picked.length} to stock` : "Add to stock"}
      confirmButtonProps={{ disabled: picked.length === 0 }}
      onConfirm={() => onConfirm(picked)}
      onCancel={onClose}
    >
      {products.length === 0 ? (
        <Paragraph label="Every product is already tracked. Import more products to add them here." size="sm" />
      ) : (
      <div className="flex flex-col gap-2">
        <Checkbox
          label={`Select all (${products.length})`}
          value={all}
          subselected={picked.length > 0 && !all}
          onChange={(v) => setPicked(v ? products.map((p) => p.id) : [])}
        />
        <div className="flex max-h-72 flex-col gap-2 overflow-y-auto pt-2">
          {products.map((p) => (
            <Checkbox
              key={p.id}
              label={`${p.name} · ${p.category}`}
              value={picked.includes(p.id)}
              onChange={(v) => setPicked((prev) => (v ? [...prev, p.id] : prev.filter((x) => x !== p.id)))}
            />
          ))}
        </div>
      </div>
      )}
    </Modal>
  );
}

/* ------------------------------------------------------------------ */
/* Small pieces                                                         */
/* ------------------------------------------------------------------ */

/* The designsystem SummaryBox is a black block; the Figma uses a light grey tile. */
function StatTile({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex min-w-40 flex-col gap-1 rounded-lg p-4 ui:bg-accent-neutral-raised">
      <Heading variant="h4" label={value} />
      <Paragraph label={label} size="sm" />
    </div>
  );
}

function selectColumn<T>() {
  const helper = createColumnHelper<T>();
  return helper.display({
    id: "select",
    header: ({ table }) => (
      <SelectionHeaderCell
        checked={table.getIsAllRowsSelected()}
        partial={table.getIsSomeRowsSelected()}
        onChange={() => table.toggleAllRowsSelected()}
      />
    ),
    cell: ({ row }) => <TableCell.Selection checked={row.getIsSelected()} onChange={() => row.toggleSelected()} />,
  });
}

/* Plain text until clicked. Enter or blur saves, Escape cancels. */
function EditableCell({
  value,
  display,
  label,
  numeric,
  dirty,
  onCommit,
}: {
  value: string;
  display?: string;
  label: string;
  numeric?: boolean;
  dirty?: boolean;
  onCommit: (v: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  if (!editing) {
    return (
      <button
        type="button"
        aria-label={`Edit ${label}`}
        className="w-full cursor-text text-left"
        onClick={() => {
          setDraft(value);
          setEditing(true);
        }}
      >
        <TableCell.Text alignment={numeric ? "right" : "left"} variant={dirty ? "warning" : "default"} value={display ?? (value || "-")} />
      </button>
    );
  }
  const commit = () => {
    onCommit(draft);
    setEditing(false);
  };
  return (
    <div
      onKeyDown={(e: KeyboardEvent<HTMLDivElement>) => {
        if (e.key === "Enter") commit();
        if (e.key === "Escape") setEditing(false);
      }}
    >
      <Input ref={inputRef} fullWidth type={numeric ? "number" : "text"} value={draft} onChange={(e) => setDraft(e.target.value)} onBlur={commit} />
    </div>
  );
}
