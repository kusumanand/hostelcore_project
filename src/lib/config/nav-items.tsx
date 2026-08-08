import {
  LayoutDashboard,
  Users,
  Building2,
  Wallet,
  ClipboardList,
  Fingerprint,
  HeartPulse,
  GraduationCap,
  Smile,
  MessageCircle,
  BarChart3,
  Settings,
  Wrench,
  Boxes,
  Package,
  ClipboardPlus,
  KeyRound,
  CalendarClock,
  Contact2,
  Siren,
  Bell,
  Wallet2,
  Banknote,
  Stethoscope,
  ShieldCheck,
  HardHat,
RefreshCcw,
  Soup,
  UserCircle2,
  BookOpen,
  FileText,
  Pill,
  Megaphone,
  type LucideIcon,
} from "lucide-react";

import { MODULE_ACCESS, moduleSlugFromPath, type Role } from "./roles";

export interface NavChild {
  label: string;
  href: string;
  icon?: LucideIcon;
  section?: string;
  children?: NavChild[];
}

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  roles?: Role[];
  children?: NavChild[];
}

function slugify(label: string): string {
  return label
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-+|-+$)/g, "");
}

type LeafSpec = string | [string, string];

function group(label: string, hub: string, items: (LeafSpec | NavChild)[]): NavChild {
  return {
    label,
    href: `/group/${hub}`,
    children: items.map((it) => {
      if (typeof it === "string") {
        return { label: it, href: `/${hub}/${slugify(it)}` };
      }
      if (Array.isArray(it)) {
        const [lbl, href] = it;
        return { label: lbl, href };
      }
      return it;
    }),
  };
}

// ---------------------------------------------------------------------------
// Super Admin navigation (full system access)
// ---------------------------------------------------------------------------
export const navItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, roles: ["super_admin", "admin"] },

  // 1. People Management --------------------------------------------------
 {
  label: "People Management",
  href: "/group/people-management",
  icon: Users,
  roles: ["super_admin", "admin"],
  children: [
    {
      label: "Admissions",
      href: "/admissions",
    },

    {
      label: "Residents",
      href: "/residents",
      children: [
        {
          label: "Resident Profile",
          href: "/residents",
        },
        {
          label: "Hostel Agreement",
          href: "/residents/hostel-agreement",
        },
      ],
    },

    {
      label: "Staff",
      href: "/group/people-staff",
      children: [
        group("HR & Payroll", "people-staff-hr", [
          group("HR Management", "people-staff-management",[
          ["Employee Management", "/staff"],
          ["Recruitment Management", "/recruitment-management"],
          ["Employee Self Service", "/employee-self-service"],
          ["Role Management", "/roles-permissions"],
          ["Attendance", "/attendance"],
          ["Shift Management", "/hr/shift-management"],
          ["Shift Calendar", "/hr/shift-calendar"],
          ["Leave Management", "/hr/leave-management"],
          ["Training Management", "/hr/training-management"],
          ["Performance Review", "/hr/performance-review"],
        ]),

        group("Payroll Management", "finance-payroll", [
          ["Payroll", "/payroll"],
          ["Salary Slips", "/hr/salary-slips"],
          ["Payroll Approval", "/hr/payroll-approval"],
          ["Loan & Advance", "/hr/loan-advance"],
        ]),

        group("HR Analytics", "reports-analytics", [
          ["HR Analytics", "/hr/analytics"],
        ]),
      ]),

        group("Staff Operations", "people-staff-ops", [
          ["Task Assignment", "/staff-ops/task-assignment"],
          ["Cleaning Management", "/staff-ops/cleaning-management"],
          ["Laundry Management", "/staff-ops/laundry-management"],
          ["Maintenance Management", "/maintenance"],
          ["Housekeeping", "/staff-ops/housekeeping"],
          ["Shift Allocation", "/staff-ops/shift-allocation"],
          ["Daily Work Reports", "/staff-ops/daily-work-reports"],
        ]),
      ],
    },

    group("Parents / Guardians", "people-parents", [
      ["Parent Directory", "/parents/parents-directory"],
      ["Student Monitoring", "/parents/student-monitoring"],
      ["Live Attendance", "/parents/live-attendance"],
      ["Live Fee Status", "/parents/live-fee-status"],
      ["Approval Requests", "/parents/approval-requests"],
      ["Parent Communication", "/parents/parent-communication"],
      ["Parent Feedack", "/parents/parent-feedback"],
      ["Monthly Reports", "/parents/monthly-reports"],
    ]),
  ],
},

