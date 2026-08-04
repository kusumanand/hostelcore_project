// ============================================================
// Security Guard Portal — mock data (frontend only)
// ============================================================

export const SECURITY_GUARD = {
  name: "Vikram Singh",
  designation: "Security Guard — Main Gate",
  email: "vikram.singh@hostelcore.edu",
  phone: "+91 98200 99000",
  shift: "6:00 AM – 2:00 PM",
  photoInitials: "VS",
};

export const SECURITY_OVERVIEW = {
  activeGatePasses: 4,
  todaysVisitors: 9,
  studentsOutside: 6,
  sosAlerts: 1,
};

// ---- Gate passes ----
export interface GatePassRecord { id: string; student: string; room: string; purpose: string; outTime: string; expectedIn: string; status: "Active" | "Expired" | "Used" }
export const GATE_PASSES: GatePassRecord[] = [
  { id: "GP-7701", student: "Aarav Mehta", room: "B-204", purpose: "Grocery shopping", outTime: "5:00 PM", expectedIn: "7:00 PM", status: "Active" },
  { id: "GP-7699", student: "Priya Sharma", room: "C-112", purpose: "Doctor visit", outTime: "10:00 AM", expectedIn: "1:00 PM", status: "Used" },
  { id: "GP-7690", student: "Kabir Sen", room: "B-204", purpose: "Family visit", outTime: "Yesterday 4:00 PM", expectedIn: "Yesterday 8:00 PM", status: "Expired" },
];

// ---- Visitors ----
export type VisitorStatus = "Checked In" | "Checked Out" | "Pending Approval" | "Denied";
export interface VisitorRecord { id: string; name: string; visiting: string; relation: string; time: string; status: VisitorStatus }
export const VISITORS: VisitorRecord[] = [
  { id: "V-4401", name: "Rakesh Mehta", visiting: "Aarav Mehta", relation: "Father", time: "5:00 PM", status: "Checked In" },
  { id: "V-4390", name: "Rohan Mehta", visiting: "Aarav Mehta", relation: "Cousin", time: "3:00 PM", status: "Checked Out" },
  { id: "V-4402", name: "Anita Sen", visiting: "Kabir Sen", relation: "Mother", time: "6:00 PM", status: "Pending Approval" },
];
export const VISITOR_BLACKLIST = [
  { id: "BL-01", name: "Unknown Vendor", reason: "Repeated unsolicited entry attempts", addedOn: "10 Jun 2026" },
];

// ---- Student movement ----
export interface MovementLog { id: string; student: string; room: string; type: "Check-In" | "Check-Out"; time: string }
export const MOVEMENT_LOGS: MovementLog[] = [
  { id: "M-01", student: "Priya Sharma", room: "C-112", type: "Check-Out", time: "10:05 AM" },
  { id: "M-02", student: "Kabir Sen", room: "B-204", type: "Check-In", time: "9:40 AM" },
  { id: "M-03", student: "Rohan Gupta", room: "A-108", type: "Check-Out", time: "8:50 AM" },
];
export const LIVE_OCCUPANCY = { totalResidents: 180, insideHostel: 174, outside: 6 };

// ---- Security incidents ----
export type IncidentStatus = "Reported" | "Under Investigation" | "Resolved";
export interface Incident { id: string; title: string; category: "Theft" | "Altercation" | "Property Damage" | "Unauthorized Entry" | "Other"; reportedOn: string; status: IncidentStatus }
export const INCIDENTS: Incident[] = [
  { id: "INC-31", title: "Unauthorized entry attempt at back gate", category: "Unauthorized Entry", reportedOn: "27 Jul 2026", status: "Resolved" },
  { id: "INC-32", title: "Minor altercation near mess hall", category: "Altercation", reportedOn: "29 Jul 2026", status: "Under Investigation" },
];

