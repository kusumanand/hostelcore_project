// ============================================================
// Security Guard Portal — mock data (frontend only)
// ============================================================

export const SECURITY_GUARD = {
  name: "Vikram Singh",
  designation: "Security Guard",
  email: "vikram.singh@hostelcore.edu",
  phone: "+91 98100 22771",
  shift: "8:00 PM – 4:00 AM",
  photoInitials: "VS",
};

export const SECURITY_OVERVIEW = {
  studentsOutside: 12, sosAlerts: 1,
};

// ---- Visitors ----
export type VisitorStatus = "Checked In" | "Checked Out" | "Pending Approval" | "Denied";
export interface VisitorEntry { id: string; name: string; visiting: string; relation: string; time: string; status: VisitorStatus }
export const VISITORS: VisitorEntry[] = [
  { id: "V-1", name: "Rakesh Mehta", visiting: "Aarav Mehta", relation: "Father", time: "5:00 PM", status: "Checked In" },
  { id: "V-2", name: "Anita Sen", visiting: "Kabir Sen", relation: "Mother", time: "6:00 PM", status: "Checked In" },
  { id: "V-3", name: "Suresh Iyer", visiting: "Meera Iyer", relation: "Uncle", time: "4:30 PM", status: "Checked Out" },
  { id: "V-4", name: "Farhan Qureshi", visiting: "Imran Qureshi", relation: "Brother", time: "7:00 PM", status: "Pending Approval" },
];
export const VISITOR_BLACKLIST = [
  { id: "BL-1", name: "Unknown Vendor", reason: "Repeated unsolicited entry", addedOn: "10 Jun 2026" },
  { id: "BL-2", name: "Manish Gupta", reason: "Caught loitering near girls' block", addedOn: "22 May 2026" },
];

// ---- Gate Passes ----
export interface GatePassRecord { id: string; student: string; room: string; purpose: string; outTime: string; expectedIn: string; status: "Active" | "Expired" | "Used" }
export const GATE_PASSES: GatePassRecord[] = [
  { id: "GP-7701", student: "Aarav Mehta", room: "A-101", purpose: "Market run", outTime: "4:30 PM", expectedIn: "6:30 PM", status: "Active" },
  { id: "GP-7702", student: "Priya Sharma", room: "B-204", purpose: "Dentist appointment", outTime: "3:00 PM", expectedIn: "5:00 PM", status: "Active" },
  { id: "GP-7703", student: "Kabir Sen", room: "C-118", purpose: "Home visit", outTime: "9:00 AM", expectedIn: "7:00 PM", status: "Active" },
  { id: "GP-7704", student: "Meera Iyer", room: "B-105", purpose: "Library return", outTime: "10:00 AM", expectedIn: "12:00 PM", status: "Used" },
  { id: "GP-7705", student: "Arjun Nair", room: "A-115", purpose: "Weekend leave", outTime: "Sat 8:00 AM", expectedIn: "Sun 8:00 PM", status: "Expired" },
];

// ---- Incidents ----
export type IncidentStatus = "Reported" | "Under Investigation" | "Resolved";
export interface SecurityIncident { id: string; title: string; category: string; reportedOn: string; status: IncidentStatus; location?: string; reportedBy?: string }
export const INCIDENTS: SecurityIncident[] = [
  { id: "INC-1", title: "Unauthorized person near Block C", category: "Unauthorized Entry", reportedOn: "29 Jul 2026", status: "Under Investigation", location: "Block C – Ground Floor", reportedBy: "Vikram Singh" },
  { id: "INC-2", title: "Bicycle stolen from parking area", category: "Theft", reportedOn: "27 Jul 2026", status: "Reported", location: "Main Parking" },
  { id: "INC-3", title: "Broken window in common room", category: "Property Damage", reportedOn: "25 Jul 2026", status: "Resolved", location: "Common Room 2", reportedBy: "Night Guard" },
];

// ---- Emergencies ----
export interface EmergencyAlert { id: string; student: string; room: string; type: string; time: string; status: string }
export const ACTIVE_EMERGENCIES: EmergencyAlert[] = [
  { id: "EM-1", student: "Rohan Verma", room: "A-307", type: "SOS Alert", time: "Today, 11:45 AM", status: "Active" },
];
export const EMERGENCY_TIMELINE = [
  { label: "SOS received from room A-307", time: "11:45 AM" },
  { label: "Guard dispatched to location", time: "11:47 AM" },
  { label: "Student stabilized, awaiting medical officer", time: "11:52 AM" },
];
export const EMERGENCY_CONTACTS = [
  { label: "Warden", phone: "+91 98200 11223" },
  { label: "Medical Officer", phone: "+91 98200 33445" },
  { label: "Security Control Room", phone: "+91 98200 55667" },
  { label: "Fire & Safety", phone: "+91 98200 77889" },
];

