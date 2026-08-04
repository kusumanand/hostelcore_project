// ============================================================
// Accountant Portal — mock data (frontend only)
// ============================================================

export const ACCOUNTANT = {
  name: "Kavita Mehra",
  designation: "Accountant",
  email: "kavita.mehra@hostelcore.edu",
  phone: "+91 98200 88776",
  shift: "9:00 AM – 6:00 PM",
  photoInitials: "KM",
};

export const FINANCE_OVERVIEW = {
  totalRevenue: 4820000, monthlyIncome: 620000, monthlyExpenses: 385000, outstandingFees: 240000,
  feeCollectionRate: 92, pendingOnlinePayments: 6, vendorPaymentsDue: 3, payrollStatus: "Processed" as const, budgetUtilizationPct: 68,
};

// ---- Student fees ----
export interface StudentFee { id: string; student: string; room: string; amount: number; status: "Paid" | "Due" | "Overdue"; dueDate: string }
export const STUDENT_FEES: StudentFee[] = [
  { id: "FEE-1", student: "Aarav Mehta", room: "B-204", amount: 45000, status: "Due", dueDate: "05 Aug 2026" },
  { id: "FEE-2", student: "Priya Sharma", room: "C-112", amount: 6000, status: "Overdue", dueDate: "10 Jul 2026" },
  { id: "FEE-3", student: "Kabir Sen", room: "B-204", amount: 45000, status: "Paid", dueDate: "05 May 2026" },
];
export const FEE_STRUCTURE = [
  { type: "Hostel Fee", amount: 45000, frequency: "Quarterly" },
  { type: "Security Deposit", amount: 15000, frequency: "One-time" },
  { type: "Mess Fee", amount: 6000, frequency: "Monthly" },
  { type: "Laundry Charges", amount: 800, frequency: "Monthly" },
];
export const FEE_COLLECTION_TREND = [
  { month: "Mar", collected: 580000 }, { month: "Apr", collected: 610000 }, { month: "May", collected: 640000 }, { month: "Jun", collected: 590000 }, { month: "Jul", collected: 620000 },
];
export const REFUND_REQUESTS = [{ id: "RF-1", student: "Rohan Gupta", amount: 5000, reason: "Overpayment", status: "Pending" }];

// ---- Payroll ----
export const PAYROLL_SUMMARY = { processed: 52, pending: 6, totalPayout: 1840000 };
export const PAYROLL_RUNS = [
  { id: "PR-Jul", month: "July 2026", employees: 58, amount: 1840000, status: "Processed" },
  { id: "PR-Jun", month: "June 2026", employees: 57, amount: 1795000, status: "Processed" },
];

// ---- Expenses ----
export interface Expense { id: string; category: string; description: string; amount: number; date: string; status: "Approved" | "Pending" }
export const EXPENSES: Expense[] = [
  { id: "EXP-1", category: "Utility Bills", description: "Electricity — July", amount: 42000, date: "28 Jul 2026", status: "Approved" },
  { id: "EXP-2", category: "Maintenance", description: "Plumbing repair, Block B", amount: 6500, date: "27 Jul 2026", status: "Approved" },
  { id: "EXP-3", category: "Purchase", description: "Cleaning supplies", amount: 15600, date: "25 Jul 2026", status: "Pending" },
];
export const EXPENSE_BY_CATEGORY = [
  { category: "Utility", amount: 42000 }, { category: "Maintenance", amount: 28000 }, { category: "Purchases", amount: 51000 }, { category: "Travel", amount: 8000 },
];

// ---- Vendors ----
export const VENDOR_LEDGER = [
  { vendor: "BrightLite Electricals", outstanding: 24000, lastPayment: "10 Jul 2026" },
  { vendor: "CleanPro Supplies", outstanding: 0, lastPayment: "27 Jul 2026" },
];
export const VENDOR_PAYMENTS_DUE = [{ id: "VP-1", vendor: "BrightLite Electricals", amount: 24000, dueDate: "05 Aug 2026" }];

// ---- Invoices & receipts ----
export const INVOICES = [
  { id: "INV-9001", type: "Hostel Fee", party: "Aarav Mehta", amount: 45000, status: "Unpaid", date: "01 Jul 2026" },
  { id: "INV-9002", type: "Vendor", party: "BrightLite Electricals", amount: 24000, status: "Unpaid", date: "29 Jul 2026" },
];
export const RECEIPTS = [{ id: "RCP-501", party: "Kabir Sen", amount: 45000, date: "02 May 2026" }];

// ---- Budget ----
export const BUDGET_ALLOCATION = [
  { department: "Kitchen", allocated: 400000, used: 280000 },
  { department: "Maintenance", allocated: 200000, used: 165000 },
  { department: "Housekeeping", allocated: 120000, used: 90000 },
  { department: "Security", allocated: 150000, used: 95000 },
];

// ---- Accounting & ledger ----
export const JOURNAL_ENTRIES = [
  { id: "JE-1", date: "29 Jul 2026", description: "Fee collection — Kabir Sen", debit: 0, credit: 45000 },
  { id: "JE-2", date: "28 Jul 2026", description: "Electricity bill payment", debit: 42000, credit: 0 },
];
export const CASH_BANK_BOOK = { cashInHand: 45000, bankBalance: 1280000, pettyCash: 8000 };

// ---- Tax & compliance ----
export const TAX_SUMMARY = { gstCollected: 24000, tdsDeducted: 18500, filingsDue: 1 };
export const COMPLIANCE_REPORTS = [{ id: "CR-1", title: "Q1 GST Filing", status: "Filed", date: "15 Jul 2026" }];

// ---- Reports ----
export const REVENUE_EXPENSE_TREND = [
  { month: "Mar", revenue: 580000, expense: 360000 }, { month: "Apr", revenue: 610000, expense: 375000 },
  { month: "May", revenue: 640000, expense: 390000 }, { month: "Jun", revenue: 590000, expense: 370000 }, { month: "Jul", revenue: 620000, expense: 385000 },
];

// ---- Notifications ----
export interface AccPortalNotification { id: string; title: string; body: string; time: string; read: boolean; category: "Fee" | "Payroll" | "Budget" | "Tax" | "Vendor" }
export const ACC_NOTIFICATIONS: AccPortalNotification[] = [
  { id: "N1", title: "Fee overdue", body: "Priya Sharma's mess fee is overdue", time: "1 hour ago", read: false, category: "Fee" },
  { id: "N2", title: "Vendor payment due", body: "₹24,000 due to BrightLite Electricals on 05 Aug", time: "3 hours ago", read: false, category: "Vendor" },
  { id: "N3", title: "GST filing reminder", body: "Q1 filing due in 5 days", time: "Yesterday", read: true, category: "Tax" },
];