// ---- Patrol management ----
export const PATROL_SCHEDULE = [
  { time: "06:00 AM", checkpoint: "Main Gate", guard: "Vikram Singh" },
  { time: "08:00 AM", checkpoint: "Block A – Ground Floor", guard: "Vikram Singh" },
  { time: "10:00 AM", checkpoint: "Block B – All Floors", guard: "Vikram Singh" },
  { time: "12:00 PM", checkpoint: "Mess & Common Areas", guard: "Vikram Singh" },
];
export const PATROL_HISTORY = [
  { date: "29 Jul 2026", checkpoint: "Main Gate", status: "Completed" },
  { date: "29 Jul 2026", checkpoint: "Block A – Ground Floor", status: "Completed" },
];
export const SHIFT_TASKS = [
  { id: "T-1", task: "Verify all gate passes before 8 PM curfew", done: true },
  { id: "T-2", task: "Log visitor exits by 9 PM", done: false },
  { id: "T-3", task: "Submit daily security report", done: false },
];

// ---- Emergency ----
export const EMERGENCY_CONTACTS = [
  { label: "Warden", name: "Mr. Suresh Nair", phone: "+91 98200 11223" },
  { label: "Medical Officer", name: "Dr. Neha Kapoor", phone: "+91 98200 55044" },
  { label: "Fire Station", name: "Local Fire Dept.", phone: "101" },
  { label: "Police", name: "Local Police Station", phone: "100" },
];
export const ACTIVE_EMERGENCIES = [
  { id: "E-1", type: "SOS", student: "Rohan Gupta", room: "A-108", time: "Today, 8:15 AM", status: "Active" as const },
];
export const EMERGENCY_TIMELINE = [
  { label: "SOS received from A-108", time: "Today, 8:15 AM" },
  { label: "Security dispatched to location", time: "Today, 8:16 AM" },
  { label: "Medical officer notified", time: "Today, 8:17 AM" },
];

// ---- Lost & found ----
export interface LostFoundItem { id: string; item: string; type: "Lost" | "Found"; reportedBy: string; date: string; status: "Open" | "Claimed" }
export const LOST_FOUND: LostFoundItem[] = [
  { id: "LF-21", item: "Black wallet", type: "Found", reportedBy: "Security Desk", date: "28 Jul 2026", status: "Open" },
  { id: "LF-20", item: "Blue water bottle", type: "Lost", reportedBy: "Priya Sharma", date: "26 Jul 2026", status: "Claimed" },
];

// ---- Reports ----
export const DAILY_REPORTS = [
  { date: "29 Jul 2026", visitors: 12, gatePasses: 8, incidents: 1 },
  { date: "28 Jul 2026", visitors: 9, gatePasses: 6, incidents: 0 },
  { date: "27 Jul 2026", visitors: 14, gatePasses: 10, incidents: 1 },
];

// ---- Notifications ----
export interface SGPortalNotification { id: string; title: string; body: string; time: string; read: boolean; category: "Emergency" | "Visitor" | "Announcement" | "Incident" }
export const SG_NOTIFICATIONS: SGPortalNotification[] = [
  { id: "N1", title: "SOS Alert", body: "Rohan Gupta (A-108) triggered SOS", time: "1 hour ago", read: false, category: "Emergency" },
  { id: "N2", title: "New visitor request", body: "Anita Sen requesting to visit Kabir Sen", time: "2 hours ago", read: false, category: "Visitor" },
  { id: "N3", title: "Security announcement", body: "Fire drill scheduled tomorrow at 11 AM", time: "Yesterday", read: true, category: "Announcement" },
];

// ---- FAQs / communication ----
export const SECURITY_FAQS = [
  { q: "How do I verify a gate pass?", a: "Go to Gate Pass Management → Verify Gate Pass and enter or scan the pass ID." },
  { q: "What do I do during a fire alert?", a: "Trigger the Fire Alert in Emergency Management, evacuate the affected block, and notify the fire station immediately." },
];

// ============================================================
// Shared helpers
// ============================================================
export function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const AVATAR_GRADIENTS = [
  "from-indigo-500 to-purple-600",
  "from-emerald-500 to-teal-600",
  "from-rose-500 to-pink-600",
  "from-amber-500 to-orange-600",
  "from-blue-500 to-cyan-600",
  "from-fuchsia-500 to-purple-600",
];

