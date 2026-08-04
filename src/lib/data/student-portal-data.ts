// ============================================================
// Student Portal — mock data (frontend only, no backend calls)
// Scoped to a single logged-in student for the demo.
// ============================================================

export const STUDENT = {
  id: "RST-1001",
  name: "Aarav Mehta",
  rollNo: "CSE2023-047",
  course: "B.Tech Computer Science, 3rd Year",
  email: "aarav.mehta@hostelcore.edu",
  phone: "+91 91234 56780",
  dob: "14 Mar 2005",
  photoInitials: "AM",
  admittedOn: "12 Jul 2024",
};

export const PARENT_INFO = {
  fatherName: "Rakesh Mehta",
  fatherPhone: "+91 98765 43210",
  motherName: "Sunita Mehta",
  motherPhone: "+91 98765 43211",
  address: "24 MG Road, Indore, Madhya Pradesh",
};

export const HOSTEL_INFO = {
  hostel: "Sunrise Boys Hostel",
  building: "Block B",
  floor: "2nd Floor",
  room: "B-204",
  bed: "Bed 2",
  roomType: "Double Sharing",
  warden: "Mr. Suresh Nair",
  wardenPhone: "+91 98200 11223",
};

export const ROOMMATES = [
  { id: "RST-1002", name: "Kabir Sen", course: "B.Tech ECE, 3rd Year", bed: "Bed 1" },
];

export const EMERGENCY_CONTACTS = [
  { label: "Father", name: "Rakesh Mehta", phone: "+91 98765 43210" },
  { label: "Warden", name: "Mr. Suresh Nair", phone: "+91 98200 11223" },
  { label: "Security Desk", name: "Main Gate", phone: "+91 98200 99000" },
  { label: "Medical Officer", name: "Dr. Neha Kapoor", phone: "+91 98200 55044" },
];

// ---- Attendance ----
export type DayAttendanceStatus = "present" | "absent" | "leave" | "half-day" | "weekend" | "future";
export interface AttendanceDay { date: string; status: DayAttendanceStatus }

export const ATTENDANCE_SUMMARY = { month: "July 2026", percentage: 96, present: 27, absent: 1, leave: 2, totalDays: 30 };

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

// ---- Leave ----
export type LeaveStatus = "Pending" | "Approved" | "Rejected" | "Cancelled";
export interface LeaveRequest {
  id: string; type: "Home Visit" | "Medical" | "Outing" | "Emergency";
  from: string; to: string; reason: string; status: LeaveStatus; appliedOn: string;
}
export const LEAVE_REQUESTS: LeaveRequest[] = [
  { id: "LV-3001", type: "Home Visit", from: "02 Aug 2026", to: "05 Aug 2026", reason: "Family function", status: "Pending", appliedOn: "28 Jul 2026" },
  { id: "LV-3002", type: "Outing", from: "18 Jul 2026", to: "18 Jul 2026", reason: "Weekend outing", status: "Approved", appliedOn: "15 Jul 2026" },
  { id: "LV-3003", type: "Medical", from: "05 Jul 2026", to: "07 Jul 2026", reason: "Fever, home rest advised", status: "Approved", appliedOn: "04 Jul 2026" },
  { id: "LV-3004", type: "Emergency", from: "20 Jun 2026", to: "21 Jun 2026", reason: "Grandfather hospitalized", status: "Rejected", appliedOn: "19 Jun 2026" },
];

// ---- Gate Pass ----
export type GatePassStatus = "Pending" | "Approved" | "Denied" | "Used" | "Expired";
export interface GatePass {
  id: string; purpose: string; date: string; outTime: string; inTime: string; status: GatePassStatus;
}
export const GATE_PASSES: GatePass[] = [
  { id: "GP-7701", purpose: "Grocery shopping", date: "29 Jul 2026", outTime: "5:00 PM", inTime: "7:00 PM", status: "Used" },
  { id: "GP-7702", purpose: "Doctor visit", date: "31 Jul 2026", outTime: "10:00 AM", inTime: "1:00 PM", status: "Pending" },
];
export const GATE_PASS_TIMELINE = [
  { step: "Submitted", done: true, time: "31 Jul, 8:02 AM" },
  { step: "Warden Review", done: false, time: "Pending" },
  { step: "Approved", done: false, time: "—" },
  { step: "Gate Verification", done: false, time: "—" },
];

