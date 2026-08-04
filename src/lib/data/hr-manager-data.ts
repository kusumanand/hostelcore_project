// ============================================================
// HR Manager Portal — mock data (frontend only)
// ============================================================

export const HR_MANAGER = {
  name: "Priyanka Joshi",
  designation: "HR Manager",
  email: "priyanka.joshi@hostelcore.edu",
  phone: "+91 98200 22110",
  shift: "9:00 AM – 6:00 PM",
  photoInitials: "PJ",
};

export const HR_OVERVIEW = {
  totalEmployees: 58, activeEmployees: 55, newJoiners: 3, onLeave: 4, openPositions: 2, candidatesInPipeline: 7, pendingApprovals: 5,
};

// ---- Employee management ----
export interface Employee { id: string; name: string; department: string; designation: string; status: "Active" | "On Leave" | "Inactive"; joinedOn: string; email: string; phone: string }
export const EMPLOYEES: Employee[] = [
  { id: "EMP-1", name: "Ramesh Yadav", department: "Kitchen", designation: "Mess Manager", status: "Active", joinedOn: "10 Mar 2022", email: "ramesh.yadav@hostelcore.edu", phone: "+91 98200 33221" },
  { id: "EMP-2", name: "Vikram Singh", department: "Security", designation: "Security Guard", status: "Active", joinedOn: "05 Jan 2023", email: "vikram.singh@hostelcore.edu", phone: "+91 98200 99000" },
  { id: "EMP-3", name: "Dr. Neha Kapoor", department: "Medical", designation: "Medical Officer", status: "Active", joinedOn: "15 Jun 2021", email: "neha.kapoor@hostelcore.edu", phone: "+91 98200 55044" },
  { id: "EMP-4", name: "Anjali Verma", department: "Library", designation: "Chief Librarian", status: "On Leave", joinedOn: "20 Aug 2020", email: "anjali.verma@hostelcore.edu", phone: "+91 98200 44556" },
  { id: "EMP-5", name: "Deepak Choudhary", department: "Store", designation: "Store Manager", status: "Active", joinedOn: "12 Feb 2022", email: "deepak.choudhary@hostelcore.edu", phone: "+91 98200 77889" },
];

// ---- Recruitment ----
export interface JobOpening { id: string; title: string; department: string; openings: number; applicants: number; status: "Open" | "Closed" }
export const JOB_OPENINGS: JobOpening[] = [
  { id: "JOB-1", title: "Housekeeping Staff", department: "Housekeeping", openings: 2, applicants: 12, status: "Open" },
  { id: "JOB-2", title: "Assistant Cook", department: "Kitchen", openings: 1, applicants: 6, status: "Open" },
];
export const CANDIDATE_PIPELINE = [
  { id: "CAN-1", name: "Suman Devi", position: "Housekeeping Staff", stage: "Interview Scheduled" },
  { id: "CAN-2", name: "Ravi Prasad", position: "Assistant Cook", stage: "Resume Screening" },
  { id: "CAN-3", name: "Meena Kumari", position: "Housekeeping Staff", stage: "Offer Sent" },
];
export const INTERVIEWS = [{ id: "INT-1", candidate: "Suman Devi", position: "Housekeeping Staff", date: "01 Aug 2026", time: "11:00 AM", interviewer: "Priyanka Joshi" }];

// ---- Onboarding / Offboarding ----
export const ONBOARDING_CHECKLIST = [
  { task: "Document verification", done: true },
  { task: "Orientation session", done: true },
  { task: "Asset allocation (ID card, uniform)", done: false },
  { task: "System account creation", done: false },
];
export const OFFBOARDING_REQUESTS = [{ id: "OFF-1", employee: "Ramesh Kumar (Ex-Staff)", lastDay: "31 Jul 2026", status: "Clearance Pending" }];

