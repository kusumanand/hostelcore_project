export type Role =
  | "super_admin"
  | "admin"
  | "warden"
  | "accountant"
  | "hr"
  | "staff_manager"
  | "store_manager"
  | "mess_manager"
  | "security_guard"
  | "medical_officer"
  | "librarian"
  | "receptionist"
  | "student"
  | "parent";

export const ROLES: Role[] = [
  "super_admin",
  "admin",
  "warden",
  "accountant",
  "hr",
  "staff_manager",
  "store_manager",
  "mess_manager",
  "security_guard",
  "medical_officer",
  "librarian",
  "receptionist",
  "student",
  "parent",
];

export const ROLE_LABELS: Record<Role, string> = {
  super_admin: "Super Admin",
  admin: "Admin",
  warden: "Warden",
  accountant: "Accountant",
  hr: "HR",
  staff_manager: "Staff Manager",
  store_manager: "Store Manager",
  mess_manager: "Mess Manager",
  security_guard: "Security Guard",
  medical_officer: "Medical Officer",
  librarian: "Librarian",
  receptionist: "Receptionist",
  student: "Student",
  parent: "Parent",
};

// ---------------------------------------------------------------------------
// Module access map.
// Every top-level route segment (module slug) used anywhere in nav-items.tsx
// or the app router must be listed here. A module NOT listed here is treated
// as restricted (nobody but Super Admin can open it) — see canAccessModule.
// ---------------------------------------------------------------------------
export const MODULE_ACCESS: Record<string, Role[]> = {
  // Accessible to every authenticated role
  dashboard: ROLES,

  // Admin Portal
  "admin-portal": ["super_admin", "admin"],

  // Warden Portal
  "warden-portal": ["warden"],

  // Accountant Portal
  "accountant-portal": ["accountant"],

  // HR Portal
  "hr-portal": ["hr"],

  // Staff Manager Portal
  "staff-manager-portal": ["staff_manager"],

  // Store Manager Portal
  "store-manager-portal": ["store_manager"],

  // Mess Portal
  "mess-portal": ["mess_manager"],

  // Security Portal
  "security-portal": ["security_guard"],

  // Medical Officer Portal
  "medical-portal": ["medical_officer"],

  // Library Portal
  "library-portal": ["librarian"],

  // Receptionist Portal
  "receptionist-portal": ["receptionist"],

  // Student Portal
  "student-portal": ["student"],

  // Parent Portal
  "parent-portal": ["parent"],

  // Health
  "health-wellness": ["super_admin", "admin"],
  health: ["super_admin", "admin"],

  // Reports & Analytics
  reports: ["super_admin", "admin"],
  "reports-analytics": ["super_admin", "admin"],

  // Finance
  finance: ["super_admin", "admin"],
  fees: ["super_admin", "admin"],
  expenses: ["super_admin", "admin"],
  payroll: ["super_admin", "admin"],
  "finance-reports": ["super_admin", "admin"],
  "profit-loss": ["super_admin", "admin"],

  // HR / Staff
  staff: ["super_admin", "admin"],
  hr: ["super_admin", "admin"],
  attendance: ["super_admin", "admin"],
  "employee-self-service": ["super_admin", "admin"],
  "staff-ops": ["super_admin", "admin"],
  "recruitment-management": ["super_admin", "admin"],
  "roles-permissions": ["super_admin", "admin"],

  // Operations
  ops: ["super_admin", "admin"],
  complaints: ["super_admin", "admin"],
  maintenance: ["super_admin", "admin"],
  inventory: ["super_admin", "admin"],
  "fine-management": ["super_admin", "admin"],
  "issue-return": ["super_admin", "admin"],
  books: ["super_admin", "admin"],
  library: ["super_admin", "admin"],
  reservations: ["super_admin", "admin"],

  // Security
  visitors: ["super_admin", "admin"],
  "gate-entry": ["super_admin", "admin"],
  "gate-pass": ["super_admin", "admin"],
  "cctv-logs": ["super_admin", "admin"],
  "cctv-integration": ["super_admin", "admin"],
  biometric: ["super_admin", "admin"],

  // Mess
  mess: ["super_admin", "admin"],

  // Hostel / Rooms
  hostel: ["admin", "super_admin"],
  rooms: ["admin", "super_admin"],
  beds: ["admin", "super_admin"],
  floors: ["admin", "super_admin"],
  buildings: ["admin", "super_admin"],
  "room-allocation": ["admin", "super_admin"],
  residents: ["admin", "super_admin"],
  parents: ["admin", "super_admin"],
  admissions: ["admin", "super_admin"],

  // Student services
  assignments: ["super_admin", "admin"],
  events: ["super_admin", "admin"],
  "study-room": ["super_admin", "admin"],
  "learning-portal": ["super_admin", "admin"],

  // Transport
  transport: ["admin", "super_admin"],

  // Settings / System
  settings: ["super_admin"],
  "system-settings": ["super_admin"],
  automations: ["super_admin", "admin"],
  "ai-modules": ["super_admin", "admin"],
  whatsapp: ["super_admin", "admin"],
  secure: ["super_admin", "admin"],
};

export function moduleSlugFromPath(pathname: string): string {
  return pathname.split("/").filter(Boolean)[0] ?? "";
}

export const PERSONAL_RECORD_ROLES: Role[] = ["student", "parent"];

export function isPersonalRecordRole(role: Role): boolean {
  return PERSONAL_RECORD_ROLES.includes(role);
}

export function canAccessModule(role: Role, moduleSlug: string): boolean {
  const allowed = MODULE_ACCESS[moduleSlug];
  if (!allowed) return false;
  return allowed.includes(role);
}

export function canAccessPath(role: Role, pathname: string): boolean {
  return canAccessModule(role, moduleSlugFromPath(pathname));
}

export function allowedModulesForRole(role: Role): string[] {
  return Object.entries(MODULE_ACCESS)
    .filter(([, roles]) => roles.includes(role))
    .map(([slug]) => slug);
}

// ---------------------------------------------------------------------------
// Where each role lands right after login. Roles with a dedicated,
// independent portal go straight there; roles without one yet fall back to
// the shared /dashboard (which renders their DASHBOARD_BY_ROLE component).
// ---------------------------------------------------------------------------
export const LANDING_ROUTE_BY_ROLE: Record<Role, string> = {
  super_admin: "/admin-portal",
  admin: "/admin-portal",
  warden: "/warden-portal",
  accountant: "/accountant-portal",
  hr: "/hr-portal",
  staff_manager: "/staff-manager-portal",
  store_manager: "/store-manager-portal",
  mess_manager: "/mess-portal",
  security_guard: "/security-portal",
  medical_officer: "/medical-portal",
  librarian: "/library-portal",
  receptionist: "/receptionist-portal",
  student: "/student-portal",
  parent: "/parent-portal",
};

export function landingRouteForRole(role: Role): string {
  return LANDING_ROUTE_BY_ROLE[role] ?? "/dashboard";
}