// ============================================================
// Operations Complaint & Helpdesk mock data
// ============================================================

export type OpsTicketPriority = "Low" | "Medium" | "High" | "Critical";
export type OpsTicketStatus = "Open" | "In Progress" | "Resolved" | "Closed" | "Escalated";

export interface OpsTicketTimelineEntry {
  time: string;
  note: string;
  status: OpsTicketStatus;
}

export interface OpsTicket {
  id: string;
  ticketId: string;
  title: string;
  category: string;
  department: string;
  assignedTo: string;
  priority: OpsTicketPriority;
  status: OpsTicketStatus;
  slaHours: number;
  createdOn: string;
  updatedOn: string;
  lastUpdate: string;
  timeline: OpsTicketTimelineEntry[];
  photoCount: number;
  voiceCount: number;
  escalationLevel: number;
}

export interface OpsServiceRequest {
  id: string;
  source: "Student" | "Reception" | "Warden" | "Mess" | "Library";
  title: string;
  category: string;
  priority: OpsTicketPriority;
  status: "New" | "Assigned" | "In Progress" | "Resolved";
  date: string;
  slaHours: number;
}

export interface OpsUpload {
  id: string;
  ticketId: string;
  title: string;
  category: string;
  uploadedOn: string;
  photoData: string;
}

export interface OpsVoiceComplaint {
  id: string;
  ticketId: string;
  title: string;
  category: string;
  recordedOn: string;
  audioData: string;
  duration: string;
}

export interface OpsAiSuggestion {
  category: string;
  problem: string;
  suggestion: string;
}

export const OPS_TICKETS: OpsTicket[] = [
  {
    id: "TK-1001",
    ticketId: "TKT-101",
    title: "AC not cooling in room B-204",
    category: "Electrical",
    department: "Electrical",
    assignedTo: "Amit Sharma",
    priority: "High",
    status: "In Progress",
    slaHours: 24,
    createdOn: "27 Jul 2026",
    updatedOn: "28 Jul 2026",
    lastUpdate: "Technician assigned, spare parts ordered.",
    timeline: [
      { time: "27 Jul 2026 · 10:15 AM", note: "Ticket created by resident.", status: "Open" },
      { time: "27 Jul 2026 · 1:20 PM", note: "Assigned to electrical team.", status: "In Progress" },
      { time: "28 Jul 2026 · 9:00 AM", note: "Spare compressor ordered.", status: "In Progress" },
    ],
    photoCount: 1,
    voiceCount: 0,
    escalationLevel: 0,
  },
  {
    id: "TK-1002",
    ticketId: "TKT-102",
    title: "Water leakage from bathroom ceiling",
    category: "Plumbing",
    department: "Plumbing",
    assignedTo: "Priya Singh",
    priority: "Critical",
    status: "Escalated",
    slaHours: 6,
    createdOn: "28 Jul 2026",
    updatedOn: "28 Jul 2026",
    lastUpdate: "Escalated to maintenance supervisor.",
    timeline: [
      { time: "28 Jul 2026 · 8:45 AM", note: "Ticket created and assigned.", status: "Open" },
      { time: "28 Jul 2026 · 9:30 AM", note: "No response from plumber, auto-escalated.", status: "Escalated" },
    ],
    photoCount: 2,
    voiceCount: 1,
    escalationLevel: 1,
  },
  {
    id: "TK-1003",
    ticketId: "TKT-103",
    title: "Mess food quality complaint",
    category: "Mess",
    department: "Mess/Food",
    assignedTo: "Sunil Joshi",
    priority: "Medium",
    status: "Resolved",
    slaHours: 48,
    createdOn: "25 Jul 2026",
    updatedOn: "27 Jul 2026",
    lastUpdate: "Quality checks completed, dietary notes updated.",
    timeline: [
      { time: "25 Jul 2026 · 4:00 PM", note: "Complaint logged.", status: "Open" },
      { time: "26 Jul 2026 · 10:30 AM", note: "Mess manager reviewed menu and cooking process.", status: "In Progress" },
      { time: "27 Jul 2026 · 2:00 PM", note: "Issue resolved and resident notified.", status: "Resolved" },
    ],
    photoCount: 0,
    voiceCount: 0,
    escalationLevel: 0,
  },
];

export const OPS_SERVICE_REQUESTS: OpsServiceRequest[] = [
  { id: "SR-501", source: "Student", title: "Replace study desk lamp", category: "Maintenance", priority: "Low", status: "New", date: "29 Jul 2026", slaHours: 72 },
  { id: "SR-502", source: "Mess", title: "Supply additional plates for dinner service", category: "Inventory", priority: "Medium", status: "Assigned", date: "28 Jul 2026", slaHours: 48 },
  { id: "SR-503", source: "Reception", title: "Update visitor gate pass form", category: "Administration", priority: "High", status: "In Progress", date: "27 Jul 2026", slaHours: 24 },
];

export const OPS_PHOTO_UPLOADS: OpsUpload[] = [
  { id: "PU-01", ticketId: "TKT-101", title: "AC control board", category: "Electrical", uploadedOn: "27 Jul 2026", photoData: "" },
  { id: "PU-02", ticketId: "TKT-102", title: "Bathroom leak photo", category: "Plumbing", uploadedOn: "28 Jul 2026", photoData: "" },
];

export const OPS_VOICE_COMPLAINTS: OpsVoiceComplaint[] = [
  { id: "VC-01", ticketId: "TKT-102", title: "Leaking ceiling update", category: "Plumbing", recordedOn: "28 Jul 2026", audioData: "", duration: "00:18" },
];

export const OPS_AI_SUGGESTIONS: OpsAiSuggestion[] = [
  { category: "Electrical", problem: "AC cooling issue", suggestion: "Suggest checking the condenser coil and ensuring filters are clean before scheduling a compressor replacement.", },
  { category: "Plumbing", problem: "Water leakage", suggestion: "Recommend isolating the leak source, tightening the joint, and issuing a temporary water shutdown notice to the resident.", },
  { category: "Mess", problem: "Food quality complaint", suggestion: "Advise reviewing the meal preparation checklist, replacing stale ingredients, and offering a follow-up taste test.", },
];