// ---- Visitor requests ----
export type VisitorRequestStatus = "Pending" | "Approved" | "Denied" | "Completed";
export interface VisitorRequest { id: string; visitorName: string; relation: string; requestedDate: string; timeSlot: string; status: VisitorRequestStatus }
export const VISITOR_REQUESTS: VisitorRequest[] = [
  { id: "VIS-4401", visitorName: "Rakesh Mehta", relation: "Father", requestedDate: "02 Aug 2026", timeSlot: "5:00 PM – 7:00 PM", status: "Approved" },
  { id: "VIS-4390", visitorName: "Rohan Mehta", relation: "Cousin", requestedDate: "19 Jul 2026", timeSlot: "3:00 PM – 5:00 PM", status: "Completed" },
];

// ---- Finance ----
export interface FeeInvoice { id: string; title: string; amount: number; dueDate: string; status: "Paid" | "Due" | "Overdue"; paidOn?: string; method?: string }
export const FEE_INVOICES: FeeInvoice[] = [
  { id: "INV-9001", title: "Hostel Fee — Q3 2026", amount: 45000, dueDate: "05 Aug 2026", status: "Due" },
  { id: "INV-9000", title: "Mess Fee — July 2026", amount: 6000, dueDate: "10 Jul 2026", status: "Overdue" },
  { id: "INV-8999", title: "Hostel Fee — Q2 2026", amount: 45000, dueDate: "05 May 2026", status: "Paid", paidOn: "02 May 2026", method: "UPI · Razorpay" },
];
export const FEE_SUMMARY = {
  totalDue: FEE_INVOICES.filter((f) => f.status !== "Paid").reduce((s, f) => s + f.amount, 0),
  nextDueDate: "05 Aug 2026",
  paidThisYear: 45000,
};
export const SCHOLARSHIP = {
  name: "Merit Scholarship 2026",
  status: "Approved" as const,
  amount: 20000,
  appliedOn: "01 Jun 2026",
  history: [
    { year: "2025-26", name: "Merit Scholarship", amount: 20000, status: "Approved" },
    { year: "2024-25", name: "State Merit Scholarship", amount: 15000, status: "Approved" },
  ],
};

// ---- Mess & Laundry ----
export const WEEKLY_MENU = [
  { day: "Monday", breakfast: "Poha, Tea", lunch: "Dal, Rice, Roti, Mixed Veg", snacks: "Samosa, Tea", dinner: "Paneer Curry, Rice, Roti" },
  { day: "Tuesday", breakfast: "Idli Sambhar", lunch: "Rajma, Rice, Roti, Salad", snacks: "Bread Pakora", dinner: "Chole, Rice, Roti" },
  { day: "Wednesday", breakfast: "Aloo Paratha, Curd", lunch: "Kadhi, Rice, Roti", snacks: "Cutlet, Tea", dinner: "Mix Veg, Dal, Roti" },
  { day: "Thursday", breakfast: "Upma, Tea", lunch: "Chana, Rice, Roti, Salad", snacks: "Momos", dinner: "Palak Paneer, Rice, Roti" },
  { day: "Friday", breakfast: "Sandwich, Juice", lunch: "Dal Fry, Rice, Roti", snacks: "Chips, Tea", dinner: "Egg Curry / Veg Kofta, Rice" },
  { day: "Saturday", breakfast: "Poha, Tea", lunch: "Sambhar, Rice, Roti", snacks: "Pakora", dinner: "Special Thali" },
  { day: "Sunday", breakfast: "Chole Bhature", lunch: "Biryani, Raita", snacks: "Ice Cream", dinner: "Light Khichdi" },
];
export interface MealPreBooking { id: string; date: string; meal: "Breakfast" | "Lunch" | "Snacks" | "Dinner"; status: "Booked" | "Skipped" }
export const MEAL_PRE_BOOKINGS: MealPreBooking[] = [
  { id: "MPB-01", date: "30 Jul 2026", meal: "Breakfast", status: "Booked" },
  { id: "MPB-02", date: "30 Jul 2026", meal: "Lunch", status: "Booked" },
  { id: "MPB-03", date: "30 Jul 2026", meal: "Dinner", status: "Skipped" },
];
export interface LaundryBooking { id: string; type: "Pickup" | "Delivery"; date: string; items: number; status: "Scheduled" | "In Progress" | "Delivered" }
export const LAUNDRY_BOOKINGS: LaundryBooking[] = [
  { id: "LDY-201", type: "Pickup", date: "29 Jul 2026", items: 8, status: "Delivered" },
  { id: "LDY-202", type: "Pickup", date: "31 Jul 2026", items: 5, status: "Scheduled" },
];

