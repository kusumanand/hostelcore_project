// ============================================================
// Store Manager Portal — mock data (frontend only)
// ============================================================

export const STORE_MANAGER = {
  name: "Deepak Choudhary",
  designation: "Store Manager",
  email: "deepak.choudhary@hostelcore.edu",
  phone: "+91 98200 77889",
  shift: "9:00 AM – 6:00 PM",
  photoInitials: "DC",
};

export const STORE_OVERVIEW = {
  totalInventoryValue: 842000,
  availableStock: 1240,
  lowStockItems: 6,
  outOfStockItems: 2,
  expiringProducts: 4,
  stockInToday: 38,
  stockOutToday: 22,
  pendingPurchaseOrders: 3,
  pendingApprovals: 2,
};

// ---- Inventory ----
export interface Product { id: string; name: string; category: string; unit: string; stock: number; threshold: number; overstock: number; expiry?: string; status: "In Stock" | "Low Stock" | "Out of Stock" | "Overstock" }
export const PRODUCTS: Product[] = [
  { id: "PRD-1", name: "Bedsheets (Single)", category: "Furniture Linen", unit: "pcs", stock: 320, threshold: 100, overstock: 500, status: "In Stock" },
  { id: "PRD-2", name: "LED Bulbs 9W", category: "Electrical", unit: "pcs", stock: 18, threshold: 50, overstock: 300, status: "Low Stock" },
  { id: "PRD-3", name: "Cleaning Detergent (5L)", category: "Housekeeping Supplies", unit: "cans", stock: 0, threshold: 10, overstock: 60, status: "Out of Stock" },
  { id: "PRD-4", name: "A4 Paper Reams", category: "Stationery", unit: "reams", stock: 640, threshold: 50, overstock: 300, expiry: undefined, status: "Overstock" },
  { id: "PRD-5", name: "First Aid Kits", category: "Medical Supplies", unit: "kits", stock: 22, threshold: 10, overstock: 40, expiry: "Dec 2026", status: "In Stock" },
];
export const CATEGORIES = ["Furniture Linen", "Electrical", "Housekeeping Supplies", "Stationery", "Medical Supplies", "Sports Equipment"];
export const UNITS = ["pcs", "kg", "L", "reams", "cans", "kits", "sets"];
export const STOCK_MOVEMENTS = [
  { id: "SM-1", product: "Bedsheets (Single)", type: "Stock In", qty: 100, date: "29 Jul 2026" },
  { id: "SM-2", product: "LED Bulbs 9W", type: "Stock Out", qty: 32, date: "29 Jul 2026" },
  { id: "SM-3", product: "Cleaning Detergent (5L)", type: "Stock Out", qty: 10, date: "28 Jul 2026" },
];
export const DAMAGED_ITEMS = [
  { id: "DMG-1", product: "Study Chairs", qty: 3, reportedOn: "27 Jul 2026", reason: "Broken during transfer" },
];

// ---- Procurement ----
export const PURCHASE_REQUESTS = [
  { id: "PR-1", item: "LED Bulbs 9W", qty: "200 pcs", requestedBy: "Store Manager", status: "Pending Approval", date: "28 Jul 2026" },
];
export const PURCHASE_ORDERS = [
  { id: "PO-201", vendor: "BrightLite Electricals", items: "LED Bulbs, Wiring", amount: 24000, date: "29 Jul 2026", status: "Ordered" },
  { id: "PO-200", vendor: "CleanPro Supplies", items: "Detergents & Cleaning Kits", amount: 15600, date: "25 Jul 2026", status: "Received" },
];
export const GRN_RECORDS = [
  { id: "GRN-88", po: "PO-200", vendor: "CleanPro Supplies", receivedOn: "27 Jul 2026", verifiedBy: "Deepak Choudhary" },
];
export const VENDOR_QUOTATIONS = [
  { id: "Q-1", vendor: "BrightLite Electricals", item: "LED Bulbs 9W (200 units)", price: 24000 },
  { id: "Q-2", vendor: "PowerHouse Electricals", item: "LED Bulbs 9W (200 units)", price: 22800 },
];

// ---- Vendors ----
export interface Vendor { id: string; name: string; category: string; contact: string; rating: number; status: "Active" | "Inactive" }
export const VENDORS: Vendor[] = [
  { id: "V-1", name: "BrightLite Electricals", category: "Electrical", contact: "+91 98111 44556", rating: 4.3, status: "Active" },
  { id: "V-2", name: "CleanPro Supplies", category: "Housekeeping", contact: "+91 98111 66778", rating: 4.6, status: "Active" },
  { id: "V-3", name: "Furnish India", category: "Furniture", contact: "+91 98111 22110", rating: 3.9, status: "Active" },
];
export const VENDOR_CONTRACTS = [{ id: "CT-1", vendor: "CleanPro Supplies", validTill: "31 Dec 2026", terms: "Monthly supply contract" }];

