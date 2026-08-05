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
    category: "Electrical Issues",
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
    category: "Plumbing Issues",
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
    category: "Mess/Food",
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
  {
    id: "TK-1004",
    ticketId: "TKT-104",
    title: "Wi-Fi router not working in Block A",
    category: "Wi-Fi & Internet",
    department: "IT Support",
    assignedTo: "Vikram Patel",
    priority: "High",
    status: "Open",
    slaHours: 24,
    createdOn: "29 Jul 2026",
    updatedOn: "29 Jul 2026",
    lastUpdate: "Router reboot attempted, issue persists.",
    timeline: [
      { time: "29 Jul 2026 · 11:00 AM", note: "Ticket created by resident.", status: "Open" },
      { time: "29 Jul 2026 · 11:30 AM", note: "IT support assigned.", status: "Open" },
    ],
    photoCount: 0,
    voiceCount: 0,
    escalationLevel: 0,
  },
  {
    id: "TK-1005",
    ticketId: "TKT-105",
    title: "Housekeeping not cleaning common area",
    category: "Housekeeping",
    department: "Housekeeping",
    assignedTo: "Sneha Reddy",
    priority: "Low",
    status: "Closed",
    slaHours: 72,
    createdOn: "22 Jul 2026",
    updatedOn: "24 Jul 2026",
    lastUpdate: "Cleaning schedule updated, area cleaned.",
    timeline: [
      { time: "22 Jul 2026 · 9:00 AM", note: "Complaint logged.", status: "Open" },
      { time: "23 Jul 2026 · 2:00 PM", note: "Housekeeping team notified.", status: "In Progress" },
      { time: "24 Jul 2026 · 10:00 AM", note: "Area cleaned and verified.", status: "Resolved" },
      { time: "24 Jul 2026 · 4:00 PM", note: "Ticket closed.", status: "Closed" },
    ],
    photoCount: 0,
    voiceCount: 0,
    escalationLevel: 0,
  },
  {
    id: "TK-1006",
    ticketId: "TKT-106",
    title: "Noise complaint from room C-302",
    category: "Noise Complaint",
    department: "Security",
    assignedTo: "Anil Verma",
    priority: "Medium",
    status: "In Progress",
    slaHours: 48,
    createdOn: "28 Jul 2026",
    updatedOn: "29 Jul 2026",
    lastUpdate: "Security spoke with resident, warning issued.",
    timeline: [
      { time: "28 Jul 2026 · 10:00 PM", note: "Noise complaint logged.", status: "Open" },
      { time: "29 Jul 2026 · 9:00 AM", note: "Security investigated and issued warning.", status: "In Progress" },
    ],
    photoCount: 0,
    voiceCount: 1,
    escalationLevel: 0,
  },
  {
    id: "TK-1007",
    ticketId: "TKT-107",
    title: "Pest control needed in mess kitchen",
    category: "Pest Control",
    department: "Administration",
    assignedTo: "Neha Gupta",
    priority: "High",
    status: "Open",
    slaHours: 24,
    createdOn: "29 Jul 2026",
    updatedOn: "29 Jul 2026",
    lastUpdate: "Pest control vendor contacted.",
    timeline: [
      { time: "29 Jul 2026 · 8:00 AM", note: "Ticket created by mess staff.", status: "Open" },
    ],
    photoCount: 1,
    voiceCount: 0,
    escalationLevel: 0,
  },
  {
    id: "TK-1008",
    ticketId: "TKT-108",
    title: "Laundry machine not working",
    category: "Laundry",
    department: "Maintenance",
    assignedTo: "Rajesh Kumar",
    priority: "Medium",
    status: "Resolved",
    slaHours: 48,
    createdOn: "26 Jul 2026",
    updatedOn: "28 Jul 2026",
    lastUpdate: "Machine repaired, drum bearing replaced.",
    timeline: [
      { time: "26 Jul 2026 · 3:00 PM", note: "Complaint logged.", status: "Open" },
      { time: "27 Jul 2026 · 10:00 AM", note: "Maintenance team assigned.", status: "In Progress" },
      { time: "28 Jul 2026 · 1:00 PM", note: "Drum bearing replaced, machine working.", status: "Resolved" },
    ],
    photoCount: 0,
    voiceCount: 0,
    escalationLevel: 0,
  },
  {
    id: "TK-1009",
    ticketId: "TKT-109",
    title: "Medical emergency - student feeling unwell",
    category: "Medical",
    department: "Medical",
    assignedTo: "Dr. Meera Nair",
    priority: "Critical",
    status: "Resolved",
    slaHours: 6,
    createdOn: "29 Jul 2026",
    updatedOn: "29 Jul 2026",
    lastUpdate: "Student treated at medical room, stable now.",
    timeline: [
      { time: "29 Jul 2026 · 7:30 AM", note: "Emergency ticket created.", status: "Open" },
      { time: "29 Jul 2026 · 7:45 AM", note: "Medical officer attended.", status: "In Progress" },
      { time: "29 Jul 2026 · 9:00 AM", note: "Student stable, medication prescribed.", status: "Resolved" },
    ],
    photoCount: 0,
    voiceCount: 0,
    escalationLevel: 0,
  },
  {
    id: "TK-1010",
    ticketId: "TKT-110",
    title: "Room door lock broken",
    category: "Room Maintenance",
    department: "Maintenance",
    assignedTo: "Rajesh Kumar",
    priority: "High",
    status: "Open",
    slaHours: 24,
    createdOn: "29 Jul 2026",
    updatedOn: "29 Jul 2026",
    lastUpdate: "Lock replacement scheduled for tomorrow.",
    timeline: [
      { time: "29 Jul 2026 · 5:00 PM", note: "Ticket created by resident.", status: "Open" },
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
  { id: "SR-504", source: "Warden", title: "Install new CCTV camera at Block B entrance", category: "Security", priority: "High", status: "New", date: "29 Jul 2026", slaHours: 24 },
  { id: "SR-505", source: "Library", title: "Order new books for computer science section", category: "Library", priority: "Low", status: "Resolved", date: "25 Jul 2026", slaHours: 72 },
  { id: "SR-506", source: "Student", title: "Request for extra study table in room A-101", category: "Furniture", priority: "Medium", status: "Assigned", date: "28 Jul 2026", slaHours: 48 },
  { id: "SR-507", source: "Reception", title: "Print new ID cards for new admissions", category: "Administration", priority: "Medium", status: "In Progress", date: "27 Jul 2026", slaHours: 48 },
  { id: "SR-508", source: "Mess", title: "Repair kitchen exhaust fan", category: "Maintenance", priority: "High", status: "Resolved", date: "26 Jul 2026", slaHours: 24 },
];

export const OPS_PHOTO_UPLOADS: OpsUpload[] = [
  { id: "PU-01", ticketId: "TKT-101", title: "AC control board", category: "Electrical Issues", uploadedOn: "27 Jul 2026", photoData: "" },
  { id: "PU-02", ticketId: "TKT-102", title: "Bathroom leak photo", category: "Plumbing Issues", uploadedOn: "28 Jul 2026", photoData: "" },
  { id: "PU-03", ticketId: "TKT-107", title: "Pest sighting in kitchen", category: "Pest Control", uploadedOn: "29 Jul 2026", photoData: "" },
];

export const OPS_VOICE_COMPLAINTS: OpsVoiceComplaint[] = [
  { id: "VC-01", ticketId: "TKT-102", title: "Leaking ceiling update", category: "Plumbing Issues", recordedOn: "28 Jul 2026", audioData: "", duration: "00:18" },
  { id: "VC-02", ticketId: "TKT-106", title: "Noise complaint details", category: "Noise Complaint", recordedOn: "28 Jul 2026", audioData: "", duration: "00:32" },
  { id: "VC-03", ticketId: "TKT-104", title: "Wi-Fi issue description", category: "Wi-Fi & Internet", recordedOn: "29 Jul 2026", audioData: "", duration: "00:25" },
];

export const OPS_AI_SUGGESTIONS: OpsAiSuggestion[] = [
  { category: "Electrical Issues", problem: "AC cooling issue", suggestion: "Suggest checking the condenser coil and ensuring filters are clean before scheduling a compressor replacement." },
  { category: "Plumbing Issues", problem: "Water leakage", suggestion: "Recommend isolating the leak source, tightening the joint, and issuing a temporary water shutdown notice to the resident." },
  { category: "Mess/Food", problem: "Food quality complaint", suggestion: "Advise reviewing the meal preparation checklist, replacing stale ingredients, and offering a follow-up taste test." },
  { category: "Wi-Fi & Internet", problem: "Router connectivity", suggestion: "Try power cycling the router, checking for firmware updates, and verifying signal strength before escalating to ISP." },
  { category: "Housekeeping", problem: "Cleaning not done", suggestion: "Review the cleaning schedule, assign a dedicated staff member, and set up a verification checklist for common areas." },
  { category: "Noise Complaint", problem: "Late night noise", suggestion: "Issue a formal warning, enforce quiet hours, and consider room reassignment if the issue persists." },
  { category: "Pest Control", problem: "Pest infestation", suggestion: "Schedule immediate pest control treatment, seal entry points, and implement a monthly preventive maintenance plan." },
  { category: "Laundry", problem: "Machine malfunction", suggestion: "Inspect the machine for blockages, check the drum bearings, and schedule preventive maintenance to avoid future breakdowns." },
  { category: "Medical", problem: "Student unwell", suggestion: "Ensure immediate medical attention, monitor vitals, notify parents, and follow up with the student's recovery progress." },
  { category: "Room Maintenance", problem: "Door lock broken", suggestion: "Replace the lock immediately for security, provide temporary access, and log the replacement in the maintenance register." },
];