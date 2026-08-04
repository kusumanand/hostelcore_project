// ============================================================
// Admin Portal — mock data (frontend only)
// ============================================================

export const ADMIN = {
  name: "Rajesh Malhotra",
  designation: "Hostel Admin",
  email: "rajesh.malhotra@hostelcore.edu",
  phone: "+91 98200 10001",
  shift: "9:00 AM – 6:00 PM",
  photoInitials: "RM",
};

export const ADMIN_OVERVIEW = {
  totalStudents: 180, occupiedRooms: 86, vacantRooms: 4, newAdmissions: 3, pendingAdmissions: 2,
  totalEmployees: 58, studentAttendance: 96, employeeAttendance: 92, todaysVisitors: 9, activeGatePasses: 4,
  pendingComplaints: 5, pendingMaintenance: 3, pendingLeaveRequests: 6, feeCollectionRate: 92, revenue: 620000,
  inventoryAlerts: 3, medicalAlerts: 1, sosAlerts: 1,
};

// ---- Student management ----
export const STUDENTS = [
  { id: "RST-1001", name: "Aarav Mehta", room: "B-204", course: "B.Tech CSE, 3rd Year", status: "Active" as const },
  { id: "RST-1002", name: "Kabir Sen", room: "B-204", course: "B.Tech ECE, 3rd Year", status: "Active" as const },
  { id: "RST-1015", name: "Priya Sharma", room: "C-112", course: "B.Sc Physics, 2nd Year", status: "On Leave" as const },
];
export const NEW_ADMISSIONS = [{ id: "ADM-1", name: "Meera Iyer", status: "Pending Verification" }];

// ---- Room & hostel ----
export const ROOM_OVERVIEW = { occupied: 86, vacant: 4, total: 90 };
export const BUILDINGS = [
  { name: "Block A", floors: 4, rooms: 40, occupancy: 92 },
  { name: "Block B", floors: 5, rooms: 50, occupancy: 96 },
];

// ---- Employee management ----
export const EMPLOYEES = [
  { id: "EMP-1", name: "Ramesh Yadav", department: "Kitchen", designation: "Mess Manager", status: "Active" as const },
  { id: "EMP-2", name: "Vikram Singh", department: "Security", designation: "Security Guard", status: "Active" as const },
  { id: "EMP-3", name: "Dr. Neha Kapoor", department: "Medical", designation: "Medical Officer", status: "Active" as const },
];
export const DEPARTMENT_COUNTS = [
  { department: "Kitchen", count: 8 }, { department: "Security", count: 12 }, { department: "Housekeeping", count: 10 },
  { department: "Maintenance", count: 6 }, { department: "Medical", count: 2 }, { department: "Library", count: 2 },
];

// ---- Attendance ----
export const STUDENT_ATTENDANCE_TREND = [
  { day: "Mon", pct: 95 }, { day: "Tue", pct: 96 }, { day: "Wed", pct: 94 }, { day: "Thu", pct: 97 }, { day: "Fri", pct: 96 }, { day: "Sat", pct: 92 }, { day: "Sun", pct: 90 },
];
export const EMPLOYEE_ATTENDANCE = { present: 53, absent: 3, late: 2 };

// ---- Leave & gate pass ----
export const LEAVE_REQUESTS = [
  { id: "LV-1", name: "Aarav Mehta", type: "Student Leave", from: "02 Aug 2026", to: "05 Aug 2026", status: "Pending" as const },
  { id: "LV-2", name: "Anjali Verma", type: "Employee Leave", from: "28 Jul 2026", to: "30 Jul 2026", status: "Pending" as const },
];
export const GATE_PASS_REQUESTS = [{ id: "GP-1", name: "Priya Sharma", purpose: "Doctor visit", date: "31 Jul 2026", status: "Pending" as const }];

// ---- Visitors ----
export const VISITORS = [
  { id: "V-1", name: "Rakesh Mehta", visiting: "Aarav Mehta", time: "5:00 PM", status: "Checked In" as const },
  { id: "V-2", name: "Anita Sen", visiting: "Kabir Sen", time: "6:00 PM", status: "Pending Approval" as const },
];

// ---- Finance overview ----
export const FINANCE_SUMMARY = { collected: 4820000, pending: 240000, refundRequests: 1 };
export const FEE_COLLECTION_TREND = [
  { month: "Mar", collected: 580000 }, { month: "Apr", collected: 610000 }, { month: "May", collected: 640000 }, { month: "Jun", collected: 590000 }, { month: "Jul", collected: 620000 },
];

// ---- Mess ----
export const TODAY_MENU = { breakfast: "Poha, Tea", lunch: "Dal, Rice, Roti, Mixed Veg", dinner: "Paneer Curry, Rice, Roti" };
export const MESS_COMPLAINTS_COUNT = 2;
export const MEAL_ATTENDANCE_PCT = 92;

// ---- Inventory & assets ----
export const LOW_STOCK_ITEMS = [{ name: "Cleaning Detergent (5L)", stock: 0 }, { name: "LED Bulbs 9W", stock: 18 }];
export const ASSET_SUMMARY = { totalAssets: 240, underMaintenance: 5 };

// ---- Complaints & helpdesk ----
export const COMPLAINTS = [
  { id: "CMP-1", title: "AC not cooling in B-204", category: "Maintenance", raisedBy: "Aarav Mehta (Student)", status: "In Progress" as const },
  { id: "CMP-2", title: "Payslip discrepancy", category: "HR", raisedBy: "Vikram Singh (Employee)", status: "Open" as const },
];

// ---- Maintenance ----
export const MAINTENANCE_REQUESTS = [
  { id: "MR-1", room: "B-204", issue: "AC not cooling", status: "In Progress" as const },
  { id: "MR-2", room: "Common Washroom, Floor 2", issue: "Leaking tap", status: "Pending" as const },
];

// ---- Medical & emergency ----
export const MEDICAL_ALERTS = [{ id: "MA-1", student: "Rohan Gupta", room: "A-108", issue: "Allergic reaction", status: "Active" as const }];
export const EMERGENCY_CONTACTS = [
  { label: "Medical Officer", name: "Dr. Neha Kapoor", phone: "+91 98200 55044" },
  { label: "Security Desk", name: "Main Gate", phone: "+91 98200 99000" },
];

// ---- Reports ----
export const DEPARTMENT_PERFORMANCE = [
  { department: "Kitchen", score: 88 }, { department: "Security", score: 94 }, { department: "Housekeeping", score: 82 }, { department: "Maintenance", score: 79 },
];

// ---- Notifications ----
export interface AdminPortalNotification { id: string; title: string; body: string; time: string; read: boolean; category: "Student" | "Employee" | "Emergency" | "Maintenance" | "Fee" }
export const ADMIN_NOTIFICATIONS: AdminPortalNotification[] = [
  { id: "N1", title: "SOS Alert", body: "Rohan Gupta (A-108) triggered SOS", time: "1 hour ago", read: false, category: "Emergency" },
  { id: "N2", title: "New admission application", body: "Meera Iyer applied for B.Tech CSE", time: "3 hours ago", read: false, category: "Student" },
  { id: "N3", title: "Low stock alert", body: "Cleaning Detergent is out of stock", time: "Yesterday", read: true, category: "Maintenance" },
];