// ---- Productivity ----
export interface StudyRoomSlot { id: string; room: string; date: string; time: string; status: "Booked" | "Available" }
export const STUDY_ROOMS = [
  { id: "SR-1", name: "Study Room A", capacity: 6, available: true },
  { id: "SR-2", name: "Study Room B", capacity: 4, available: false },
  { id: "SR-3", name: "Silent Zone", capacity: 10, available: true },
];
export const STUDY_ROOM_BOOKINGS: StudyRoomSlot[] = [
  { id: "SRB-1", room: "Study Room A", date: "31 Jul 2026", time: "6:00 PM – 8:00 PM", status: "Booked" },
];
export interface Assignment { id: string; title: string; subject: string; uploadedBy: string; date: string; size: string }
export const ASSIGNMENTS: Assignment[] = [
  { id: "ASG-01", title: "Data Structures — Assignment 4", subject: "CS301", uploadedBy: "You", date: "27 Jul 2026", size: "1.2 MB" },
  { id: "ASG-02", title: "Shared Notes — OS Unit 3", subject: "CS302", uploadedBy: "Kabir Sen", date: "25 Jul 2026", size: "860 KB" },
];
export const TIMETABLE = [
  { day: "Monday", slots: "9-11 DBMS · 11-1 OS · 2-4 Lab" },
  { day: "Tuesday", slots: "9-11 CN · 11-1 DSA · 2-4 AI" },
  { day: "Wednesday", slots: "9-11 DBMS Lab · 2-4 OS" },
];
export const RESOURCES = [
  { id: "RES-1", title: "DBMS Unit 1-5 Notes", type: "PDF" },
  { id: "RES-2", title: "OS Previous Year Papers", type: "PDF" },
  { id: "RES-3", title: "Placement Prep Sheet", type: "Sheet" },
];

// ---- Requests & Services ----
export type ComplaintStatus = "Open" | "In Progress" | "Resolved";
export interface Complaint { id: string; title: string; category: "Maintenance" | "Mess" | "Housekeeping" | "Roommate" | "Other"; raisedOn: string; status: ComplaintStatus; lastUpdate: string }
export const COMPLAINTS: Complaint[] = [
  { id: "CMP-2101", title: "AC not cooling in room B-204", category: "Maintenance", raisedOn: "24 Jul 2026", status: "In Progress", lastUpdate: "Technician assigned, visiting tomorrow" },
  { id: "CMP-2095", title: "Water leakage near washbasin", category: "Maintenance", raisedOn: "10 Jul 2026", status: "Resolved", lastUpdate: "Plumber fixed the pipe joint" },
];
export interface ServiceRequest { id: string; type: "Electric Repair" | "Plumbing" | "Internet Issue" | "Furniture Repair" | "Housekeeping" | "Maintenance"; raisedOn: string; status: ComplaintStatus }
export const SERVICE_REQUESTS: ServiceRequest[] = [
  { id: "SVC-501", type: "Internet Issue", raisedOn: "26 Jul 2026", status: "Resolved" },
  { id: "SVC-502", type: "Furniture Repair", raisedOn: "28 Jul 2026", status: "Open" },
];
export interface AssetBooking { id: string; asset: "Projector" | "Sports Equipment" | "Meeting Room" | "Event Hall" | "Common Hall"; date: string; status: "Pending" | "Approved" }
export const ASSET_BOOKINGS: AssetBooking[] = [
  { id: "AST-11", asset: "Common Hall", date: "03 Aug 2026", status: "Approved" },
];
export const ASSETS_AVAILABLE = ["Projector", "Sports Equipment", "Meeting Room", "Event Hall", "Common Hall"] as const;

// ---- Health ----
export const HEALTH_PROFILE = { bloodGroup: "O+", allergies: "None known", medications: "None", emergencyContact: "+91 98765 43210 (Father)" };
export interface HealthRecord { id: string; date: string; type: "Clinic Visit" | "Vaccination" | "Emergency" | "Checkup"; notes: string; medicine?: string }
export const HEALTH_RECORDS: HealthRecord[] = [
  { id: "MED-701", date: "06 Jul 2026", type: "Clinic Visit", notes: "Fever and body ache, advised rest for 2 days", medicine: "Paracetamol 650mg, twice daily" },
  { id: "MED-655", date: "05 Jan 2026", type: "Checkup", notes: "Routine health checkup on admission — all normal" },
];
export const SOS_HISTORY = [
  { id: "SOS-01", date: "12 Mar 2026", type: "Medical", status: "Resolved", notes: "Minor injury during sports, first aid given" },
];