// ---- Attendance & leave admin ----
export const ATTENDANCE_SUMMARY = { present: 51, onLeave: 4, absent: 3, late: 2 };
export interface LeaveApproval { id: string; employee: string; type: string; from: string; to: string; status: "Pending" | "Approved" | "Rejected" }
export const LEAVE_APPROVALS: LeaveApproval[] = [
  { id: "LV-1", employee: "Anjali Verma", type: "Sick Leave", from: "28 Jul 2026", to: "30 Jul 2026", status: "Pending" },
  { id: "LV-2", employee: "Vikram Singh", type: "Casual Leave", from: "02 Aug 2026", to: "02 Aug 2026", status: "Pending" },
];

// ---- Payroll ----
export const PAYROLL_STATUS = { processed: 52, pending: 6, totalPayout: 1840000 };
export const SALARY_STRUCTURE = [
  { grade: "Manager", basic: 35000, hra: 12000, allowances: 5000 },
  { grade: "Staff", basic: 18000, hra: 6000, allowances: 2500 },
];

// ---- Performance ----
export const PERFORMANCE_REVIEWS = [
  { id: "PR-1", employee: "Ramesh Yadav", period: "Q2 2026", rating: 4.5, status: "Completed" },
  { id: "PR-2", employee: "Vikram Singh", period: "Q2 2026", rating: 4.2, status: "Completed" },
  { id: "PR-3", employee: "Anjali Verma", period: "Q3 2026", rating: 0, status: "Pending" },
];

// ---- Training ----
export const TRAINING_PROGRAMS = [
  { id: "TR-1", title: "Fire Safety Workshop", date: "05 Aug 2026", enrolled: 20 },
  { id: "TR-2", title: "Customer Service Excellence", date: "12 Aug 2026", enrolled: 15 },
];

// ---- Compliance ----
export const HR_POLICIES = [
  { id: "POL-1", title: "Code of Conduct", updatedOn: "01 Jan 2026" },
  { id: "POL-2", title: "Leave Policy", updatedOn: "15 Mar 2026" },
];
export const COMPLIANCE_ALERTS = [{ id: "CA-1", text: "3 employees pending policy acknowledgement", severity: "warning" as const }];

// ---- Engagement ----
export const UPCOMING_BIRTHDAYS = [{ name: "Deepak Choudhary", date: "03 Aug 2026" }, { name: "Dr. Neha Kapoor", date: "10 Aug 2026" }];
export const WORK_ANNIVERSARIES = [{ name: "Anjali Verma", years: 6, date: "20 Aug 2026" }];
export const ENGAGEMENT_EVENTS = [{ id: "EV-1", title: "Team Lunch", date: "07 Aug 2026" }];

// ---- Asset allocation ----
export const EMPLOYEE_ASSETS = [
  { employee: "Ramesh Yadav", asset: "ID Card, Uniform", allocatedOn: "10 Mar 2022" },
  { employee: "Vikram Singh", asset: "ID Card, Access Card, Torch", allocatedOn: "05 Jan 2023" },
];

// ---- Reports ----
export const HEADCOUNT_TREND = [
  { month: "Mar", count: 54 }, { month: "Apr", count: 55 }, { month: "May", count: 56 }, { month: "Jun", count: 57 }, { month: "Jul", count: 58 },
];
export const ATTRITION_ANALYSIS = [{ month: "Jun", left: 1 }, { month: "Jul", left: 0 }];

// ---- Notifications ----
export interface HRPortalNotification { id: string; title: string; body: string; time: string; read: boolean; category: "Recruitment" | "Leave" | "Payroll" | "Performance" | "Training" | "Compliance" }
export const HR_NOTIFICATIONS: HRPortalNotification[] = [
  { id: "N1", title: "Leave approval pending", body: "Anjali Verma requested sick leave", time: "1 hour ago", read: false, category: "Leave" },
  { id: "N2", title: "New candidate applied", body: "Meena Kumari applied for Housekeeping Staff", time: "3 hours ago", read: false, category: "Recruitment" },
  { id: "N3", title: "Payroll processing due", body: "6 employees pending this cycle", time: "Yesterday", read: true, category: "Payroll" },
];