export function initialsColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) % 997;
  }
  return AVATAR_GRADIENTS[hash % AVATAR_GRADIENTS.length];
}

// ============================================================
// Secure Residents
// ============================================================
export interface SecResident {
  id: string;
  name: string;
  room: string;
  block: string;
  course: string;
  phone: string;
  qrCode: string;
  faceEnrolled: boolean;
  faceConfidence: number;
  inCampus: boolean;
  lat: number;
  lng: number;
  accuracy: number;
  battery: number;
  lastUpdated: string;
}

export const SEC_RESIDENTS: SecResident[] = [
  { id: "RES-001", name: "Aarav Sharma", room: "A-101", block: "Block A", course: "B.Tech CSE", phone: "+91 98200 10001", qrCode: "QR-RES-001", faceEnrolled: true, faceConfidence: 96, inCampus: true, lat: 22.5726, lng: 88.3639, accuracy: 8, battery: 87, lastUpdated: "2 min ago" },
  { id: "RES-002", name: "Vivaan Singh", room: "A-102", block: "Block A", course: "B.Tech ME", phone: "+91 98200 10002", qrCode: "QR-RES-002", faceEnrolled: true, faceConfidence: 95, inCampus: true, lat: 22.5727, lng: 88.3641, accuracy: 6, battery: 74, lastUpdated: "2 min ago" },
  { id: "RES-003", name: "Ananya Gupta", room: "F-601", block: "Block F", course: "BBA", phone: "+91 98200 10003", qrCode: "QR-RES-003", faceEnrolled: true, faceConfidence: 98, inCampus: true, lat: 22.5731, lng: 88.3632, accuracy: 4, battery: 91, lastUpdated: "1 min ago" },
  { id: "RES-004", name: "Arjun Reddy", room: "C-301", block: "Block C", course: "M.Tech AI", phone: "+91 98200 10004", qrCode: "QR-RES-004", faceEnrolled: true, faceConfidence: 92, inCampus: false, lat: 22.5751, lng: 88.3611, accuracy: 22, battery: 56, lastUpdated: "5 min ago" },
  { id: "RES-005", name: "Reyansh Joshi", room: "D-401", block: "Block D", course: "B.Sc Physics", phone: "+91 98200 10005", qrCode: "QR-RES-005", faceEnrolled: false, faceConfidence: 0, inCampus: false, lat: 22.5772, lng: 88.3598, accuracy: 35, battery: 18, lastUpdated: "12 min ago" },
  { id: "RES-006", name: "Krishna Nair", room: "E-501", block: "Block E", course: "B.Com", phone: "+91 98200 10006", qrCode: "QR-RES-006", faceEnrolled: true, faceConfidence: 94, inCampus: true, lat: 22.5729, lng: 88.3644, accuracy: 7, battery: 82, lastUpdated: "1 min ago" },
  { id: "RES-007", name: "Ishaan Mehta", room: "E-502", block: "Block E", course: "B.Arch", phone: "+91 98200 10007", qrCode: "QR-RES-007", faceEnrolled: true, faceConfidence: 89, inCampus: true, lat: 22.5733, lng: 88.3640, accuracy: 5, battery: 68, lastUpdated: "3 min ago" },
  { id: "RES-008", name: "Sneha Patel", room: "F-602", block: "Block F", course: "B.Sc Biotechnology", phone: "+91 98200 10008", qrCode: "QR-RES-008", faceEnrolled: false, faceConfidence: 0, inCampus: true, lat: 22.5725, lng: 88.3637, accuracy: 9, battery: 79, lastUpdated: "2 min ago" },
  { id: "RES-009", name: "Sai Kumar", room: "C-302", block: "Block C", course: "M.Sc Chemistry", phone: "+91 98200 10009", qrCode: "QR-RES-009", faceEnrolled: true, faceConfidence: 91, inCampus: true, lat: 22.5730, lng: 88.3635, accuracy: 6, battery: 88, lastUpdated: "1 min ago" },
  { id: "RES-010", name: "Aarav Mehta", room: "B-204", block: "Block B", course: "B.Tech ECE", phone: "+91 98200 10010", qrCode: "QR-RES-010", faceEnrolled: true, faceConfidence: 97, inCampus: true, lat: 22.5728, lng: 88.3642, accuracy: 5, battery: 93, lastUpdated: "Just now" },
  { id: "RES-011", name: "Diya Kapoor", room: "B-205", block: "Block B", course: "B.Des", phone: "+91 98200 10011", qrCode: "QR-RES-011", faceEnrolled: false, faceConfidence: 0, inCampus: true, lat: 22.5732, lng: 88.3643, accuracy: 8, battery: 71, lastUpdated: "4 min ago" },
  { id: "RES-012", name: "Rohan Gupta", room: "A-108", block: "Block A", course: "B.Tech Civil", phone: "+91 98200 10012", qrCode: "QR-RES-012", faceEnrolled: true, faceConfidence: 90, inCampus: true, lat: 22.5734, lng: 88.3638, accuracy: 7, battery: 84, lastUpdated: "2 min ago" },
];

