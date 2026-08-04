// ============================================================
// Parent Portal — mock data (frontend only, no backend calls)
// Scoped to a single logged-in parent's linked ward for the demo.
// ============================================================

export interface WardSummary {
  id: string;
  name: string;
  room: string;
  course: string;
  admittedOn: string;
  bloodGroup: string;
  photoInitials: string;
}

export const WARD: WardSummary = {
  id: "RST-1001",
  name: "Aarav Mehta",
  room: "B-204, Block B",
  course: "B.Tech CSE, 3rd Year",
  admittedOn: "12 Jul 2024",
  bloodGroup: "O+",
  photoInitials: "AM",
};

// ---- Attendance ----
export type DayAttendanceStatus = "present" | "absent" | "leave" | "half-day" | "weekend" | "future";

export interface AttendanceDay {
  date: string; // YYYY-MM-DD
  status: DayAttendanceStatus;
}

export const ATTENDANCE_SUMMARY = {
  month: "July 2026",
  percentage: 96,
  present: 27,
  absent: 1,
  leave: 2,
  totalDays: 30,
};

export const ATTENDANCE_HISTORY: AttendanceDay[] = Array.from({ length: 30 }, (_, i) => {
  const day = i + 1;
  const date = `2026-07-${String(day).padStart(2, "0")}`;
  if (day > 26) return { date, status: "future" as DayAttendanceStatus };
  if ([6, 13, 20].includes(day)) return { date, status: "weekend" as DayAttendanceStatus };
  if (day === 15) return { date, status: "leave" as DayAttendanceStatus };
  if (day === 22) return { date, status: "absent" as DayAttendanceStatus };
  if (day === 9) return { date, status: "half-day" as DayAttendanceStatus };
  return { date, status: "present" as DayAttendanceStatus };
});

// ---- Leave requests ----
export type LeaveStatus = "Pending" | "Approved" | "Rejected";

export interface LeaveRequest {
  id: string;
  type: "Home Visit" | "Medical" | "Outing" | "Emergency";
  from: string;
  to: string;
  reason: string;
  status: LeaveStatus;
  appliedOn: string;
}

export const LEAVE_REQUESTS: LeaveRequest[] = [
  { id: "LV-3001", type: "Home Visit", from: "02 Aug 2026", to: "05 Aug 2026", reason: "Family function", status: "Pending", appliedOn: "28 Jul 2026" },
  { id: "LV-3002", type: "Outing", from: "18 Jul 2026", to: "18 Jul 2026", reason: "Weekend outing with cousins", status: "Approved", appliedOn: "15 Jul 2026" },
  { id: "LV-3003", type: "Medical", from: "05 Jul 2026", to: "07 Jul 2026", reason: "Fever, home rest advised", status: "Approved", appliedOn: "04 Jul 2026" },
  { id: "LV-3004", type: "Emergency", from: "20 Jun 2026", to: "21 Jun 2026", reason: "Grandfather hospitalized", status: "Rejected", appliedOn: "19 Jun 2026" },
];

// ---- Fees ----
export interface FeeInvoice {
  id: string;
  title: string;
  amount: number;
  dueDate: string;
  status: "Paid" | "Due" | "Overdue";
  paidOn?: string;
  method?: string;
}

export const FEE_INVOICES: FeeInvoice[] = [
  { id: "INV-9001", title: "Hostel Fee — Q3 2026", amount: 45000, dueDate: "05 Aug 2026", status: "Due" },
  { id: "INV-9000", title: "Mess Fee — July 2026", amount: 6000, dueDate: "10 Jul 2026", status: "Overdue" },
  { id: "INV-8999", title: "Hostel Fee — Q2 2026", amount: 45000, dueDate: "05 May 2026", status: "Paid", paidOn: "02 May 2026", method: "UPI · Razorpay" },
  { id: "INV-8998", title: "Security Deposit", amount: 15000, dueDate: "01 Jul 2024", status: "Paid", paidOn: "28 Jun 2024", method: "Net Banking" },
];

