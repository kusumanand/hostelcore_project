// ============================================================
// Warden Portal — mock data (frontend only)
// ============================================================

export const WARDEN = {
  name: "Suresh Nair",
  designation: "Warden — Block B",
  email: "suresh.nair@hostelcore.edu",
  phone: "+91 98200 11223",
  shift: "8:00 AM – 8:00 PM",
  photoInitials: "SN",
};

export const HOSTEL_OVERVIEW = {
  totalStudents: 180, occupiedRooms: 86, vacantRooms: 4, newAdmissions: 3, expectedCheckins: 2, expectedCheckouts: 1,
  studentsOnLeave: 8, studentsOutside: 6, activeGatePasses: 4, todaysVisitors: 9, pendingComplaints: 5, pendingRoomTransfers: 2,
  medicalEmergencies: 1, sosAlerts: 1, maintenanceRequests: 3,
};

// ---- Student management ----
export interface StudentRecord { id: string; name: string; room: string; course: string; status: "Active" | "On Leave" | "Outside"; parent: string; parentPhone: string }
export const STUDENTS: StudentRecord[] = [
  { id: "RST-1001", name: "Aarav Mehta", room: "B-204", course: "B.Tech CSE, 3rd Year", status: "Active", parent: "Rakesh Mehta", parentPhone: "+91 98765 43210" },
  { id: "RST-1002", name: "Kabir Sen", room: "B-204", course: "B.Tech ECE, 3rd Year", status: "Active", parent: "Anita Sen", parentPhone: "+91 98111 22334" },
  { id: "RST-1015", name: "Priya Sharma", room: "C-112", course: "B.Sc Physics, 2nd Year", status: "On Leave", parent: "Suman Sharma", parentPhone: "+91 98111 55667" },
  { id: "RST-1020", name: "Rohan Gupta", room: "A-108", course: "B.Tech ME, 1st Year", status: "Outside", parent: "Deepak Gupta", parentPhone: "+91 98111 88990" },
];
export const NEW_ADMISSIONS = [{ id: "ADM-1", name: "Meera Iyer", room: "Pending Allocation", appliedOn: "27 Jul 2026" }];

// ---- Rooms ----
export const ROOM_OVERVIEW = { occupied: 86, vacant: 4, total: 90 };
export interface RoomTransferRequest { id: string; student: string; currentRoom: string; requestedRoom: string; reason: string; status: "Pending" | "Approved" | "Rejected" }
export const ROOM_TRANSFERS: RoomTransferRequest[] = [
  { id: "RT-1", student: "Priya Sharma", currentRoom: "C-112", requestedRoom: "C-101 (Single Sharing)", reason: "Prefer quieter block for exams", status: "Pending" },
  { id: "RT-2", student: "Rohan Gupta", currentRoom: "A-108", requestedRoom: "A-110", reason: "Roommate conflict", status: "Pending" },
];
export const ROOM_INSPECTIONS = [{ id: "INS-1", room: "B-204", date: "26 Jul 2026", status: "Passed" }];

// ---- Attendance & movement ----
export const ATTENDANCE_SUMMARY = { present: 166, onLeave: 8, outside: 6, total: 180 };
export const NIGHT_ATTENDANCE = [
  { student: "Aarav Mehta", room: "B-204", status: "Present" },
  { student: "Rohan Gupta", room: "A-108", status: "Outside (Gate Pass)" },
];
export const LATE_ENTRIES = [{ student: "Kabir Sen", time: "11:20 PM", date: "28 Jul 2026", curfew: "10:30 PM" }];