// ============================================================
// Campus center
// ============================================================
export const CAMPUS_CENTER = { lat: 22.5726, lng: 88.3639 };

// ============================================================
// Attendance Scan Log
// ============================================================
export interface AttendanceScanLog {
  id: string;
  residentId: string;
  residentName: string;
  room: string;
  method: string;
  timestamp: string;
  status: "verified" | "invalid" | "duplicate";
  device: string;
  location: string;
}

export const ATTENDANCE_SCAN_LOG: AttendanceScanLog[] = [
  { id: "SCN-1001", residentId: "RES-001", residentName: "Aarav Sharma", room: "A-101", method: "QR", timestamp: "7:42 AM", status: "verified", device: "QR Scanner #1", location: "Main Gate" },
  { id: "SCN-1002", residentId: "RES-003", residentName: "Ananya Gupta", room: "F-601", method: "QR", timestamp: "7:48 AM", status: "verified", device: "QR Scanner #2", location: "Main Gate" },
  { id: "SCN-1003", residentId: "RES-006", residentName: "Krishna Nair", room: "E-501", method: "QR", timestamp: "8:09 AM", status: "verified", device: "QR Scanner #1", location: "Main Gate" },
  { id: "SCN-1004", residentId: "RES-010", residentName: "Aarav Mehta", room: "B-204", method: "QR", timestamp: "8:26 AM", status: "verified", device: "QR Scanner #1", location: "Main Gate" },
  { id: "SCN-1005", residentId: "RES-999", residentName: "Unknown", room: "-", method: "QR", timestamp: "8:45 AM", status: "invalid", device: "QR Scanner #2", location: "Main Gate" },
  { id: "SCN-1006", residentId: "RES-004", residentName: "Arjun Reddy", room: "C-301", method: "Face", timestamp: "9:05 AM", status: "verified", device: "Face Scanner #1", location: "Main Gate" },
  { id: "SCN-1007", residentId: "RES-001", residentName: "Aarav Sharma", room: "A-101", method: "QR", timestamp: "9:12 AM", status: "duplicate", device: "QR Scanner #1", location: "Main Gate" },
  { id: "SCN-1008", residentId: "RES-009", residentName: "Sai Kumar", room: "C-302", method: "QR", timestamp: "9:22 AM", status: "verified", device: "QR Scanner #2", location: "Main Gate" },
  { id: "SCN-1009", residentId: "RES-002", residentName: "Vivaan Singh", room: "A-102", method: "Biometric", timestamp: "9:40 AM", status: "verified", device: "Biometric Terminal", location: "Main Gate" },
  { id: "SCN-1010", residentId: "RES-012", residentName: "Rohan Gupta", room: "A-108", method: "QR", timestamp: "10:12 AM", status: "verified", device: "QR Scanner #1", location: "Main Gate" },
];