// ---- Documents ----
export interface PortalDocument { id: string; name: string; category: "Aadhaar" | "PAN" | "College ID" | "Hostel Documents" | "Medical Certificates"; uploadedOn: string; size: string }
export const DOCUMENTS: PortalDocument[] = [
  { id: "DOC-101", name: "Aadhaar Card.pdf", category: "Aadhaar", uploadedOn: "10 Jul 2024", size: "412 KB" },
  { id: "DOC-102", name: "College ID Card.pdf", category: "College ID", uploadedOn: "12 Jul 2024", size: "220 KB" },
  { id: "DOC-103", name: "Hostel Agreement — Signed.pdf", category: "Hostel Documents", uploadedOn: "15 Jul 2024", size: "780 KB" },
];

// ---- Notifications ----
export interface PortalNotification { id: string; title: string; body: string; time: string; read: boolean; category: "Fee" | "Attendance" | "Complaint" | "Notice" | "Visitor" | "Health" | "Leave" }
export const NOTIFICATIONS: PortalNotification[] = [
  { id: "NT-01", title: "Fee reminder", body: "₹45,000 hostel fee due on 05 Aug 2026", time: "2 hours ago", read: false, category: "Fee" },
  { id: "NT-02", title: "Gate pass pending", body: "Your gate pass for 31 Jul is awaiting warden approval", time: "5 hours ago", read: false, category: "Notice" },
  { id: "NT-03", title: "Complaint update", body: "AC repair complaint is now In Progress", time: "1 day ago", read: true, category: "Complaint" },
  { id: "NT-04", title: "Leave approved", body: "Your outing request for 18 Jul was approved", time: "3 days ago", read: true, category: "Leave" },
];

// ---- Communication ----
export const FAQS = [
  { q: "How do I apply for a gate pass?", a: "Go to Gate Pass & Visitors → Apply Gate Pass, fill in the purpose and time, and submit for warden approval." },
  { q: "How can I pay my hostel fees online?", a: "Go to Finance → Online Payments, select the invoice and pay via UPI, card, or net banking." },
  { q: "Who do I contact for a medical emergency?", a: "Use the SOS button on your dashboard or call the Medical Officer listed under Emergency Contacts." },
];
export interface SupportTicket { id: string; subject: string; status: "Open" | "Resolved"; createdOn: string }
export const SUPPORT_TICKETS: SupportTicket[] = [
  { id: "TCK-31", subject: "Unable to view fee receipt", status: "Resolved", createdOn: "18 Jul 2026" },
];

// ---- Feedback ----
export interface FeedbackEntry { id: string; category: "Hostel" | "Mess" | "Room" | "Laundry" | "Staff"; rating: number; comment: string; date: string }
export const FEEDBACK_HISTORY: FeedbackEntry[] = [
  { id: "FB-01", category: "Mess", rating: 4, comment: "Food quality has improved a lot this month.", date: "20 Jul 2026" },
  { id: "FB-02", category: "Room", rating: 5, comment: "Room cleaning is prompt and thorough.", date: "10 Jul 2026" },
];

// ---- Cleaning schedule ----
export const CLEANING_SCHEDULE = [
  { area: "Room B-204", day: "Every Tuesday & Friday", time: "10:00 AM – 11:00 AM" },
  { area: "Common Washroom (Floor 2)", day: "Daily", time: "7:00 AM & 6:00 PM" },
];
export const CLEANING_HISTORY = [
  { date: "26 Jul 2026", area: "Room B-204", status: "Completed" },
  { date: "23 Jul 2026", area: "Room B-204", status: "Completed" },
];

// ---- Room transfer ----
export interface RoomTransferRequest { id: string; requestedRoom: string; reason: string; status: "Pending" | "Approved" | "Rejected"; appliedOn: string }
export const ROOM_TRANSFER_HISTORY: RoomTransferRequest[] = [
  { id: "RT-14", requestedRoom: "C-101 (Single Sharing)", reason: "Prefer quieter block for exams", status: "Pending", appliedOn: "27 Jul 2026" },
];