// 2. Hostel Management ---------------------------------------------------
  {
    label: "Hostel Management",
    href: "/group/hostel-management",
    icon: Building2,
    roles: ["super_admin", "admin"],
    children: [
      group("Building Management", "hostel-buildings", [
        ["Block Management", "/buildings"],
        ["Floor Management", "/floors"],
      ]),
      group("Rooms", "hostel-rooms", [
        ["Room Management", "/rooms"],
        ["Room Allocation", "/room-allocation"],
        ["Room Transfer", "/hostel/room-transfer"],
        ["Guest Room Booking", "/hostel/guest-room-booking"],
        ["Vacancy Tracking", "/hostel/vacancy-tracking"],
        ["Smart Allocation", "/hostel/smart-allocation"],
      ]),
      group("Beds", "hostel-beds", [
        ["Bed Allocation", "/beds"],
        ["Bed Availability", "/hostel/bed-availability"],
      ]),
      group("Maintenance", "hostel-maintenance", [
        ["Room Maintenance", "/maintenance"],
        ["Cleaning Schedule", "/hostel/cleaning-schedule"],
        ["Electricity Reading", "/hostel/electricity-reading"],
        ["Damage History", "/hostel/damage-history"],
        ["Preventive Maintenance", "/hostel/preventive-maintenance"],
        ["AMC Tracking", "/ops/amc-tracking"],
        ["Vendor Assignment", "/hostel/vendor-assignment"],
      ]),
    ],
  },

  // 3. Finance Management ---------------------------------------------------
  {
    label: "Finance Management",
    href: "/group/finance-management",
    icon: Wallet,
    roles: ["super_admin", "admin"],
    children: [
      group("Fees", "finance-fees", [
        ["Fee Collection", "/fees"],
        ["Installments", "/finance/installments"],
        ["Security Deposit", "/finance/security-deposit"],
        ["Scholarships", "/finance/scholarships"],
        ["Late Fine", "/finance/late-fine"],
        ["Auto Reminder", "/finance/auto-reminder"],
        ["Refund Management", "/finance/refund-management"],
      ]),
      group("Expenses", "finance-expenses", [
        ["Expense Management", "/expenses"],
        ["Budget Planning", "/finance/budget-planning"],
      ]),
      group("Payroll", "finance-payroll", [
        ["Employee Payroll", "/payroll"],
        ["Salary Processing", "/finance/salary-processing"],
        ["Salary Reports", "/finance/salary-reports"],
      ]),
      group("Reports", "finance-reporting", [
        ["GST Billing", "/finance/gst-billing"],
        ["Profit & Loss", "/finance/profit-loss"],
        ["Balance Sheet", "/finance-reports/balance-sheet"],
        ["Revenue Analytics", "/finance-reports/revenue-analytics"],
        ["Financial Reports", "/finance-reports/financial-reports"],
      ]),
    ],
  },

  // 4. Operations -----------------------------------------------------------
  {
    label: "Operations",
    href: "/group/operations",
    icon: ClipboardList,
    roles: ["super_admin", "admin"],
    children: [
      group("Complaint & Helpdesk", "operations-complaints", [
        ["Complaint Ticket", "/complaints"],
        ["Photo Upload", "/ops/photo-upload"],
        ["Voice Complaint", "/ops/voice-complaint"],
        ["Ticket Priority", "/ops/ticket-priority"],
        ["Ticket Timeline", "/ops/ticket-timeline"],
        ["Escalation", "/ops/escalation"],
        ["Resolution Tracking", "/ops/resolution-tracking"],
        ["Service Requests", "/ops/service-requests"],
        ["SLA Monitoring", "/ops/sla-monitoring"],
        ["AI Resolution Suggestions", "/ops/ai-resolution"],
      ]),
      group("Mess Management", "operations-mess", [
        ["Mess Management Hub", "/mess"],
        ["Daily Menu", "/mess/daily-menu"],
        ["Booking Approval", "/mess/booking-approval"],
        ["Extra Meal Booking", "/mess/extra-meal-booking"],
        ["Diet Management", "/mess/diet-management"],
      ]),
      group("Inventory & Assets", "operations-inventory", [
        ["Asset Tracking", "/inventory"],
        ["Furniture Tracking", "/inventory/furniture"],
        ["Purchase Orders", "/inventory/purchase-orders"],
        ["Vendor Management", "/inventory/vendor-management"],
        ["Stock Alerts", "/inventory/stock-alerts"],
        ["QR Asset Tracking", "/inventory/qr-asset-tracking"],
        ["Maintenance Scheduling", "/inventory/maintenance-scheduling"],
        ["AMC Tracking", "/ops/amc-tracking"],
      ]),
      group("Library", "operations-library", [
        ["Book Management", "/books"],
        ["Book Issue & Return", "/issue-return"],
        ["Fine Management", "/fine-management"],
        ["Library Reports", "/library/reports"],
      ]),
    ],
  },

  // 4b. Health and Wellness -------------------------------------------------
  {
    label: "Health and Wellness",
    href: "/health-wellness",
    icon: HeartPulse,
    roles: ["super_admin", "admin"],
    children: [
      { label: "Health Records", href: "/health-wellness", icon: HeartPulse },
      { label: "Vaccination Records", href: "/health/vaccination", icon: HeartPulse },
      { label: "Medicine Reminder", href: "/health/medicine-reminder", icon: HeartPulse },
      { label: "Medical Emergencies", href: "/health/emergencies", icon: HeartPulse },
      { label: "Hospital Tie-Ups", href: "/health/hospital-tieups", icon: HeartPulse },
      { label: "Diet Management", href: "/mess/diet-management", icon: HeartPulse },
    ],
  },

  // 5. Security & Attendance ------------------------------------------------
  {
    label: "Security & Attendance",
    href: "/group/security-attendance",
    icon: Fingerprint,
    roles: ["super_admin", "admin"],
    children: [
      group("Attendance", "secure-attendance", [
        ["QR Attendance", "/attendance"],
        ["Face Attendance", "/secure/face-attendance"],
        ["Biometric Integration", "/biometric"],
        ["Geo Fencing", "/secure/geo-fencing"],
        ["Live Location", "/secure/live-location"],
        ["Night Roll Call", "/secure/night-roll-call"],
        ["Auto Absent", "/secure/auto-absent"],
      ]),
      group("Visitors", "secure-visitors", [
        ["Visitor Registration", "/visitors"],
        ["QR Visitor Pass", "/secure/qr-visitor-pass"],
        ["OTP Verification", "/secure/otp-verification"],
        ["Face Capture", "/secure/face-capture"],
        ["Visitor Approval", "/secure/visitor-approval"],
        ["Visitor History", "/secure/visitor-history"],
        ["Visitor Blacklist", "/secure/visitor-blacklist"],
        ["Vehicle Entry", "/secure/vehicle-entry"],
        ["Courier Management", "/secure/courier-management"],
      ]),
      group("Security", "secure-security", [
        ["Gate Pass", "/gate-pass"],
        ["Check-In / Check-Out", "/secure/check-in-out"],
        ["CCTV Integration", "/cctv-integration"],
        ["RFID Access", "/secure/rfid-access"],
        ["Curfew Monitoring", "/secure/curfew-monitoring"],
        ["SOS Alert", "/secure/sos-alert"],
        ["Device Logs", "/secure/device-logs"],
      ]),
    ],
  },

  {
    label: "Student Services",
    href: "/group/student-services",
    icon: GraduationCap,
    roles: ["super_admin", "admin"],
    children: [
      { label: "Study Room", href: "/study-room" },
      { label: "Assignments", href: "/assignments" },
      { label: "Events", href: "/events" },
      { label: "Learning Portal", href: "/learning-portal" },
    ],
  },

  { label: "Parent Portal", href: "/parent-portal", icon: Smile, roles: ["super_admin", "admin"] },

  // 7. Automations ------------------------------------------------------------
  {
    label: "Automations",
    href: "/group/automations",
    icon: MessageCircle,
    roles: ["super_admin", "admin"],
    children: [
      group("WhatsApp Automation", "automations-whatsapp", [
        ["Fee Reminder", "/automations/fee-reminder"],
        ["Attendance Alert", "/automations/attendance-alert"],
        ["Complaint Updates", "/automations/complaint-updates"],
        ["Receipt Sharing", "/automations/receipt-sharing"],
        ["Broadcast Notifications", "/automations/broadcast"],
        ["AI Chatbot", "/automations/ai-chatbot"],
      ]),
      group("AI Modules", "automations-ai", [
        ["Occupancy Prediction", "/automations/occupancy-prediction"],
        ["Revenue Forecast", "/automations/revenue-forecast"],
        ["Defaulter Prediction", "/automations/defaulter-prediction"],
        ["Maintenance Prediction", "/automations/maintenance-prediction"],
        ["AI Room Allocation", "/automations/ai-room-allocation"],
        ["AI Occupancy Optimization", "/automations/ai-occupancy-optimization"],
        ["AI Warden Assistant", "/automations/ai-warden-assistant"],
        ["AI Voice Assistant", "/automations/ai-voice-assistant"],
      ]),
    ],
  },

  // 8. Reports & Analytics -----------------------------------------------------
  {
    label: "Reports & Analytics",
    href: "/group/reports-analytics",
    icon: BarChart3,
    roles: ["super_admin", "admin"],
    children: [
      group("Operational Reports", "analytics-operational", [
        ["Admission Reports", "/reports/admission-reports"],
        ["Resident Reports", "/reports/resident-reports"],
        ["Attendance Reports", "/reports/attendance-reports"],
        ["Complaint Reports", "/reports/complaint-reports"],
        ["Visitor Reports", "/reports/visitor-reports"],
        ["Mess Reports", "/reports/mess-reports"],
        ["Inventory Reports", "/reports/inventory-reports"],
      ]),
      group("Financial Reports", "analytics-financial", [
        ["Fee Reports", "/reports/fee-reports"],
        ["Revenue Reports", "/reports/revenue-reports"],
        ["Expense Reports", "/reports/expense-reports"],
        ["Budget Reports", "/reports/budget-reports"],
        ["Payroll Reports", "/reports/payroll-reports"],
      ]),
      group("HR Reports", "analytics-hr", [
        ["Employee Reports", "/reports/employee-reports"],
        ["Leave Reports", "/reports/leave-reports"],
        ["Performance Reports", "/reports/performance-reports"],
      ]),
      group("AI Analytics", "analytics-ai", [
        ["Occupancy Analytics", "/reports/occupancy-analytics"],
        ["Revenue Analytics", "/reports/revenue-analytics"],
        ["Defaulter Analytics", "/reports/defaulter-analytics"],
        ["Predictive Insights", "/reports/predictive-insights"],
      ]),
    ],
  },

  // 9. System Settings ----------------------------------------------------------
  {
    label: "System Settings",
    href: "/group/system-settings",
    icon: Settings,
    roles: ["super_admin"],
    children: [
      group("User Management", "settings-users", [
        ["User Accounts", "/settings/user-accounts"],
        ["Role-Based Access Control", "/roles-permissions"],
        ["Permissions", "/settings/permissions"],
        ["Departments", "/settings/departments"],
      ]),
      group("Enterprise Settings", "settings-enterprise", [
        ["Multi Hostel Management", "/settings/multi-hostel"],
        ["Branch Management", "/settings/branch-management"],
        ["White Label SaaS", "/settings/white-label"],
        ["Franchise Management", "/settings/franchise"],
        ["Multi Language", "/settings/multi-language"],
        ["Multi Currency", "/settings/multi-currency"],
      ]),
      group("Integrations", "settings-integrations", [
        ["API Marketplace", "/settings/api-marketplace"],
        ["Third-Party Integrations", "/settings/integrations"],
      ]),
      group("Security", "settings-security", [
        ["Audit Logs", "/settings/audit-logs"],
        ["Session Management", "/settings/sessions"],
        ["Device Login History", "/settings/device-history"],
        ["IP Tracking", "/settings/ip-tracking"],
        ["Two Factor Authentication", "/settings/two-factor"],
      ]),
      group("Backup & Recovery", "settings-backup", [
        ["Cloud Backup", "/settings/cloud-backup"],
        ["Disaster Recovery", "/settings/disaster-recovery"],
      ]),
      group("General Settings", "settings-general", [
        ["Organization Settings", "/settings/organization"],
        ["Notification Settings", "/settings/notifications"],
        ["Email & SMS Configuration", "/settings/email-sms"],
        ["Report Builder", "/settings/report-builder"],
      ]),
    ],
  },
   {
    label: "Warden Portal",
    href: "/warden-portal",
    icon: KeyRound,
    roles: ["warden"],
    children: [
      { label: "Dashboard", href: "/warden-portal", icon: LayoutDashboard, section: "Overview" },
      { label: "Students", href: "/warden-portal/students", icon: Users, section: "Overview" },
      { label: "Accommodation", href: "/warden-portal/accommodation", icon: Building2, section: "Overview" },
      { label: "Attendance", href: "/warden-portal/attendance", icon: CalendarClock, section: "Overview" },
      { label: "Leave & Gate Pass", href: "/warden-portal/leave-gatepass", icon: CalendarClock, section: "Overview" },
      { label: "Visitors", href: "/warden-portal/visitors", icon: Contact2, section: "Overview" },
      { label: "Complaints", href: "/warden-portal/complaints", icon: ClipboardList, section: "Overview" },
      { label: "Maintenance", href: "/warden-portal/maintenance", icon: Wrench, section: "Overview" },
      { label: "Health & Emergency", href: "/warden-portal/health-emergency", icon: Siren, section: "Overview" },
      { label: "Communication", href: "/warden-portal/communication", icon: MessageCircle, section: "Overview" },
      { label: "Reports", href: "/warden-portal/reports", icon: BarChart3, section: "Overview" },
      { label: "Notifications", href: "/warden-portal/notifications", icon: Bell, section: "Overview" },
    ],
  },
  {
    label: "Accountant Portal",
    href: "/accountant-portal",
    icon: Wallet2,
    roles: ["accountant"],
    children: [
      { label: "Dashboard", href: "/accountant-portal", icon: LayoutDashboard, section: "Overview" },
      { label: "Student Fees", href: "/accountant-portal/student-fees", icon: Wallet2, section: "Overview" },
      { label: "Expenses", href: "/accountant-portal/expenses", icon: ClipboardList, section: "Overview" },
      { label: "Payroll", href: "/accountant-portal/payroll", icon: Banknote, section: "Overview" },
      { label: "Accounting", href: "/accountant-portal/accounting", icon: BarChart3, section: "Overview" },
      { label: "Budget", href: "/accountant-portal/budget", icon: Wallet2, section: "Overview" },
      { label: "Invoices", href: "/accountant-portal/invoices", icon: FileText, section: "Overview" },
      { label: "Tax Compliance", href: "/accountant-portal/tax-compliance", icon: FileText, section: "Overview" },
      { label: "Vendors", href: "/accountant-portal/vendors", icon: Contact2, section: "Overview" },
      { label: "Reports", href: "/accountant-portal/reports", icon: BarChart3, section: "Overview" },
      { label: "Notifications", href: "/accountant-portal/notifications", icon: Bell, section: "Overview" },
      { label: "Communication", href: "/accountant-portal/communication", icon: MessageCircle, section: "Overview" },
    ],
  },
  {
    label: "HR Portal",
    href: "/hr-portal",
    icon: Users,
    roles: ["hr"],
    children: [
      { label: "Dashboard", href: "/hr-portal", icon: LayoutDashboard, section: "Overview" },
      { label: "Employees", href: "/hr-portal/employees", icon: Users, section: "Overview" },
      { label: "Attendance & Leave", href: "/hr-portal/attendance-leave", icon: CalendarClock, section: "Overview" },
      { label: "Payroll", href: "/hr-portal/payroll", icon: Banknote, section: "Overview" },
      { label: "Recruitment", href: "/hr-portal/recruitment", icon: Contact2, section: "Overview" },
      { label: "Onboarding", href: "/hr-portal/onboarding", icon: ClipboardList, section: "Overview" },
      { label: "Performance", href: "/hr-portal/performance", icon: BarChart3, section: "Overview" },
      { label: "Training", href: "/hr-portal/training", icon: Stethoscope, section: "Overview" },
      { label: "Compliance", href: "/hr-portal/compliance", icon: ShieldCheck, section: "Overview" },
      { label: "Reports", href: "/hr-portal/reports", icon: BarChart3, section: "Overview" },
      { label: "Notifications", href: "/hr-portal/notifications", icon: Bell, section: "Overview" },
      { label: "Communication", href: "/hr-portal/communication", icon: MessageCircle, section: "Overview" },
    ],
  },
  {
    label: "Staff Manager Portal",
    href: "/staff-manager-portal",
    icon: HardHat,
    roles: ["staff_manager"],
    children: [
      { label: "Dashboard", href: "/staff-manager-portal", icon: LayoutDashboard, section: "Overview" },
      { label: "Staff", href: "/staff-manager-portal/staff", icon: Users, section: "Overview" },
      { label: "Attendance & Shift", href: "/staff-manager-portal/attendance-shift", icon: CalendarClock, section: "Overview" },
      { label: "Housekeeping", href: "/staff-manager-portal/housekeeping", icon: Wrench, section: "Overview" },
      { label: "Maintenance", href: "/staff-manager-portal/maintenance", icon: Wrench, section: "Overview" },
      { label: "Service Requests", href: "/staff-manager-portal/service-requests", icon: ClipboardList, section: "Overview" },
      { label: "Tasks", href: "/staff-manager-portal/tasks", icon: ClipboardList, section: "Overview" },
      { label: "Performance", href: "/staff-manager-portal/performance", icon: BarChart3, section: "Overview" },
      { label: "Reports", href: "/staff-manager-portal/reports", icon: BarChart3, section: "Overview" },
      { label: "Notifications", href: "/staff-manager-portal/notifications", icon: Bell, section: "Overview" },
      { label: "Communication", href: "/staff-manager-portal/communication", icon: MessageCircle, section: "Overview" },
    ],
  },
  {
    label: "Store Manager Portal",
    href: "/store-manager-portal",
    icon: Package,
    roles: ["store_manager"],
    children: [
      { label: "Dashboard", href: "/store-manager-portal", icon: LayoutDashboard, section: "Overview" },
      { label: "Inventory", href: "/store-manager-portal/inventory", icon: Boxes, section: "Overview" },
      { label: "Procurement", href: "/store-manager-portal/procurement", icon: Package, section: "Overview" },
      { label: "Vendors", href: "/store-manager-portal/vendors", icon: Contact2, section: "Overview" },
      { label: "Supply Requests", href: "/store-manager-portal/supply-requests", icon: ClipboardList, section: "Overview" },
      { label: "Issue / Return", href: "/store-manager-portal/issue-return", icon: RefreshCcw, section: "Overview" },
      { label: "Assets", href: "/store-manager-portal/assets", icon: Boxes, section: "Overview" },
      { label: "Warehouse", href: "/store-manager-portal/warehouse", icon: Building2, section: "Overview" },
      { label: "Reports", href: "/store-manager-portal/reports", icon: BarChart3, section: "Overview" },
      { label: "Notifications", href: "/store-manager-portal/notifications", icon: Bell, section: "Overview" },
      { label: "Communication", href: "/store-manager-portal/communication", icon: MessageCircle, section: "Overview" },
    ],
  },
  {
    label: "Mess Manager Portal",
    href: "/mess-portal",
    icon: Soup,
    roles: ["mess_manager"],
    children: [
      { label: "Dashboard", href: "/mess-portal", icon: LayoutDashboard, section: "Overview" },
      { label: "Meal Management", href: "/mess-portal/meal-management", icon: Soup, section: "Overview" },
      { label: "Meal Bookings", href: "/mess-portal/meal-bookings", icon: CalendarClock, section: "Overview" },
      { label: "Kitchen Operations", href: "/mess-portal/kitchen-operations", icon: Wrench, section: "Overview" },
      { label: "Inventory", href: "/mess-portal/inventory", icon: Boxes, section: "Overview" },
      { label: "Hygiene", href: "/mess-portal/hygiene", icon: HeartPulse, section: "Overview" },
      { label: "Feedback & Complaints", href: "/mess-portal/feedback-complaints", icon: ClipboardList, section: "Overview" },
      { label: "Assets", href: "/mess-portal/assets", icon: Boxes, section: "Overview" },
      { label: "Reports", href: "/mess-portal/reports", icon: BarChart3, section: "Overview" },
      { label: "Notifications", href: "/mess-portal/notifications", icon: Bell, section: "Overview" },
      { label: "Communication", href: "/mess-portal/communication", icon: MessageCircle, section: "Overview" },
    ],
  },
  {
    label: "Security Portal",
    href: "/security-portal",
    icon: ShieldCheck,
    roles: ["security_guard"],
    children: [
      { label: "Dashboard", href: "/security-portal", icon: LayoutDashboard, section: "Overview" },
      { label: "Visitors", href: "/security-portal/visitors", icon: Contact2, section: "Overview" },
      { label: "Gate Pass", href: "/security-portal/gate-pass", icon: CalendarClock, section: "Overview" },
      { label: "Movement", href: "/security-portal/movement", icon: Users, section: "Overview" },
      { label: "Patrol", href: "/security-portal/patrol", icon: ShieldCheck, section: "Overview" },
      { label: "Incidents", href: "/security-portal/incidents", icon: Siren, section: "Overview" },
      { label: "Emergency", href: "/security-portal/emergency", icon: Siren, section: "Overview" },
      { label: "Lost & Found", href: "/security-portal/lost-found", icon: Package, section: "Overview" },
      { label: "Reports", href: "/security-portal/reports", icon: BarChart3, section: "Overview" },
      { label: "Notifications", href: "/security-portal/notifications", icon: Bell, section: "Overview" },
      { label: "Communication", href: "/security-portal/communication", icon: MessageCircle, section: "Overview" },
      { label: "Profile", href: "/security-portal/profile", icon: UserCircle2, section: "Overview" },
    ],
  },
  {
    label: "Medical Officer Portal",
    href: "/medical-portal",
    icon: HeartPulse,
    roles: ["medical_officer"],
    children: [
      { label: "Dashboard", href: "/medical-portal", icon: LayoutDashboard, section: "Overview" },
      { label: "Student Medical Records", href: "/medical-portal/records", icon: Users, section: "Overview" },
      { label: "Appointments", href: "/medical-portal/appointments", icon: CalendarClock, section: "Overview" },
      { label: "Emergency Management", href: "/medical-portal/emergency", icon: Siren, section: "Overview" },
      { label: "Treatments", href: "/medical-portal/treatments", icon: ClipboardPlus, section: "Overview" },
      { label: "Medicine Inventory", href: "/medical-portal/inventory", icon: Pill, section: "Overview" },
      { label: "Medical Certificates", href: "/medical-portal/certificates", icon: FileText, section: "Overview" },
      { label: "Health Campaigns", href: "/medical-portal/campaigns", icon: Megaphone, section: "Overview" },
      { label: "My Requests", href: "/medical-portal/my-requests", icon: ClipboardList, section: "Overview" },
      { label: "Reports & Analytics", href: "/medical-portal/reports", icon: BarChart3, section: "Overview" },
      { label: "Notifications", href: "/medical-portal/notifications", icon: Bell, section: "Overview" },
      { label: "Communication", href: "/medical-portal/communication", icon: MessageCircle, section: "Overview" },
      { label: "Profile", href: "/medical-portal/profile", icon: UserCircle2, section: "Overview" },
    ],
  },
  {
    label: "Library Portal",
    href: "/library-portal",
    icon: BookOpen,
    roles: ["librarian"],
    children: [
      { label: "Dashboard", href: "/library-portal", icon: LayoutDashboard, section: "Overview" },
      { label: "Catalogue", href: "/library-portal/catalogue", icon: BookOpen, section: "Overview" },
      { label: "Issue / Return", href: "/library-portal/issue-return", icon: RefreshCcw, section: "Overview" },
      { label: "Inventory", href: "/library-portal/inventory", icon: Boxes, section: "Overview" },
      { label: "Digital Library", href: "/library-portal/digital-library", icon: BookOpen, section: "Overview" },
      { label: "Student Services", href: "/library-portal/student-services", icon: GraduationCap, section: "Overview" },
      { label: "My Requests", href: "/library-portal/my-requests", icon: ClipboardList, section: "Overview" },
      { label: "Reports", href: "/library-portal/reports", icon: BarChart3, section: "Overview" },
      { label: "Notifications", href: "/library-portal/notifications", icon: Bell, section: "Overview" },
      { label: "Communication", href: "/library-portal/communication", icon: MessageCircle, section: "Overview" },
      { label: "Profile", href: "/library-portal/profile", icon: UserCircle2, section: "Overview" },
    ],
  },
  {
    label: "Receptionist Portal",
    href: "/receptionist-portal",
    icon: Contact2,
    roles: ["receptionist"],
    children: [
      { label: "Dashboard", href: "/receptionist-portal", icon: LayoutDashboard, section: "Overview" },
      { label: "Admissions", href: "/receptionist-portal/admissions", icon: GraduationCap, section: "Overview" },
      { label: "Visitors", href: "/receptionist-portal/visitors", icon: Contact2, section: "Overview" },
      { label: "Check In / Out", href: "/receptionist-portal/check-in-out", icon: RefreshCcw, section: "Overview" },
      { label: "Room Coordination", href: "/receptionist-portal/room-coordination", icon: Building2, section: "Overview" },
      { label: "Inquiries", href: "/receptionist-portal/inquiries", icon: MessageCircle, section: "Overview" },
      { label: "Complaints", href: "/receptionist-portal/complaints", icon: ClipboardList, section: "Overview" },
      { label: "Documents", href: "/receptionist-portal/documents", icon: FileText, section: "Overview" },
      { label: "Reports", href: "/receptionist-portal/reports", icon: BarChart3, section: "Overview" },
      { label: "Notifications", href: "/receptionist-portal/notifications", icon: Bell, section: "Overview" },
      { label: "Communication", href: "/receptionist-portal/communication", icon: MessageCircle, section: "Overview" },
    ],
  },
  {
    label: "Student Portal",
    href: "/student-portal",
    icon: GraduationCap,
    roles: ["student"],
    children: [
      { label: "Dashboard", href: "/student-portal", icon: LayoutDashboard, section: "Overview" },
      { label: "Accommodation", href: "/student-portal/accommodation", icon: Building2, section: "Overview" },
      { label: "Attendance & Leave", href: "/student-portal/attendance-leave", icon: CalendarClock, section: "Overview" },
      { label: "Gate Pass", href: "/student-portal/gate-pass", icon: CalendarClock, section: "Overview" },
      { label: "Finance", href: "/student-portal/finance", icon: Wallet2, section: "Overview" },
      { label: "Health", href: "/student-portal/health", icon: HeartPulse, section: "Overview" },
      { label: "Mess & Laundry", href: "/student-portal/mess-laundry", icon: Soup, section: "Overview" },
      { label: "Productivity", href: "/student-portal/productivity", icon: ClipboardList, section: "Overview" },
      { label: "Requests", href: "/student-portal/requests", icon: ClipboardList, section: "Overview" },
      { label: "Documents", href: "/student-portal/documents", icon: FileText, section: "Overview" },
      { label: "Feedback", href: "/student-portal/feedback", icon: MessageCircle, section: "Overview" },
      { label: "Communication", href: "/student-portal/communication", icon: MessageCircle, section: "Overview" },
      { label: "Notifications", href: "/student-portal/notifications", icon: Bell, section: "Overview" },
      { label: "Profile", href: "/student-portal/profile", icon: UserCircle2, section: "Overview" },
    ],
  },
  {
    label: "Parent Portal",
    href: "/parent-portal",
    icon: Smile,
    roles: ["parent"],
    children: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, section: "Overview" },
      { label: "Parent Portal", href: "/parent-portal", icon: Smile, section: "Overview"}
    ],
  },
];