// ============================================================
// Roll Call Residents
// ============================================================
export interface RollCallResident {
  id: string;
  name: string;
  room: string;
  block: string;
  status: "Present" | "Missing" | "Pending";
  responseTime?: string;
  note?: string;
  method?: string;
}

export const ROLL_CALL_RESIDENTS: RollCallResident[] = [
  { id: "RES-001", name: "Aarav Sharma", room: "A-101", block: "Block A", status: "Present", responseTime: "3s", method: "QR Scan" },
  { id: "RES-002", name: "Vivaan Singh", room: "A-102", block: "Block A", status: "Present", responseTime: "6s", method: "QR Scan" },
  { id: "RES-003", name: "Ananya Gupta", room: "F-601", block: "Block F", status: "Present", responseTime: "9s", method: "Face Scan" },
  { id: "RES-004", name: "Arjun Reddy", room: "C-301", block: "Block C", status: "Present", responseTime: "12s", method: "Biometric" },
  { id: "RES-005", name: "Reyansh Joshi", room: "D-401", block: "Block D", status: "Present", responseTime: "15s", method: "Biometric" },
  { id: "RES-006", name: "Krishna Nair", room: "E-501", block: "Block E", status: "Present", responseTime: "18s", method: "QR Scan" },
  { id: "RES-007", name: "Ishaan Mehta", room: "E-502", block: "Block E", status: "Missing", note: "Outside campus" },
  { id: "RES-008", name: "Sneha Patel", room: "F-602", block: "Block F", status: "Pending" },
  { id: "RES-009", name: "Sai Kumar", room: "C-302", block: "Block C", status: "Pending" },
  { id: "RES-010", name: "Aarav Mehta", room: "B-204", block: "Block B", status: "Present", responseTime: "4s", method: "Face Scan" },
  { id: "RES-011", name: "Diya Kapoor", room: "B-205", block: "Block B", status: "Pending" },
  { id: "RES-012", name: "Rohan Gupta", room: "A-108", block: "Block A", status: "Present", responseTime: "7s", method: "QR Scan" },
];

// ============================================================
// Biometric
// ============================================================
export interface BiometricDevice {
  id: string;
  name: string;
  location: string;
  model: string;
  protocol: "Fingerprint" | "Face" | "Palm" | "Multi";
  status: "Online" | "Offline" | "Calibrating";
  lastSync: string;
  enrollments: number;
  battery: number;
  ip: string;
}

export const BIOMETRIC_DEVICES: BiometricDevice[] = [
  { id: "DEV-001", name: "Main Gate Scanner", location: "Main Gate", model: "ZKTeco F18", protocol: "Fingerprint", status: "Online", lastSync: "2 min ago", enrollments: 142, battery: 86, ip: "192.168.1.101" },
  { id: "DEV-002", name: "Hostel B Terminal", location: "Block B Entrance", model: "ZKTeco K40", protocol: "Multi", status: "Online", lastSync: "5 min ago", enrollments: 98, battery: 72, ip: "192.168.1.102" },
  { id: "DEV-003", name: "Mess Hall Scanner", location: "Mess Entrance", model: "Hikvision DS-K1T671", protocol: "Face", status: "Calibrating", lastSync: "1 hour ago", enrollments: 180, battery: 54, ip: "192.168.1.103" },
  { id: "DEV-004", name: "Library Gate Terminal", location: "Library Entrance", model: "Anviz T5 Pro", protocol: "Palm", status: "Offline", lastSync: "Yesterday", enrollments: 64, battery: 12, ip: "192.168.1.104" },
  { id: "DEV-005", name: "Hostel D Scanner", location: "Block D Entrance", model: "ZKTeco MB20", protocol: "Fingerprint", status: "Online", lastSync: "Just now", enrollments: 116, battery: 94, ip: "192.168.1.105" },
];

