// ============================================================
// Medical Officer Portal — mock data (frontend only)
// ============================================================

export const MEDICAL_OFFICER = {
  name: "Dr. Neha Kapoor",
  designation: "Resident Medical Officer",
  email: "neha.kapoor@hostelcore.edu",
  phone: "+91 98200 55044",
  qualification: "MBBS, MD (General Medicine)",
  shift: "9:00 AM – 6:00 PM",
  photoInitials: "NK",
};

export const MEDICAL_OVERVIEW = {
  todayPatients: 6,
  emergencyCases: 1,
  pendingAppointments: 3,
  lowStockMedicines: 4,
};

export interface Patient { id: string; name: string; room: string; time: string; complaint: string; status: "Waiting" | "In Consultation" | "Done" }
export const TODAYS_PATIENTS: Patient[] = [
  { id: "PT-01", name: "Aarav Mehta", room: "B-204", time: "09:30 AM", complaint: "Fever, body ache", status: "Waiting" },
  { id: "PT-02", name: "Priya Sharma", room: "C-112", time: "10:00 AM", complaint: "Sprained ankle", status: "In Consultation" },
  { id: "PT-03", name: "Kabir Sen", room: "B-204", time: "11:15 AM", complaint: "Follow-up checkup", status: "Done" },
];

export interface EmergencyCase { id: string; student: string; room: string; type: string; time: string; status: "Active" | "Resolved" }
export const EMERGENCY_CASES: EmergencyCase[] = [
  { id: "EMG-21", student: "Rohan Gupta", room: "A-108", type: "Allergic reaction", time: "Today, 8:15 AM", status: "Active" },
];

export const MEDICAL_ALERTS = [
  { id: "AL-1", text: "Paracetamol 650mg stock below threshold (12 left)", severity: "warning" as const },
  { id: "AL-2", text: "Vaccination drive scheduled for 05 Aug — confirm vendor", severity: "info" as const },
];

// ---- Student medical records ----
export interface StudentHealthRecord {
  id: string; name: string; room: string; course: string; bloodGroup: string;
  allergies: string; chronicDiseases: string;
}
export const STUDENTS: StudentHealthRecord[] = [
  { id: "RST-1001", name: "Aarav Mehta", room: "B-204", course: "B.Tech CSE, 3rd Year", bloodGroup: "O+", allergies: "None known", chronicDiseases: "None" },
  { id: "RST-1002", name: "Kabir Sen", room: "B-204", course: "B.Tech ECE, 3rd Year", bloodGroup: "A+", allergies: "Peanuts", chronicDiseases: "Mild asthma" },
  { id: "RST-1015", name: "Priya Sharma", room: "C-112", course: "B.Sc Physics, 2nd Year", bloodGroup: "B+", allergies: "None known", chronicDiseases: "None" },
];

export interface MedicalHistoryEntry { date: string; type: "Clinic Visit" | "Vaccination" | "Emergency" | "Checkup"; notes: string; medicine?: string }
export const MEDICAL_HISTORY: Record<string, MedicalHistoryEntry[]> = {
  "RST-1001": [
    { date: "06 Jul 2026", type: "Clinic Visit", notes: "Fever and body ache, advised rest for 2 days", medicine: "Paracetamol 650mg, twice daily" },
    { date: "05 Jan 2026", type: "Checkup", notes: "Routine health checkup on admission — all normal" },
  ],
  "RST-1002": [
    { date: "12 Mar 2026", type: "Emergency", notes: "Mild asthma attack during sports, nebulizer administered" },
  ],
};

export const VACCINATION_RECORDS: Record<string, { vaccine: string; date: string }[]> = {
  "RST-1001": [{ vaccine: "Influenza (Annual)", date: "18 Feb 2026" }],
  "RST-1002": [{ vaccine: "Influenza (Annual)", date: "18 Feb 2026" }, { vaccine: "Tetanus Booster", date: "10 Jun 2025" }],
};

export const LAB_REPORTS: Record<string, { name: string; date: string; result: string }[]> = {
  "RST-1001": [{ name: "CBC Test", date: "07 Jul 2026", result: "Normal" }],
};

// ---- Appointments ----
export interface Appointment { id: string; student: string; date: string; time: string; reason: string; status: "Scheduled" | "Completed" | "Follow-up" | "Cancelled" }
export const APPOINTMENTS: Appointment[] = [
  { id: "APT-501", student: "Aarav Mehta", date: "31 Jul 2026", time: "09:30 AM", reason: "Fever follow-up", status: "Scheduled" },
  { id: "APT-500", student: "Priya Sharma", date: "31 Jul 2026", time: "10:00 AM", reason: "Ankle sprain review", status: "Scheduled" },
  { id: "APT-498", student: "Kabir Sen", date: "24 Jul 2026", time: "11:00 AM", reason: "Asthma checkup", status: "Completed" },
];
export const FOLLOW_UPS = [
  { id: "FU-12", student: "Aarav Mehta", dueDate: "05 Aug 2026", reason: "Confirm fever resolved" },
];