export const FEE_SUMMARY = {
  totalDue: FEE_INVOICES.filter((f) => f.status !== "Paid").reduce((s, f) => s + f.amount, 0),
  nextDueDate: "05 Aug 2026",
  paidThisYear: 60000,
};

// ---- Notices ----
export interface Notice {
  id: string;
  title: string;
  body: string;
  postedOn: string;
  category: "General" | "Fees" | "Academic" | "Event" | "Emergency";
  pinned?: boolean;
}

export const NOTICES: Notice[] = [
  { id: "NTC-501", title: "Fee payment deadline extended", body: "The Q3 hostel fee deadline has been extended to 5 Aug 2026 due to the banking holiday.", postedOn: "28 Jul 2026", category: "Fees", pinned: true },
  { id: "NTC-500", title: "Independence Day celebration", body: "Hostel will host a flag hoisting ceremony at 8:00 AM on 15 Aug, followed by cultural events.", postedOn: "26 Jul 2026", category: "Event" },
  { id: "NTC-499", title: "Water supply maintenance — Block B", body: "Water supply to Block B will be interrupted from 10 AM–2 PM on 30 Jul for tank cleaning.", postedOn: "24 Jul 2026", category: "General" },
  { id: "NTC-498", title: "Mid-semester exam schedule released", body: "Mid-semester exams begin 12 Aug. Students should check the learning portal for the full timetable.", postedOn: "20 Jul 2026", category: "Academic" },
];

// ---- Complaints ----
export type ComplaintStatus = "Open" | "In Progress" | "Resolved";

export interface Complaint {
  id: string;
  title: string;
  category: "Maintenance" | "Mess" | "Housekeeping" | "Roommate" | "Other";
  raisedOn: string;
  status: ComplaintStatus;
  lastUpdate: string;
}

export const COMPLAINTS: Complaint[] = [
  { id: "CMP-2101", title: "AC not cooling in room B-204", category: "Maintenance", raisedOn: "24 Jul 2026", status: "In Progress", lastUpdate: "Technician assigned, visiting tomorrow" },
  { id: "CMP-2095", title: "Water leakage near washbasin", category: "Maintenance", raisedOn: "10 Jul 2026", status: "Resolved", lastUpdate: "Plumber fixed the pipe joint" },
  { id: "CMP-2080", title: "Mess food quality — last week", category: "Mess", raisedOn: "02 Jul 2026", status: "Resolved", lastUpdate: "Escalated to mess manager, menu revised" },
];

// ---- Health ----
export interface HealthRecord {
  id: string;
  date: string;
  type: "Clinic Visit" | "Vaccination" | "Emergency" | "Checkup";
  notes: string;
  medicine?: string;
}

export const HEALTH_RECORDS: HealthRecord[] = [
  { id: "MED-701", date: "06 Jul 2026", type: "Clinic Visit", notes: "Fever and body ache, advised rest for 2 days", medicine: "Paracetamol 650mg, twice daily" },
  { id: "MED-690", date: "18 Feb 2026", type: "Vaccination", notes: "Annual flu vaccination administered" },
  { id: "MED-655", date: "05 Jan 2026", type: "Checkup", notes: "Routine health checkup on admission — all normal" },
];

export const HEALTH_PROFILE = {
  bloodGroup: "O+",
  allergies: "None known",
  conditions: "None",
  emergencyContact: "+91 98765 43210 (Father)",
};

// ---- Meals ----
export interface MealPreBooking {
  id: string;
  date: string;
  meal: "Breakfast" | "Lunch" | "Snacks" | "Dinner";
  status: "Booked" | "Skipped" | "Guest Meal";
}

export const TODAY_MENU = [
  { meal: "Breakfast", time: "07:00 – 09:00", items: "Poha, Sprouts, Tea/Coffee, Banana" },
  { meal: "Lunch", time: "12:00 – 14:00", items: "Dal, Rice, Roti, Mixed Veg, Salad, Curd" },
  { meal: "Snacks", time: "16:00 – 17:00", items: "Samosa, Tea" },
  { meal: "Dinner", time: "19:00 – 21:00", items: "Paneer Curry, Rice, Roti, Salad" },
];