export interface BiometricPunch {
  id: string;
  residentId: string;
  residentName: string;
  device: string;
  direction: "IN" | "OUT";
  timestamp: string;
  method: string;
  matched: boolean;
}

export const BIOMETRIC_PUNCHES: BiometricPunch[] = [
  { id: "BP-101", residentId: "RES-001", residentName: "Aarav Sharma", device: "Main Gate Scanner", direction: "IN", timestamp: "7:42 AM", method: "Fingerprint", matched: true },
  { id: "BP-102", residentId: "RES-003", residentName: "Ananya Gupta", device: "Hostel B Terminal", direction: "IN", timestamp: "7:48 AM", method: "Fingerprint", matched: true },
  { id: "BP-103", residentId: "RES-006", residentName: "Krishna Nair", device: "Main Gate Scanner", direction: "IN", timestamp: "8:09 AM", method: "Palm", matched: true },
  { id: "BP-104", residentId: "RES-010", residentName: "Aarav Mehta", device: "Hostel D Scanner", direction: "IN", timestamp: "8:26 AM", method: "Face", matched: true },
  { id: "BP-105", residentId: "RES-002", residentName: "Vivaan Singh", device: "Main Gate Scanner", direction: "OUT", timestamp: "4:15 PM", method: "Fingerprint", matched: true },
  { id: "BP-106", residentId: "RES-004", residentName: "Arjun Reddy", device: "Library Gate Terminal", direction: "IN", timestamp: "5:02 PM", method: "Palm", matched: false },
  { id: "BP-107", residentId: "RES-007", residentName: "Ishaan Mehta", device: "Main Gate Scanner", direction: "OUT", timestamp: "5:30 PM", method: "Fingerprint", matched: true },
  { id: "BP-108", residentId: "RES-009", residentName: "Sai Kumar", device: "Hostel B Terminal", direction: "IN", timestamp: "6:12 PM", method: "Face", matched: true },
];

// ============================================================
// Geo Fencing
// ============================================================
export interface GeoZone {
  id: string;
  name: string;
  type: "Campus" | "Block" | "Restricted" | "Safe";
  centerLat: number;
  centerLng: number;
  radius: number;
  enabled: boolean;
  residentsInside: number;
  alerts: number;
  color: string;
}

export const GEO_ZONES: GeoZone[] = [
  { id: "ZN-001", name: "Main Campus Perimeter", type: "Campus", centerLat: 22.5726, centerLng: 88.3639, radius: 120, enabled: true, residentsInside: 174, alerts: 0, color: "#059669" },
  { id: "ZN-002", name: "Block A & B Precinct", type: "Block", centerLat: 22.573, centerLng: 88.364, radius: 45, enabled: true, residentsInside: 48, alerts: 0, color: "#2563EB" },
  { id: "ZN-003", name: "Boiler Room Restricted", type: "Restricted", centerLat: 22.5722, centerLng: 88.3632, radius: 15, enabled: true, residentsInside: 0, alerts: 2, color: "#DC2626" },
  { id: "ZN-004", name: "Hostel Lake Area", type: "Safe", centerLat: 22.5735, centerLng: 88.363, radius: 30, enabled: true, residentsInside: 6, alerts: 0, color: "#D97706" },
  { id: "ZN-005", name: "Staff Quarters Zone", type: "Block", centerLat: 22.572, centerLng: 88.3645, radius: 40, enabled: false, residentsInside: 0, alerts: 0, color: "#2563EB" },
];

export interface GeoAlert {
  id: string;
  residentName: string;
  room: string;
  zone: string;
  event: "Entry" | "Exit";
  timestamp: string;
  status: "Pending" | "Actioned" | "Cleared";
}

