// ============================================================
// Receptionist Portal — mock data (frontend only)
// ============================================================

export const RECEPTIONIST = {
  name: "Sneha Kulkarni",
  designation: "Front Desk Receptionist",
  email: "sneha.kulkarni@hostelcore.edu",
  phone: "+91 98200 66554",
  shift: "8:00 AM – 4:00 PM",
  photoInitials: "SK",
};

export const FRONT_DESK_OVERVIEW = {
  todaysCheckins: 4, todaysCheckouts: 2, newApplications: 3, visitorCount: 9, pendingVisitorApprovals: 2,
  pendingRoomAllocations: 2, studentInquiries: 5, parentInquiries: 3, pendingDocuments: 4, pendingComplaints: 3, pendingGatePass: 2,
};

// ---- Admissions ----
export interface Application { id: string; name: string; course: string; appliedOn: string; status: "New" | "Under Verification" | "Approved" | "Waitlisted" }
export const APPLICATIONS: Application[] = [
  { id: "APP-1", name: "Meera Iyer", course: "B.Tech CSE", appliedOn: "27 Jul 2026", status: "New" },
  { id: "APP-2", name: "Arjun Nair", course: "B.Sc Physics", appliedOn: "25 Jul 2026", status: "Under Verification" },
  { id: "APP-3", name: "Sanya Kapoor", course: "B.Com", appliedOn: "20 Jul 2026", status: "Approved" },
];
export const WAITING_LIST = [{ id: "WL-1", name: "Farhan Ali", course: "B.Tech ME", position: 2 }];

// ---- Check-in / check-out ----
export interface CheckRecord { id: string; student: string; room: string; type: "Check-In" | "Check-Out"; time: string; status: "Completed" | "Expected" }
export const CHECK_RECORDS: CheckRecord[] = [
  { id: "CK-1", student: "Meera Iyer", room: "Pending", type: "Check-In", time: "Expected 2:00 PM", status: "Expected" },
  { id: "CK-2", student: "Farhan Ali", room: "A-115", type: "Check-Out", time: "10:00 AM", status: "Completed" },
];

// ---- Visitors ----
export interface VisitorEntry { id: string; name: string; visiting: string; relation: string; time: string; status: "Checked In" | "Checked Out" | "Pending Approval" }
export const VISITORS: VisitorEntry[] = [
  { id: "V-1", name: "Rakesh Mehta", visiting: "Aarav Mehta", relation: "Father", time: "5:00 PM", status: "Checked In" },
  { id: "V-2", name: "Anita Sen", visiting: "Kabir Sen", relation: "Mother", time: "6:00 PM", status: "Pending Approval" },
];
export const FREQUENT_VISITORS = [{ name: "Rakesh Mehta", visits: 8 }];
export const VISITOR_BLACKLIST = [{ name: "Unknown Vendor", reason: "Repeated unsolicited entry", addedOn: "10 Jun 2026" }];

// ---- Inquiries / help desk ----
export interface Inquiry { id: string; from: "Student" | "Parent"; name: string; subject: string; status: "Open" | "Resolved" }
export const INQUIRIES: Inquiry[] = [
  { id: "INQ-1", from: "Student", name: "Priya Sharma", subject: "Room availability for next semester", status: "Open" },
  { id: "INQ-2", from: "Parent", name: "Rakesh Mehta", subject: "Fee payment confirmation", status: "Resolved" },
];
export const FAQS = [
  { q: "What are the hostel visiting hours?", a: "Visitors are allowed between 4 PM and 8 PM on all days." },
  { q: "How do I get a duplicate ID card?", a: "Submit a request at the front desk with a valid photo ID; a duplicate is issued within 2 working days." },
];
export const SUPPORT_TICKETS = [{ id: "TCK-1", subject: "Lost ID card", status: "Open", createdOn: "28 Jul 2026" }];

// ---- Documents ----
export interface DocRecord { id: string; student: string; document: string; status: "Verified" | "Pending" }
export const DOCUMENTS: DocRecord[] = [
  { id: "DOC-1", student: "Meera Iyer", document: "Aadhaar Card", status: "Pending" },
  { id: "DOC-2", student: "Arjun Nair", document: "College ID", status: "Verified" },
];

// ---- Room coordination ----
export const AVAILABLE_ROOMS = [{ room: "C-101", type: "Single Sharing", beds: 1 }, { room: "A-115", type: "Double Sharing", beds: 1 }];
export const ROOM_ALLOCATION_REQUESTS = [{ id: "RA-1", student: "Meera Iyer", preferredType: "Double Sharing", status: "Pending" }];

// ---- Complaints & service coordination ----
export interface CoordComplaint { id: string; title: string; category: "Maintenance" | "Housekeeping" | "Laundry" | "Other"; student: string; status: "Open" | "Assigned" | "Resolved" }
export const COORD_COMPLAINTS: CoordComplaint[] = [
  { id: "CC-1", title: "AC not cooling", category: "Maintenance", student: "Aarav Mehta", status: "Assigned" },
  { id: "CC-2", title: "Room not cleaned", category: "Housekeeping", student: "Priya Sharma", status: "Open" },
];

// ---- Reports ----
export const CHECKIN_TREND = [
  { day: "Mon", checkins: 3 }, { day: "Tue", checkins: 5 }, { day: "Wed", checkins: 2 }, { day: "Thu", checkins: 4 }, { day: "Fri", checkins: 6 }, { day: "Sat", checkins: 1 }, { day: "Sun", checkins: 0 },
];

// ---- Notifications ----
export interface RecPortalNotification { id: string; title: string; body: string; time: string; read: boolean; category: "Admission" | "Visitor" | "CheckIn" | "Complaint" | "ServiceRequest" }
export const REC_NOTIFICATIONS: RecPortalNotification[] = [
  { id: "N1", title: "New application received", body: "Meera Iyer applied for B.Tech CSE", time: "1 hour ago", read: false, category: "Admission" },
  { id: "N2", title: "Visitor approval pending", body: "Anita Sen requesting to visit Kabir Sen", time: "2 hours ago", read: false, category: "Visitor" },
  { id: "N3", title: "Check-in reminder", body: "Meera Iyer expected to check in at 2 PM", time: "Today", read: true, category: "CheckIn" },
];

// ---- Announcements ----
export const ANNOUNCEMENTS = [
  { id: "AN-1", title: "Fee payment deadline extended", date: "28 Jul 2026" },
  { id: "AN-2", title: "Fire drill scheduled tomorrow", date: "29 Jul 2026" },
];
