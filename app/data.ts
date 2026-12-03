export type Product = {
  id: string;
  name: string;
  category: string;
  channels: ("POS" | "Online")[];
  barcode: string;
  costPrice: number;
  salesPrice: number;
  stock: number;
  lowStockAlert: number;
  tracked: boolean;
};

/* Seed data copied from the "Inventory V1" screens (Nordkap Apparel). */
export const INITIAL_PRODUCTS: Product[] = [
  { id: "p1", name: "Classic Cotton Tee", category: "T-Shirts", channels: ["POS", "Online"], barcode: "4260672131754", costPrice: 8, salesPrice: 24.9, stock: 7, lowStockAlert: 10, tracked: true },
  { id: "p2", name: "Essential V-Neck Tee", category: "T-Shirts", channels: ["POS"], barcode: "4280001494657", costPrice: 7, salesPrice: 22.9, stock: 34, lowStockAlert: 10, tracked: true },
  { id: "p3", name: "Slim Fit Jeans", category: "Jeans", channels: ["POS", "Online"], barcode: "4280001494015", costPrice: 28, salesPrice: 79.9, stock: 8, lowStockAlert: 10, tracked: true },
  { id: "p4", name: "Relaxed Straight Jeans", category: "Jeans", channels: ["Online"], barcode: "4260672131808", costPrice: 30, salesPrice: 84.9, stock: 41, lowStockAlert: 10, tracked: true },
  { id: "p5", name: "Denim Jacket", category: "Jackets", channels: ["POS", "Online"], barcode: "4280001494121", costPrice: 45, salesPrice: 119.9, stock: 63, lowStockAlert: 10, tracked: true },
  { id: "p6", name: "Puffer Jacket", category: "Jackets", channels: ["POS"], barcode: "4280001494848", costPrice: 55, salesPrice: 149.9, stock: 5, lowStockAlert: 10, tracked: true },
  { id: "p7", name: "Canvas Low-Top Sneakers", category: "Shoes", channels: [], barcode: "4251790800035", costPrice: 24, salesPrice: 69.9, stock: 7, lowStockAlert: 10, tracked: true },
  { id: "p8", name: "Running Sneakers", category: "Shoes", channels: ["POS", "Online"], barcode: "4780201379629", costPrice: 38, salesPrice: 99.9, stock: 88, lowStockAlert: 10, tracked: true },
  { id: "p9", name: "Leather Belt", category: "Accessories", channels: ["Online"], barcode: "4025127090976", costPrice: 11, salesPrice: 34.9, stock: 120, lowStockAlert: 20, tracked: true },
  { id: "p10", name: "Wool Beanie", category: "Accessories", channels: ["POS"], barcode: "4025127020997", costPrice: 6, salesPrice: 19.9, stock: 0, lowStockAlert: 24, tracked: true },
  { id: "p11", name: "Linen Shirt", category: "Shirts", channels: ["POS", "Online"], barcode: "4260672131900", costPrice: 21, salesPrice: 59.9, stock: 0, lowStockAlert: 10, tracked: false },
  { id: "p12", name: "Chino Shorts", category: "Shorts", channels: ["POS"], barcode: "4260672131917", costPrice: 16, salesPrice: 44.9, stock: 0, lowStockAlert: 10, tracked: false },
  { id: "p13", name: "Wool Socks (3-pack)", category: "Accessories", channels: ["POS", "Online"], barcode: "4025127020010", costPrice: 5, salesPrice: 14.9, stock: 0, lowStockAlert: 10, tracked: false },
  { id: "p14", name: "Baseball Cap", category: "Accessories", channels: ["Online"], barcode: "4025127020027", costPrice: 7, salesPrice: 24.9, stock: 0, lowStockAlert: 10, tracked: false },
];

/* Rows the AI "detects" in the uploaded file on the import screen. */
export type DetectedRow = {
  id: string;
  category: string;
  name: string;
  salesPrice: number;
  vat: string;
  costPrice: number;
  barcode: string;
};

export const DETECTED_ROWS: DetectedRow[] = [
  { id: "d1", category: "T-Shirts", name: "Merino Wool Tee", salesPrice: 39.9, vat: "19%", costPrice: 14, barcode: "9999999999993" },
  { id: "d2", category: "T-Shirts", name: "Pocket Tee", salesPrice: 19.9, vat: "19%", costPrice: 6, barcode: "" },
  { id: "d3", category: "Jeans", name: "Skinny Jeans", salesPrice: 74.9, vat: "19%", costPrice: 26, barcode: "4280001494022" },
  { id: "d4", category: "Jeans", name: "Wide Leg Jeans", salesPrice: 89.9, vat: "19%", costPrice: 31, barcode: "0000000000000" },
  { id: "d5", category: "Jackets", name: "Bomber Jacket", salesPrice: 129.9, vat: "19%", costPrice: 48, barcode: "4280001494129" },
  { id: "d6", category: "Jackets", name: "Rain Jacket", salesPrice: 109.9, vat: "19%", costPrice: 40, barcode: "4280001494856" },
  { id: "d7", category: "Accessories", name: "Silk Scarf", salesPrice: 29.9, vat: "19%", costPrice: 9, barcode: "4025127090983" },
  { id: "d8", category: "Accessories", name: "Wool Gloves", salesPrice: 24.9, vat: "19%", costPrice: 8, barcode: "4025127020997" },
  { id: "d9", category: "Accessories", name: "Canvas Tote", salesPrice: 17.9, vat: "19%", costPrice: 5, barcode: "9999999999991" },
  { id: "d10", category: "Shoes", name: "Leather Loafers", salesPrice: 119.9, vat: "19%", costPrice: 45, barcode: "9999999999992" },
  { id: "d11", category: "T-Shirts", name: "Linen Tee", salesPrice: 34.9, vat: "19%", costPrice: 12, barcode: "9999999999994" },
];

export const REASONS = [
  "Received stock",
  "Sold outside POS",
  "Damaged / written off",
  "Stocktake correction",
  "Other",
];

export const eur = (n: number) =>
  new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(n);

export const TEMPLATE_CSV =
  "Category,Product name,Sales price,VAT rate,Cost price,Barcode\n" +
  "T-Shirts,Merino Wool Tee,39.90,19%,14.00,9999999999993\n" +
  "Accessories,Silk Scarf,29.90,19%,9.00,4025127090983\n";
