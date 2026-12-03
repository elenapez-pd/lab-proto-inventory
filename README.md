---
name: Inventory
creator: elenapez-pd
created: 2026-12-02
repo: https://github.com/elenapez-pd/lab-proto-inventory
preview: https://inventory.prototypes.flatpay.dev
---

# Inventory

Clickable prototype of **Inventory V1** (Figma: Manage - Portal - WIP, "Portal 10.26").

Use the **New merchant / Has products** switch (top bar) to start empty or with data.

Flows:

1. **Import with AI**: from an empty Stock page, *Import products* goes to Products, then upload, *Review detected products*, then the products land on the Products page. The file has no stock counts, so nothing is tracked yet. If a product name already exists in Products, the row is flagged and Import warns (skip duplicates or import anyway).
2. **Stock**: empty states (no products / none tracked, with an *Add products to stock* picker for some or all), products sorted Out of stock, Low stock, In stock, status badges, status filter.
3. **Bulk actions on Stock**: multi-select, *Adjust quantity* (Add / Remove / Set to with before and after preview), *Set low stock alert*, *Remove from stock*.
4. **Low stock alert**: click a value to edit; unsaved edits show a *Save changes / Discard* bar. Merchants get one daily email listing all low stock products.
5. **Products**: multi-select, *Add to stock* in the bulk bar; the product page shows stock tracking.

7. **Stock history** on the product page, **POS stock settings** (keep selling / warn / block at zero) and a **spreadsheet template** download, all in the Stock page's more-actions menu.

Stock can go below zero. When it does, the Adjust modal says what the POS will do, and *POS stock settings* lets the merchant keep selling, warn or block, for out of stock and negative stock alike. Confirmations appear as toasts. All data is placeholder. Run it with `pnpm install` and `pnpm dev` (http://localhost:3002).
