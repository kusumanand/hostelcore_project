// ============================================================
// Staff Manager Portal — mock data (frontend only)
// ============================================================

export const STAFF_MANAGER = {
  name: "Vikas Rao",
  designation: "Staff Manager",
  email: "vikas.rao@hostelcore.edu",
  phone: "+91 98200 66112",
  shift: "8:00 AM – 5:00 PM",
  photoInitials: "VR",
};

export const STAFF_OVERVIEW = {
  onDuty: 34, absent: 3, lateArrivals: 2, pendingTasks: 11, completedTasks: 27, openServiceRequests: 5, emergencyStaffAvailable: 4,
};

export interface StaffMember { id: string; name: string; department: string; designation: string; status: "Available" | "On Duty" | "Off Duty" | "On Leave"; phone: string }
export const STAFF_DIRECTORY: StaffMember[] = [
  { id: "ST-1", name: "Ramesh Yadav", department: "Kitchen", designation: "Mess Manager", status: "On Duty", phone: "+91 98200 33221" },
  { id: "ST-2", name: "Suresh Kumar", department: "Kitchen", designation: "Head Cook", status: "On Duty", phone: "+91 98111 11223" },
  { id: "ST-3", name: "Geeta Devi", department: "Housekeeping", designation: "Cleaner", status: "Off Duty", phone: "+91 98111 22334" },
  { id: "ST-4", name: "Mohan Lal", department: "Maintenance", designation: "Electrician", status: "On Duty", phone: "+91 98111 33445" },
  { id: "ST-5", name: "Anita Kumari", department: "Laundry", designation: "Laundry Staff", status: "On Leave", phone: "+91 98111 44556" },
  { id: "ST-6", name: "Rajesh Singh", department: "Security", designation: "Security Guard", status: "On Duty", phone: "+91 98200 99000" },
];
export const DEPARTMENTS = ["Reception", "Security", "Housekeeping", "Laundry", "Kitchen", "Maintenance", "Gardening", "Cleaning"];
export const DEPARTMENT_COUNTS = DEPARTMENTS.map((d) => ({ department: d, count: STAFF_DIRECTORY.filter((s) => s.department === d).length || Math.floor(Math.random() * 5) + 2 }));

// ---- Attendance & shift ----
export const SHIFT_ALLOCATION = [
  { staff: "Suresh Kumar", shift: "6 AM – 3 PM", department: "Kitchen" },
  { staff: "Mohan Lal", shift: "8 AM – 5 PM", department: "Maintenance" },
  { staff: "Rajesh Singh", shift: "6 PM – 6 AM", department: "Security" },
];
export const LATE_ARRIVALS = [{ staff: "Geeta Devi", scheduledTime: "7:00 AM", arrivedAt: "7:40 AM", date: "29 Jul 2026" }];
export const OVERTIME_LOG = [{ staff: "Rajesh Singh", hours: 2, date: "28 Jul 2026", reason: "Extra night patrol coverage" }];

// ---- Tasks ----
export interface Task { id: string; title: string; assignedTo: string; department: string; priority: "Low" | "Medium" | "High"; status: "Pending" | "In Progress" | "Completed" | "Overdue"; dueDate: string }
export const TASKS: Task[] = [
  { id: "T-1", title: "Deep clean Block B common area", assignedTo: "Geeta Devi", department: "Housekeeping", priority: "Medium", status: "Pending", dueDate: "31 Jul 2026" },
  { id: "T-2", title: "Fix flickering light in room B-204", assignedTo: "Mohan Lal", department: "Maintenance", priority: "High", status: "In Progress", dueDate: "30 Jul 2026" },
  { id: "T-3", title: "Restock laundry detergent", assignedTo: "Anita Kumari", department: "Laundry", priority: "Low", status: "Completed", dueDate: "28 Jul 2026" },
  { id: "T-4", title: "Inspect fire extinguishers", assignedTo: "Rajesh Singh", department: "Security", priority: "High", status: "Overdue", dueDate: "27 Jul 2026" },
];