// ---- Warehouse ----
export const WAREHOUSE_OVERVIEW = { capacityUsedPct: 68, totalRacks: 24, totalBins: 96 };
export const STORAGE_LOCATIONS = [
  { rack: "R-01", bin: "B-01 to B-04", category: "Electrical", occupancy: "High" },
  { rack: "R-02", bin: "B-05 to B-08", category: "Housekeeping Supplies", occupancy: "Medium" },
  { rack: "R-03", bin: "B-09 to B-12", category: "Stationery", occupancy: "Low" },
];
export const WAREHOUSE_TRANSFERS = [{ id: "WT-1", from: "R-01", to: "R-04", item: "LED Bulbs 9W", qty: 50, date: "28 Jul 2026" }];

// ---- Assets ----
export interface HostelAsset { id: string; name: string; category: "Furniture" | "Electrical Equipment" | "Electronics" | "Kitchen Equipment" | "Sports Equipment" | "Cleaning Equipment" | "Medical Equipment" | "Office Equipment"; status: "Allocated" | "In Store" | "Under Repair" | "Disposed"; assignedTo?: string }
export const HOSTEL_ASSETS: HostelAsset[] = [
  { id: "AST-1", name: "Study Table (Set of 50)", category: "Furniture", status: "Allocated", assignedTo: "Block B" },
  { id: "AST-2", name: "Water Cooler", category: "Electrical Equipment", status: "In Store" },
  { id: "AST-3", name: "Treadmill", category: "Sports Equipment", status: "Under Repair" },
  { id: "AST-4", name: "Vacuum Cleaner", category: "Cleaning Equipment", status: "Allocated", assignedTo: "Housekeeping" },
];

// ---- Supply requests ----
export interface SupplyRequest { id: string; department: "Warden" | "Reception" | "Kitchen" | "Housekeeping" | "Laundry" | "Security" | "Medical Room" | "Library" | "Maintenance"; item: string; qty: string; priority: "Low" | "Medium" | "High"; status: "New" | "Approved" | "Issued" | "Rejected"; date: string }
export const SUPPLY_REQUESTS: SupplyRequest[] = [
  { id: "SR-1", department: "Housekeeping", item: "Cleaning Detergent (5L)", qty: "10 cans", priority: "High", status: "New", date: "29 Jul 2026" },
  { id: "SR-2", department: "Medical Room", item: "First Aid Kits", qty: "5 kits", priority: "Medium", status: "Approved", date: "27 Jul 2026" },
  { id: "SR-3", department: "Maintenance", item: "LED Bulbs 9W", qty: "30 pcs", priority: "High", status: "Issued", date: "25 Jul 2026" },
];

// ---- Issue & return ----
export interface IssueRecord { id: string; item: string; issuedTo: string; type: "Student" | "Department" | "Employee"; issueDate: string; dueDate?: string; status: "Issued" | "Returned" | "Overdue" | "Lost" | "Damaged" }
export const ISSUE_RETURN_RECORDS: IssueRecord[] = [
  { id: "IR-1", item: "Study Chair", issuedTo: "Aarav Mehta (RST-1001)", type: "Student", issueDate: "10 Jul 2024", status: "Issued" },
  { id: "IR-2", item: "Vacuum Cleaner", issuedTo: "Housekeeping Dept.", type: "Department", issueDate: "01 Jun 2026", dueDate: "01 Aug 2026", status: "Issued" },
  { id: "IR-3", item: "Table Lamp", issuedTo: "Priya Sharma (RST-1015)", type: "Student", issueDate: "05 Jul 2024", status: "Lost" },
];

// ---- Reports ----
export const STOCK_MOVEMENT_TREND = [
  { day: "Mon", in: 40, out: 28 }, { day: "Tue", in: 32, out: 35 }, { day: "Wed", in: 55, out: 22 },
  { day: "Thu", in: 28, out: 30 }, { day: "Fri", in: 38, out: 22 }, { day: "Sat", in: 15, out: 18 }, { day: "Sun", in: 10, out: 12 },
];
export const COST_BY_CATEGORY = [
  { category: "Electrical", cost: 24000 }, { category: "Housekeeping", cost: 15600 }, { category: "Furniture", cost: 42000 }, { category: "Stationery", cost: 8200 },
];

// ---- Notifications ----
export interface StorePortalNotification { id: string; title: string; body: string; time: string; read: boolean; category: "Stock" | "Expiry" | "Purchase" | "Vendor" | "Warehouse" | "Asset" }
export const STORE_NOTIFICATIONS: StorePortalNotification[] = [
  { id: "N1", title: "Low stock alert", body: "LED Bulbs 9W below threshold (18 left)", time: "1 hour ago", read: false, category: "Stock" },
  { id: "N2", title: "Out of stock", body: "Cleaning Detergent (5L) is out of stock", time: "3 hours ago", read: false, category: "Stock" },
  { id: "N3", title: "Purchase order placed", body: "PO-201 placed with BrightLite Electricals", time: "Yesterday", read: true, category: "Purchase" },
  { id: "N4", title: "Asset maintenance due", body: "Treadmill flagged for repair", time: "2 days ago", read: true, category: "Asset" },
];