function canOpen(role: Role, href: string): boolean {
  // super_admin has unrestricted access to everything except the parent portal
  if (role === "super_admin") {
    return href !== "/parent-portal";
  }
  // admin has same access as super_admin except System Settings and Parent Portal
  if (role === "admin") {
    const slug = moduleSlugFromPath(href);
    if (slug === "settings" || slug === "system-settings") return false;
    return href !== "/parent-portal";
  }
  const slug = moduleSlugFromPath(href);
  const allowed = MODULE_ACCESS[slug];
  return !allowed || allowed.includes(role);
}

function filterChildren(role: Role, children: NavChild[]): NavChild[] {
  return children.reduce<NavChild[]>((acc, child) => {
    if (child.children && child.children.length > 0) {
      const nested = filterChildren(role, child.children);
      if (nested.length > 0) acc.push({ ...child, children: nested });
      return acc;
    }
    if (canOpen(role, child.href)) acc.push(child);
    return acc;
  }, []);
}

export function navItem(role: Role): NavItem[] {
  return navItems.reduce<NavItem[]>((acc, item) => {
    if (item.roles && !item.roles.includes(role)) return acc;
    if (item.children && item.children.length > 0) {
      const children = filterChildren(role, item.children);
      if (children.length > 0) acc.push({ ...item, children });
      return acc;
    }
    if (canOpen(role, item.href)) acc.push(item);
    return acc;
  }, []);
}

export function navItemsForRole(role: Role): NavItem[] {
  return navItem(role);
}