// ---- Treatments ----
export interface Prescription { id: string; student: string; date: string; diagnosis: string; medicines: string; notes: string }
export const PRESCRIPTIONS: Prescription[] = [
  { id: "RX-301", student: "Aarav Mehta", date: "06 Jul 2026", diagnosis: "Viral fever", medicines: "Paracetamol 650mg — 2x daily, 3 days", notes: "Plenty of fluids, rest advised" },
  { id: "RX-300", student: "Priya Sharma", date: "29 Jul 2026", diagnosis: "Grade 1 ankle sprain", medicines: "Ibuprofen 400mg — as needed", notes: "RICE protocol, avoid sports for 1 week" },
];

// ---- Medicine inventory ----
export interface Medicine { id: string; name: string; category: string; stock: number; threshold: number; expiry: string }
export const MEDICINES: Medicine[] = [
  { id: "MED-1", name: "Paracetamol 650mg", category: "Analgesic", stock: 12, threshold: 20, expiry: "Dec 2026" },
  { id: "MED-2", name: "Ibuprofen 400mg", category: "Analgesic", stock: 45, threshold: 20, expiry: "Mar 2027" },
  { id: "MED-3", name: "ORS Sachets", category: "Rehydration", stock: 8, threshold: 15, expiry: "Jun 2027" },
  { id: "MED-4", name: "Cetirizine 10mg", category: "Antihistamine", stock: 30, threshold: 15, expiry: "Sep 2026" },
  { id: "MED-5", name: "Amoxicillin 500mg", category: "Antibiotic", stock: 5, threshold: 10, expiry: "Nov 2026" },
];
export const PURCHASE_HISTORY = [
  { id: "PO-91", medicine: "Paracetamol 650mg", qty: 100, date: "01 Jul 2026", vendor: "MedPlus Distributors" },
  { id: "PO-90", medicine: "Amoxicillin 500mg", qty: 50, date: "15 Jun 2026", vendor: "Apollo Pharma" },
];

// ---- Medical certificates ----
export interface CertificateRecord { id: string; student: string; type: "Sick Leave" | "Fitness"; issuedOn: string; validTill: string }
export const CERTIFICATES: CertificateRecord[] = [
  { id: "CERT-44", student: "Aarav Mehta", type: "Sick Leave", issuedOn: "06 Jul 2026", validTill: "08 Jul 2026" },
  { id: "CERT-43", student: "Kabir Sen", type: "Fitness", issuedOn: "20 Mar 2026", validTill: "20 Sep 2026" },
];

// ---- Health campaigns ----
export interface HealthCampaign { id: string; title: string; type: "Awareness" | "Vaccination Drive" | "Blood Donation" | "Wellness Program"; date: string; status: "Upcoming" | "Completed" }
export const HEALTH_CAMPAIGNS: HealthCampaign[] = [
  { id: "CMP-1", title: "Seasonal Flu Vaccination Drive", type: "Vaccination Drive", date: "05 Aug 2026", status: "Upcoming" },
  { id: "CMP-2", title: "Blood Donation Camp", type: "Blood Donation", date: "15 Aug 2026", status: "Upcoming" },
  { id: "CMP-3", title: "Mental Wellness Workshop", type: "Wellness Program", date: "10 Jul 2026", status: "Completed" },
  { id: "CMP-4", title: "Hygiene Awareness Session", type: "Awareness", date: "02 Jul 2026", status: "Completed" },
];

// ---- Reports & analytics ----
export const PATIENT_STATS = [
  { month: "Mar", patients: 38 }, { month: "Apr", patients: 42 }, { month: "May", patients: 35 },
  { month: "Jun", patients: 51 }, { month: "Jul", patients: 46 },
];
export const DISEASE_TRENDS = [
  { name: "Viral Fever", count: 18 }, { name: "Common Cold", count: 14 }, { name: "Sprains/Injuries", count: 9 }, { name: "Allergies", count: 6 },
];
export const MEDICINE_USAGE = [
  { name: "Paracetamol", count: 62 }, { name: "Ibuprofen", count: 28 }, { name: "Cetirizine", count: 19 }, { name: "ORS", count: 15 },
];

// ---- Notifications ----
export interface MOPortalNotification { id: string; title: string; body: string; time: string; read: boolean; category: "Appointment" | "Expiry" | "Emergency" }
export const MO_NOTIFICATIONS: MOPortalNotification[] = [
  { id: "N1", title: "Appointment reminder", body: "Aarav Mehta at 09:30 AM today", time: "1 hour ago", read: false, category: "Appointment" },
  { id: "N2", title: "Medicine expiry alert", body: "Cetirizine 10mg expires in 45 days", time: "3 hours ago", read: false, category: "Expiry" },
  { id: "N3", title: "Emergency alert resolved", body: "SOS from Rohan Gupta marked resolved", time: "Yesterday", read: true, category: "Emergency" },
];