// ---- Service requests ----
export interface ServiceRequest { id: string; from: "Warden" | "Reception" | "Students" | "Mess" | "Library" | "Medical Room" | "Security" | "Administration"; title: string; category: string; priority: "Low" | "Medium" | "High"; status: "New" | "Assigned" | "In Progress" | "Resolved"; date: string; slaHours: number }
export const SERVICE_REQUESTS: ServiceRequest[] = [
  { id: "SVR-1", from: "Students", title: "AC not cooling in B-204", category: "Electrical", priority: "High", status: "In Progress", date: "24 Jul 2026", slaHours: 24 },
  { id: "SVR-2", from: "Mess", title: "Kitchen exhaust fan noisy", category: "Maintenance", priority: "Medium", status: "New", date: "29 Jul 2026", slaHours: 48 },
  { id: "SVR-3", from: "Library", title: "Printer not working", category: "Electronics", priority: "Low", status: "Assigned", date: "28 Jul 2026", slaHours: 72 },
];

// ---- Maintenance ----
export const MAINTENANCE_JOBS = [
  { id: "MJ-1", type: "Electrical", location: "Room B-204", technician: "Mohan Lal", status: "In Progress", scheduledOn: "30 Jul 2026" },
  { id: "MJ-2", type: "Plumbing", location: "Common Washroom, Floor 2", technician: "Ravi Prasad", status: "Pending", scheduledOn: "31 Jul 2026" },
];

// ---- Housekeeping ----
export const CLEANING_SCHEDULE = [
  { area: "Block A Rooms", frequency: "Daily", assignedTeam: "Team 1" },
  { area: "Common Washrooms", frequency: "Twice Daily", assignedTeam: "Team 2" },
  { area: "Dining Hall", frequency: "After every meal", assignedTeam: "Team 3" },
];
export const HYGIENE_REPORTS = [{ id: "HR-1", area: "Block B", date: "28 Jul 2026", score: "94/100" }];

// ---- Performance ----
export const STAFF_PERFORMANCE = [
  { staff: "Mohan Lal", taskCompletion: 92, avgResponseTime: "1.2 hrs", rating: 4.5 },
  { staff: "Geeta Devi", taskCompletion: 88, avgResponseTime: "2.0 hrs", rating: 4.2 },
  { staff: "Rajesh Singh", taskCompletion: 95, avgResponseTime: "0.8 hrs", rating: 4.7 },
];
export const PRODUCTIVITY_TREND = [
  { week: "W1", score: 82 }, { week: "W2", score: 85 }, { week: "W3", score: 88 }, { week: "W4", score: 91 },
];

// ---- Incidents & emergency ----
export const INCIDENTS = [{ id: "INC-1", title: "Slip and fall near kitchen", staff: "Suresh Kumar", date: "26 Jul 2026", status: "Resolved" }];
export const EMERGENCY_STAFF_AVAILABLE = STAFF_DIRECTORY.filter((s) => s.status === "On Duty");

// ---- Reports ----
export const ATTENDANCE_TREND = [
  { day: "Mon", present: 34 }, { day: "Tue", present: 33 }, { day: "Wed", present: 35 }, { day: "Thu", present: 32 }, { day: "Fri", present: 34 }, { day: "Sat", present: 30 }, { day: "Sun", present: 28 },
];

// ---- Notifications ----
export interface SMPortalNotification { id: string; title: string; body: string; time: string; read: boolean; category: "Staff" | "Shift" | "Task" | "Maintenance" | "Emergency" }
export const SM_NOTIFICATIONS: SMPortalNotification[] = [
  { id: "N1", title: "Overdue task alert", body: "Fire extinguisher inspection is overdue", time: "1 hour ago", read: false, category: "Task" },
  { id: "N2", title: "Staff on leave", body: "Anita Kumari marked on leave today", time: "3 hours ago", read: false, category: "Staff" },
  { id: "N3", title: "Maintenance scheduled", body: "Plumbing job scheduled for 31 Jul", time: "Yesterday", read: true, category: "Maintenance" },
];