export const MEAL_PRE_BOOKINGS: MealPreBooking[] = [
  { id: "MPB-01", date: "30 Jul 2026", meal: "Breakfast", status: "Booked" },
  { id: "MPB-02", date: "30 Jul 2026", meal: "Lunch", status: "Booked" },
  { id: "MPB-03", date: "30 Jul 2026", meal: "Dinner", status: "Skipped" },
  { id: "MPB-04", date: "31 Jul 2026", meal: "Lunch", status: "Guest Meal" },
];

// ---- Visitor requests ----
export type VisitorRequestStatus = "Pending" | "Approved" | "Denied" | "Completed";

export interface VisitorRequest {
  id: string;
  visitorName: string;
  relation: string;
  requestedDate: string;
  timeSlot: string;
  status: VisitorRequestStatus;
}

export const VISITOR_REQUESTS: VisitorRequest[] = [
  { id: "VIS-4401", visitorName: "Rakesh Mehta", relation: "Father", requestedDate: "02 Aug 2026", timeSlot: "5:00 PM – 7:00 PM", status: "Approved" },
  { id: "VIS-4402", visitorName: "Sunita Mehta", relation: "Mother", requestedDate: "02 Aug 2026", timeSlot: "5:00 PM – 7:00 PM", status: "Approved" },
  { id: "VIS-4390", visitorName: "Rohan Mehta", relation: "Cousin", requestedDate: "19 Jul 2026", timeSlot: "3:00 PM – 5:00 PM", status: "Completed" },
];

// ---- Documents ----
export interface PortalDocument {
  id: string;
  name: string;
  category: "Admission" | "Agreement" | "ID" | "Fee Receipt" | "Report";
  uploadedOn: string;
  size: string;
}

export const DOCUMENTS: PortalDocument[] = [
  { id: "DOC-101", name: "Hostel Admission Form.pdf", category: "Admission", uploadedOn: "10 Jul 2024", size: "412 KB" },
  { id: "DOC-102", name: "Hostel Agreement — Signed.pdf", category: "Agreement", uploadedOn: "12 Jul 2024", size: "780 KB" },
  { id: "DOC-103", name: "Digital ID Card.pdf", category: "ID", uploadedOn: "15 Jul 2024", size: "220 KB" },
  { id: "DOC-104", name: "Fee Receipt — Q2 2026.pdf", category: "Fee Receipt", uploadedOn: "02 May 2026", size: "98 KB" },
  { id: "DOC-105", name: "Monthly Progress Report — Jun 2026.pdf", category: "Report", uploadedOn: "30 Jun 2026", size: "340 KB" },
];

// ---- Notifications ----
export interface PortalNotification {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
  category: "Fee" | "Attendance" | "Complaint" | "Notice" | "Visitor" | "Health";
}

export const NOTIFICATIONS: PortalNotification[] = [
  { id: "NT-01", title: "Fee reminder", body: "₹45,000 hostel fee due on 05 Aug 2026", time: "2 hours ago", read: false, category: "Fee" },
  { id: "NT-02", title: "Visitor request approved", body: "Your visit request for 02 Aug has been approved", time: "1 day ago", read: false, category: "Visitor" },
  { id: "NT-03", title: "Complaint update", body: "AC repair complaint is now In Progress", time: "1 day ago", read: true, category: "Complaint" },
  { id: "NT-04", title: "New notice posted", body: "Water supply maintenance — Block B", time: "3 days ago", read: true, category: "Notice" },
  { id: "NT-05", title: "Attendance alert", body: "Aarav was marked absent on 22 Jul", time: "5 days ago", read: true, category: "Attendance" },
];

// ---- Settings ----
export const NOTIFICATION_PREFERENCES = [
  { id: "fee", label: "Fee reminders", enabled: true },
  { id: "attendance", label: "Attendance alerts", enabled: true },
  { id: "complaint", label: "Complaint updates", enabled: true },
  { id: "notice", label: "Hostel notices", enabled: true },
  { id: "visitor", label: "Visitor request updates", enabled: true },
  { id: "whatsapp", label: "WhatsApp notifications", enabled: false },
];