// ---- Leave & gate pass ----
export interface LeaveRequest { id: string; student: string; type: string; from: string; to: string; status: "Pending" | "Approved" | "Rejected"; reason: string }
export const LEAVE_REQUESTS: LeaveRequest[] = [
  { id: "LV-1", student: "Aarav Mehta", type: "Home Visit", from: "02 Aug 2026", to: "05 Aug 2026", status: "Pending", reason: "Family function" },
  { id: "LV-2", student: "Priya Sharma", type: "Medical", from: "05 Jul 2026", to: "07 Jul 2026", status: "Approved", reason: "Fever" },
];
export interface GatePassApproval { id: string; student: string; purpose: string; date: string; status: "Pending" | "Approved" | "Denied" }
export const GATE_PASS_REQUESTS: GatePassApproval[] = [
  { id: "GP-1", student: "Priya Sharma", purpose: "Doctor visit", date: "31 Jul 2026", status: "Pending" },
];

// ---- Visitor management ----
export const VISITOR_APPROVALS = [{ id: "V-1", visitor: "Anita Sen", visiting: "Kabir Sen", relation: "Mother", date: "29 Jul 2026", status: "Pending" }];
export const VISITOR_HISTORY = [{ id: "V-2", visitor: "Rakesh Mehta", visiting: "Aarav Mehta", relation: "Father", date: "20 Jul 2026", status: "Completed" }];

// ---- Complaints & welfare ----
export interface Complaint { id: string; title: string; category: string; student: string; status: "Open" | "In Progress" | "Resolved"; date: string }
export const COMPLAINTS: Complaint[] = [
  { id: "CMP-1", title: "AC not cooling in B-204", category: "Maintenance", student: "Aarav Mehta", status: "In Progress", date: "24 Jul 2026" },
  { id: "CMP-2", title: "Noise complaint, Block A", category: "Discipline", student: "Rohan Gupta", status: "Open", date: "28 Jul 2026" },
];
export const WELFARE_CASES = [{ id: "WF-1", student: "Priya Sharma", concern: "Homesickness, requested counseling", status: "In Progress" }];

// ---- Health & emergency ----
export const MEDICAL_ALERTS = [{ id: "MA-1", student: "Rohan Gupta", room: "A-108", issue: "Allergic reaction", status: "Active" }];
export const EMERGENCY_CONTACTS = [
  { label: "Medical Officer", name: "Dr. Neha Kapoor", phone: "+91 98200 55044" },
  { label: "Security Desk", name: "Main Gate", phone: "+91 98200 99000" },
  { label: "Ambulance", name: "Emergency Services", phone: "108" },
];

// ---- Maintenance & housekeeping ----
export const MAINTENANCE_REQUESTS = [
  { id: "MR-1", room: "B-204", issue: "AC not cooling", status: "In Progress" },
  { id: "MR-2", room: "Common Washroom, Floor 2", issue: "Leaking tap", status: "Pending" },
];
export const CLEANING_STATUS = [{ area: "Block B, Floor 2", lastCleaned: "Today, 8:00 AM", status: "Completed" }];

// ---- Notices ----
export const HOSTEL_NOTICES = [
  { id: "NTC-1", title: "Fire drill scheduled tomorrow", date: "29 Jul 2026" },
  { id: "NTC-2", title: "Mid-semester exam schedule released", date: "20 Jul 2026" },
];

// ---- Reports ----
export const OCCUPANCY_TREND = [
  { month: "Mar", occupancy: 92 }, { month: "Apr", occupancy: 94 }, { month: "May", occupancy: 90 }, { month: "Jun", occupancy: 95 }, { month: "Jul", occupancy: 96 },
];

// ---- Notifications ----
export interface WardenPortalNotification { id: string; title: string; body: string; time: string; read: boolean; category: "Student" | "Leave" | "GatePass" | "Complaint" | "Emergency" | "Maintenance" | "Visitor" }
export const WARDEN_NOTIFICATIONS: WardenPortalNotification[] = [
  { id: "N1", title: "SOS Alert", body: "Rohan Gupta (A-108) triggered SOS", time: "1 hour ago", read: false, category: "Emergency" },
  { id: "N2", title: "Leave request pending", body: "Aarav Mehta requested home visit leave", time: "3 hours ago", read: false, category: "Leave" },
  { id: "N3", title: "New complaint", body: "Noise complaint raised in Block A", time: "Yesterday", read: true, category: "Complaint" },
];