export const GEO_ALERTS: GeoAlert[] = [
  { id: "GA-501", residentName: "Arjun Reddy", room: "C-301", zone: "Main Campus Perimeter", event: "Exit", timestamp: "8:45 AM", status: "Pending" },
  { id: "GA-502", residentName: "Reyansh Joshi", room: "D-401", zone: "Boiler Room Restricted", event: "Entry", timestamp: "9:12 AM", status: "Pending" },
  { id: "GA-503", residentName: "Aarav Sharma", room: "A-101", zone: "Block A & B Precinct", event: "Entry", timestamp: "9:30 AM", status: "Actioned" },
  { id: "GA-504", residentName: "Diya Kapoor", room: "B-205", zone: "Hostel Lake Area", event: "Exit", timestamp: "10:02 AM", status: "Pending" },
  { id: "GA-505", residentName: "Krishna Nair", room: "E-501", zone: "Main Campus Perimeter", event: "Entry", timestamp: "10:25 AM", status: "Cleared" },
];

// ============================================================
// Auto Absent
// ============================================================
export interface AutoAbsentRule {
  id: string;
  name: string;
  enabled: boolean;
  appliesTo: string;
  timeWindow: string;
  condition: string;
  action: string;
  triggeredCount: number;
}

export const AUTO_ABSENT_RULES: AutoAbsentRule[] = [
  { id: "AR-001", name: "No QR Scan by 11 PM", enabled: true, appliesTo: "All Residents", timeWindow: "10:00 PM – 11:00 PM", condition: "No QR attendance scan within time window", action: "Mark absent + notify parents", triggeredCount: 12 },
  { id: "AR-002", name: "Missed Roll Call", enabled: true, appliesTo: "Block D & E", timeWindow: "10:00 PM – 10:30 PM", condition: "No response during night roll call", action: "Mark absent + warden alert", triggeredCount: 8 },
  { id: "AR-003", name: "Biometric No-Show", enabled: true, appliesTo: "All Residents", timeWindow: "6:00 AM – 10:00 AM", condition: "No biometric punch by 10 AM", action: "Mark absent + SMS alert", triggeredCount: 23 },
  { id: "AR-004", name: "Geo-Fence Breach", enabled: false, appliesTo: "Restricted Zone", timeWindow: "All Day", condition: "Entry into restricted zone without permission", action: "Mark absent + security alert", triggeredCount: 3 },
];

export interface AutoAbsentRecord {
  id: string;
  residentId: string;
  residentName: string;
  room: string;
  date: string;
  markedAt: string;
  reason: string;
  ruleId: string;
  status: "Marked" | "Overridden" | "Pending";
}

export const AUTO_ABSENT_RECORDS: AutoAbsentRecord[] = [
  { id: "AA-001", residentId: "RES-007", residentName: "Ishaan Mehta", room: "E-502", date: "14 Jul 2026", markedAt: "10:05 PM", reason: "No roll-call response by 11:00 PM", ruleId: "AR-002", status: "Marked" },
  { id: "AA-002", residentId: "RES-005", residentName: "Reyansh Joshi", room: "D-401", date: "14 Jul 2026", markedAt: "10:12 PM", reason: "No QR attendance scan within time window", ruleId: "AR-001", status: "Overridden" },
  { id: "AA-003", residentId: "RES-011", residentName: "Diya Kapoor", room: "B-205", date: "13 Jul 2026", markedAt: "9:55 PM", reason: "No biometric punch by 10 AM", ruleId: "AR-003", status: "Marked" },
  { id: "AA-004", residentId: "RES-004", residentName: "Arjun Reddy", room: "C-301", date: "13 Jul 2026", markedAt: "10:30 PM", reason: "No roll-call response by 11:00 PM", ruleId: "AR-002", status: "Pending" },
  { id: "AA-005", residentId: "RES-008", residentName: "Sneha Patel", room: "F-602", date: "12 Jul 2026", markedAt: "10:08 PM", reason: "No QR attendance scan within time window", ruleId: "AR-001", status: "Marked" },
  { id: "AA-006", residentId: "RES-006", residentName: "Krishna Nair", room: "E-501", date: "12 Jul 2026", markedAt: "10:20 PM", reason: "No biometric punch by 10 AM", ruleId: "AR-003", status: "Overridden" },
];