// ---- Movement / occupancy ----
export interface MovementLog { id: string; student: string; room: string; type: "Check-In" | "Check-Out"; time: string }
export const MOVEMENT_LOGS: MovementLog[] = [
  { id: "M-1", student: "Aarav Mehta", room: "A-101", type: "Check-Out", time: "4:30 PM" },
  { id: "M-2", student: "Priya Sharma", room: "B-204", type: "Check-Out", time: "3:00 PM" },
  { id: "M-3", student: "Kabir Sen", room: "C-118", type: "Check-Out", time: "9:00 AM" },
  { id: "M-4", student: "Ananya Rao", room: "B-112", type: "Check-In", time: "8:45 AM" },
  { id: "M-5", student: "Dev Patel", room: "A-210", type: "Check-In", time: "8:20 AM" },
];
export const LIVE_OCCUPANCY = {
  totalResidents: 420, insideHostel: 408, outside: 12,
};

// ---- Patrol ----
export interface PatrolEntry { time: string; checkpoint: string; guard: string }
export const PATROL_SCHEDULE: PatrolEntry[] = [
  { time: "8:15 PM", checkpoint: "Main Gate – Entry", guard: "Vikram Singh" },
  { time: "10:00 PM", checkpoint: "Block A – All Floors", guard: "Vikram Singh" },
  { time: "11:30 PM", checkpoint: "Block B – All Floors", guard: "Vikram Singh" },
  { time: "1:00 AM", checkpoint: "Back Gate & Parking", guard: "Vikram Singh" },
  { time: "2:30 AM", checkpoint: "Block C – All Floors", guard: "Vikram Singh" },
];
export const PATROL_HISTORY = [
  { checkpoint: "Main Gate – Entry", date: "3 Aug 2026", status: "Completed" },
  { checkpoint: "Block A – All Floors", date: "3 Aug 2026", status: "Completed" },
  { checkpoint: "Block B – All Floors", date: "3 Aug 2026", status: "Completed" },
  { checkpoint: "Back Gate & Parking", date: "3 Aug 2026", status: "Completed" },
];
export const SHIFT_TASKS = [
  { id: "T-1", task: "Verify all gate passes before 8 PM curfew", done: true },
  { id: "T-2", task: "Ensure visitors have valid ID proofs", done: false },
  { id: "T-3", task: "Log all student check-ins / check-outs after 10 PM", done: false },
  { id: "T-4", task: "Patrol entire campus every 90 minutes", done: false },
];

// ---- Lost & Found ----
export interface LostFoundItem { id: string; item: string; type: "Lost" | "Found"; reportedBy: string; date: string; status: "Open" | "Claimed" }
export const LOST_FOUND: LostFoundItem[] = [
  { id: "LF-1", item: "Black Titan watch", type: "Found", reportedBy: "Vikram Singh", date: "31 Jul 2026", status: "Open" },
  { id: "LF-2", item: "Blue water bottle", type: "Found", reportedBy: "Ramesh (Guard)", date: "28 Jul 2026", status: "Claimed" },
  { id: "LF-3", item: "Calculators (Casio fx-991)", type: "Lost", reportedBy: "Student – Ananya Rao", date: "25 Jul 2026", status: "Open" },
];

// ---- Reports ----
export const DAILY_REPORTS = [
  { date: "Mon", visitors: 18, gatePasses: 14 },
  { date: "Tue", visitors: 14, gatePasses: 11 },
  { date: "Wed", visitors: 21, gatePasses: 16 },
  { date: "Thu", visitors: 12, gatePasses: 9 },
  { date: "Fri", visitors: 24, gatePasses: 19 },
  { date: "Sat", visitors: 8, gatePasses: 6 },
  { date: "Sun", visitors: 5, gatePasses: 4 },
];

// ---- Notifications ----
export interface SGPortalNotification { id: string; title: string; body: string; time: string; read: boolean; category: "Emergency" | "Visitor" | "Announcement" | "Incident" }
export const SG_NOTIFICATIONS: SGPortalNotification[] = [
  { id: "N1", title: "SOS Alert – Room A-307", body: "Rohan Verma triggered an SOS. Guard dispatched.", time: "11:45 AM", read: false, category: "Emergency" },
  { id: "N2", title: "Visitor arrival – Rakesh Mehta", body: "Visiting Aarav Mehta (Room A-101). Verify ID proof.", time: "4:55 PM", read: false, category: "Visitor" },
  { id: "N3", title: "Fire drill tomorrow at 11 AM", body: "All guards to be on standby for the scheduled fire drill.", time: "Yesterday", read: true, category: "Announcement" },
  { id: "N4", title: "Incident resolved", body: "Broken window in common room 2 has been marked resolved.", time: "2 days ago", read: true, category: "Incident" },
];

// ---- FAQs ----
export const SECURITY_FAQS = [
  { q: "What do I do if a visitor does not have an ID proof?", a: "Deny entry immediately and log the incident. Contact the duty warden via the emergency line." },
  { q: "How do I log a student check-out after curfew?", a: "Use the Student Movement page and select Check-Out. The system automatically flags post-curfew exits for warden review." },
  { q: "How are gate pass verifications handled?", a: "Scan the student's QR code or enter the Gate Pass ID in the Verify Gate Pass page. The pass status is shown instantly." },
  { q: "Who do I contact for medical emergencies?", a: "Trigger a Medical Emergency alert from the Emergency page — the on-call Medical Officer and Warden are notified immediately." },
];