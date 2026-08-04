"use client";

import { use } from "react";
import {
  Users2,
  Wrench,
  KeyRound,
  Wallet2,
  Contact2,
  GraduationCap as GradIcon,
  Smile as SmileIcon,
  BookOpenCheck as LibIcon,
  Siren,
  Soup,
  Boxes as BoxesIcon,
  Stethoscope,
  Hammer,
  Building2,
  Shield,
  ClipboardList,
  Package,
  HeartPulse,
  type LucideIcon,
} from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

interface HubMeta {
  label: string;
  icon: LucideIcon;
  description: string;
}

const HUB_META: Record<string, HubMeta> = {
  hr: {
    label: "HR Manager",
    icon: Users2,
    description: "Complete human resources management including employee records, attendance, payroll, leave management, performance reviews, training programs, and loan/advance processing.",
  },
  ops: {
    label: "Operations Manager",
    icon: Wrench,
    description: "Streamline daily operations including complaint management, mess operations, inventory tracking, library management, and health & wellness records.",
  },
  warden: {
    label: "Warden Manager",
    icon: KeyRound,
    description: "Oversee hostel discipline, room allocations, resident welfare, security protocols, and daily administrative tasks across all blocks.",
  },
  accountant: {
    label: "Finance & Accounts",
    icon: Wallet2,
    description: "Manage hostel finances including fee collection, payroll processing, expense tracking, budget planning, GST billing, and financial reporting.",
  },
  receptionist: {
    label: "Front Office",
    icon: Contact2,
    description: "Handle visitor registration, guest room bookings, courier management, and front desk operations for the hostel.",
  },
  student: {
    label: "Student",
    icon: GradIcon,
    description: "Student portal for accessing assignments, study rooms, events, learning resources, and personal academic information.",
  },
  parent: {
    label: "Parent",
    icon: SmileIcon,
    description: "Parent portal for monitoring student progress, attendance records, fee status, and communication with hostel administration.",
  },
  librarian: {
    label: "Librarian",
    icon: LibIcon,
    description: "Manage library resources including book inventory, issue/return tracking, fine management, and library reports.",
  },
  security: {
    label: "Security",
    icon: Shield,
    description: "Comprehensive security management including visitor tracking, access control, CCTV monitoring, curfew enforcement, and emergency response.",
  },
  messmgr: {
    label: "Mess Manager",
    icon: Soup,
    description: "Oversee mess operations including menu planning, meal attendance tracking, vendor management, food quality, and nutrition analysis.",
  },
  store: {
    label: "Store Manager",
    icon: Package,
    description: "Manage inventory and procurement including stock tracking, purchase orders, vendor management, and asset tracking.",
  },
  medical: {
    label: "Medical Officer",
    icon: Stethoscope,
    description: "Maintain health records, manage vaccination schedules, coordinate with hospitals, and handle medical emergencies.",
  },
  block: {
    label: "Block Warden",
    icon: Building2,
    description: "Manage individual block operations including room assignments, maintenance requests, cleaning schedules, and resident welfare.",
  },
};

const MODULE_DETAILS: Record<string, {
  hubKey: string;
  description: string;
  features?: { label: string; description: string }[];
  relatedLinks?: { label: string; href: string; icon: LucideIcon; description: string }[];
  stats?: { label: string; value: string; delta: string }[];
}> = {
  // Finance & Accounting
  "fee-collection": {
    hubKey: "accountant",
    description: "Collect and manage hostel fees including tuition, mess, and accommodation charges with multiple payment options.",
    features: [
      { label: "Online Payments", description: "Accept payments via UPI, cards, and net banking" },
      { label: "Fee Tracking", description: "Real-time tracking of paid and pending fees" },
      { label: "Receipt Generation", description: "Auto-generate payment receipts and invoices" },
      { label: "Overdue Management", description: "Automated reminders for pending fee payments" },
    ],
    stats: [{ label: "Total Collection", value: "₹12.5L", delta: "This month" }, { label: "Pending", value: "₹2.3L", delta: "Overdue" }],
  },
  "fee-reports": {
    hubKey: "accountant",
    description: "Generate and analyze comprehensive fee collection reports, payment trends, and defaulter analytics.",
    features: [
      { label: "Collection Reports", description: "Daily, weekly, and monthly collection summaries" },
      { label: "Defaulter Reports", description: "Identify and track defaulting residents" },
      { label: "Trend Analysis", description: "Visualize fee collection patterns over time" },
    ],
  },

  // Mess Management
  "menu-planning": {
    hubKey: "messmgr",
    description: "Plan and manage daily and weekly menus with nutritional information and dietary preferences.",
    features: [
      { label: "Weekly Menu", description: "Plan breakfast, lunch, snacks, and dinner menus" },
      { label: "Dietary Options", description: "Support for vegetarian, Jain, and special diets" },
      { label: "Nutrition Info", description: "Display calorie and nutritional information" },
    ],
  },
  "food-wastage": {
    hubKey: "messmgr",
    description: "Track and minimize food wastage through data-driven analysis and portion control.",
    features: [
      { label: "Waste Tracking", description: "Log and measure daily food wastage" },
      { label: "Cost Analysis", description: "Calculate financial impact of wastage" },
      { label: "Reduction Tips", description: "AI-powered suggestions to reduce wastage" },
    ],
  },
  "food-rating": {
    hubKey: "messmgr",
    description: "Collect and analyze resident feedback on food quality, variety, and service.",
    features: [
      { label: "Daily Ratings", description: "Rate meals and provide specific feedback" },
      { label: "Trend Analysis", description: "Track satisfaction scores over time" },
      { label: "Action Items", description: "Address recurring complaints and suggestions" },
    ],
  },

  // Security
  "visitor-registration": {
    hubKey: "security",
    description: "Register and manage visitor entries with photo capture, ID verification, and purpose tracking.",
    features: [
      { label: "Check-in/out", description: "Digital visitor log with timestamps" },
      { label: "Photo Capture", description: "Take visitor photos at the gate" },
      { label: "Pre-approval", description: "Residents can pre-approve visitors" },
    ],
  },
  "sos-alert": {
    hubKey: "security",
    description: "Emergency alert system that notifies security and relevant authorities instantly.",
    features: [
      { label: "One-tap Alert", description: "Instant emergency notification" },
      { label: "Location Sharing", description: "Share exact location with responders" },
      { label: "Auto-escalation", description: "Escalate if no response within time limit" },
    ],
  },
  "curfew-monitoring": {
    hubKey: "security",
    description: "Monitor and enforce hostel curfew timings with automated check-in and exception logging.",
    features: [
      { label: "Curfew Check", description: "Auto-check residents after curfew time" },
      { label: "Exception Log", description: "Log approved late entries and permissions" },
      { label: "Reports", description: "Monthly curfew compliance reports" },
    ],
  },

  // Maintenance
  "room-maintenance": {
    hubKey: "ops",
    description: "Log, track, and resolve room maintenance requests from residents efficiently.",
    features: [
      { label: "Request Logging", description: "Residents can submit maintenance requests" },
      { label: "Priority Assignment", description: "Auto-prioritize based on urgency" },
      { label: "Status Tracking", description: "Real-time updates on request resolution" },
    ],
    relatedLinks: [
      { label: "Maintenance Dashboard", href: "/maintenance", icon: Wrench, description: "View all maintenance requests" },
      { label: "Cleaning Schedule", href: "/hostel/cleaning-schedule", icon: Siren, description: "View cleaning schedules" },
    ],
  },
  "cleaning-schedule": {
    hubKey: "ops",
    description: "Schedule and track cleaning activities across rooms, hallways, restrooms, and common areas.",
    features: [
      { label: "Cleaning Roster", description: "Assign cleaning staff to specific areas" },
      { label: "Quality Checks", description: "Inspect and sign off on completed cleaning" },
      { label: "Supply Tracking", description: "Monitor cleaning supplies inventory" },
    ],
    relatedLinks: [
      { label: "Housekeeping", href: "/staff-ops/housekeeping", icon: Siren, description: "Manage housekeeping staff" },
      { label: "Laundry", href: "/staff-ops/laundry-management", icon: BoxesIcon, description: "Laundry management" },
    ],
  },

  // Student Services
  "study-room": {
    hubKey: "student",
    description: "Book and manage study room slots with real-time availability and time tracking.",
    features: [
      { label: "Slot Booking", description: "Reserve study tables in advance" },
      { label: "Time Tracking", description: "Monitor study hours and patterns" },
      { label: "Noise Monitoring", description: "Ensure quiet zone compliance" },
    ],
  },
  assignments: {
    hubKey: "student",
    description: "Submit and track assignments with deadlines, grades, and instructor feedback.",
    features: [
      { label: "Online Submission", description: "Upload assignments digitally" },
      { label: "Grading", description: "View grades and feedback from instructors" },
      { label: "Deadline Alerts", description: "Get reminders for upcoming deadlines" },
    ],
  },
  events: {
    hubKey: "student",
    description: "Discover and register for hostel events, workshops, and recreational activities.",
    features: [
      { label: "Event Calendar", description: "Browse upcoming events and activities" },
      { label: "Registration", description: "Register for events with one click" },
      { label: "Notifications", description: "Get event reminders and updates" },
    ],
  },

  // Library
  "book-management": {
    hubKey: "librarian",
    description: "Manage book inventory, cataloging, and digital book records for the hostel library.",
    features: [
      { label: "Book Catalog", description: "Search and browse available books" },
      { label: "Add Books", description: "Add new books to the library inventory" },
      { label: "Category Management", description: "Organize books by genre and subject" },
    ],
  },
  "issue-return": {
    hubKey: "librarian",
    description: "Handle book checkouts, returns, renewals, and overdue tracking with fine calculation.",
    features: [
      { label: "Issue Books", description: "Checkout books to students and staff" },
      { label: "Return Processing", description: "Process book returns and condition checks" },
      { label: "Overdue Fines", description: "Auto-calculate and charge late fees" },
    ],
  },
  "fine-management": {
    hubKey: "librarian",
    description: "Manage library fines, late fees, and lost book charges with automated calculation.",
    features: [
      { label: "Fine Calculation", description: "Auto-calculate late return fines" },
      { label: "Payment Tracking", description: "Track fine payments and waivers" },
      { label: "Reports", description: "Generate fine collection reports" },
    ],
  },

  // Health & Wellness
  "medical-records": {
    hubKey: "medical",
    description: "Maintain confidential health records, medical history, and allergy information for all residents.",
    features: [
      { label: "Health Profile", description: "Complete medical history for each resident" },
      { label: "Allergy Alerts", description: "Flag allergies and medical conditions" },
      { label: "Visit Log", description: "Track visits to the medical room" },
    ],
  },
  vaccination: {
    hubKey: "medical",
    description: "Track and manage vaccination schedules with automated reminders for upcoming doses.",
    features: [
      { label: "Vaccination Records", description: "Maintain vaccination history" },
      { label: "Schedule Reminders", description: "Auto-notify for upcoming doses" },
      { label: "Certificates", description: "Upload and manage vaccination certificates" },
    ],
  },
  "medicine-reminder": {
    hubKey: "medical",
    description: "Set and manage medication reminders for residents with chronic conditions or ongoing treatments.",
    features: [
      { label: "Medication Schedule", description: "Create dosage schedules for residents" },
      { label: "Push Notifications", description: "Get reminded when medication is due" },
      { label: "Dosage Tracking", description: "Track medication adherence and compliance" },
    ],
  },
  emergencies: {
    hubKey: "medical",
    description: "Handle medical emergencies with quick access to resident health records and hospital contacts.",
    features: [
      { label: "Emergency Contacts", description: "Quick dial to nearby hospitals" },
      { label: "Health Records", description: "Instant access to resident medical history" },
      { label: "Incident Log", description: "Record and track emergency incidents" },
    ],
  },
  "hospital-tieups": {
    hubKey: "medical",
    description: "Manage partnerships with hospitals and clinics for resident healthcare needs.",
    features: [
      { label: "Hospital Directory", description: "Maintain list of partnered hospitals" },
      { label: "Service Agreements", description: "Track contracts and service levels" },
      { label: "Referral Process", description: "Manage patient referrals and follow-ups" },
    ],
  },

  // Inventory & Assets
  "asset-tracking": {
    hubKey: "store",
    description: "Track hostel assets including furniture, equipment, and fixtures across all blocks.",
    features: [
      { label: "Asset Register", description: "Complete inventory of all hostel assets" },
      { label: "QR Tagging", description: "Quick asset lookup via QR codes" },
      { label: "Depreciation", description: "Track asset depreciation over time" },
    ],
  },
  "purchase-orders": {
    hubKey: "store",
    description: "Create and manage purchase orders for inventory and supplies procurement.",
    features: [
      { label: "PO Creation", description: "Generate purchase orders with approval workflow" },
      { label: "Vendor Selection", description: "Choose from registered vendors" },
      { label: "Delivery Tracking", description: "Track order delivery and fulfillment" },
    ],
  },
  "vendor-management": {
    hubKey: "store",
    description: "Manage vendor relationships, contracts, and performance evaluations.",
    features: [
      { label: "Vendor Directory", description: "Maintain vendor contact information" },
      { label: "Performance Rating", description: "Rate vendor quality and reliability" },
      { label: "Contract Management", description: "Track vendor contracts and renewals" },
    ],
  },
  "stock-alerts": {
    hubKey: "store",
    description: "Monitor inventory levels and receive alerts when stock reaches reorder points.",
    features: [
      { label: "Low Stock Alerts", description: "Get notified when items need reordering" },
      { label: "Auto Reorder", description: "Automatically generate reorder requests" },
      { label: "Stock History", description: "View historical stock usage patterns" },
    ],
  },

  // Operations - Complaints
  "complaint-ticket": {
    hubKey: "ops",
    description: "Log and track resident complaints with priority assignment and resolution tracking.",
    features: [
      { label: "Submit Complaint", description: "Residents can submit complaints digitally" },
      { label: "Priority Levels", description: "Urgent, High, Medium, Low priority assignment" },
      { label: "Resolution SLA", description: "Track resolution times against SLAs" },
    ],
    relatedLinks: [
      { label: "All Complaints", href: "/complaints", icon: ClipboardList, description: "View complaint dashboard" },
      { label: "Service Requests", href: "/ops/service-requests", icon: Wrench, description: "View service requests" },
    ],
  },
  "service-requests": {
    hubKey: "ops",
    description: "Manage resident service requests including room service, maintenance, and other facility requests.",
    features: [
      { label: "Request Categories", description: "Categorize requests by service type" },
      { label: "Staff Assignment", description: "Assign requests to relevant staff" },
      { label: "Completion Tracking", description: "Track request completion status" },
    ],
  },

  // Mess - Additional
  "vendor-purchase": {
    hubKey: "messmgr",
    description: "Manage grocery and supply purchases from vendors for mess operations.",
    features: [
      { label: "Purchase Orders", description: "Create and manage supply orders" },
      { label: "Vendor Selection", description: "Compare and select suppliers" },
      { label: "Delivery Schedule", description: "Coordinate delivery timings" },
    ],
  },
  "vendor-billing": {
    hubKey: "messmgr",
    description: "Process and track vendor invoices and payments for mess supplies.",
    features: [
      { label: "Invoice Processing", description: "Record and verify vendor invoices" },
      { label: "Payment Tracking", description: "Track payment due dates and history" },
      { label: "Reconciliation", description: "Match invoices with deliveries" },
    ],
  },

  // Finance - Additional
  installment: {
    hubKey: "accountant",
    description: "Manage fee installment plans for residents who opt for deferred payment options.",
    features: [
      { label: "Plan Creation", description: "Create customized installment plans" },
      { label: "Payment Schedule", description: "Track installment due dates" },
      { label: "Late Fee", description: "Auto-calculate late payment fees" },
    ],
  },
  "late-fine": {
    hubKey: "accountant",
    description: "Configure and manage late fee policies for delayed fee payments.",
    features: [
      { label: "Fine Rules", description: "Configure late fee calculation rules" },
      { label: "Auto Calculation", description: "Auto-apply fines to overdue accounts" },
      { label: "Waivers", description: "Process fine waivers and adjustments" },
    ],
  },
  scholarships: {
    hubKey: "accountant",
    description: "Manage scholarship disbursements and track fund allocations for eligible residents.",
    features: [
      { label: "Scholarship Registry", description: "Maintain scholarship recipient records" },
      { label: "Disbursement", description: "Process scholarship fund releases" },
      { label: "Compliance", description: "Track scholarship utilization and reporting" },
    ],
  },
  "security-deposit": {
    hubKey: "accountant",
    description: "Manage security deposit collections, refunds, and deductions for resident rooms.",
    features: [
      { label: "Deposit Collection", description: "Track security deposit receipts" },
      { label: "Deduction Rules", description: "Configure allowable deduction policies" },
      { label: "Refund Processing", description: "Process deposit refunds at checkout" },
    ],
  },
  "auto-reminder": {
    hubKey: "accountant",
    description: "Configure and manage automated fee reminder notifications for residents with pending dues.",
    features: [
      { label: "Automated Schedules", description: "Set recurring reminder schedules" },
      { label: "Custom Templates", description: "Create reminder message templates" },
      { label: "Multi-Channel", description: "Send via WhatsApp, email, and SMS" },
    ],
  },
  "refund-management": {
    hubKey: "accountant",
    description: "Process and track fee refunds, adjustments, and reversals for residents.",
    features: [
      { label: "Refund Requests", description: "Manage refund request submissions" },
      { label: "Approval Workflow", description: "Multi-level refund approval process" },
      { label: "Payment Processing", description: "Process refunds via bank transfer or UPI" },
    ],
  },

  // Security - Additional
  "face-attendance": {
    hubKey: "security",
    description: "Biometric face recognition based attendance system for residents and staff.",
    features: [
      { label: "Face Registration", description: "Register faces for quick recognition" },
      { label: "Auto Marking", description: "Auto-mark attendance on face scan" },
      { label: "Report Generation", description: "Generate attendance reports" },
    ],
  },
  "geo-fencing": {
    hubKey: "security",
    description: "Create virtual perimeters and receive alerts when residents enter or leave designated areas.",
    features: [
      { label: "Zone Creation", description: "Define virtual boundaries on map" },
      { label: "Entry/Exit Alerts", description: "Real-time alerts for boundary crossings" },
      { label: "Movement Reports", description: "Track movement patterns and history" },
    ],
  },
  "night-roll-call": {
    hubKey: "security",
    description: "Conduct automated nightly roll calls to ensure all residents are present after curfew.",
    features: [
      { label: "Auto Check", description: "Automated roll call at designated time" },
      { label: "Missing Alerts", description: "Alert for unaccounted residents" },
      { label: "Exception Logging", description: "Log pre-approved absences" },
    ],
  },
  "visitor-blacklist": {
    hubKey: "security",
    description: "Maintain a blacklist of visitors restricted from entering the hostel premises.",
    features: [
      { label: "Blacklist Management", description: "Add and remove blacklisted individuals" },
      { label: "Auto Alert", description: "Instant alert when blacklisted person arrives" },
      { label: "Incident History", description: "Track incidents related to blacklisted entries" },
    ],
  },
  "vehicle-entry": {
    hubKey: "security",
    description: "Register and track vehicle entries with license plate recognition and parking management.",
    features: [
      { label: "Vehicle Registration", description: "Register resident and visitor vehicles" },
      { label: "Entry/Exit Log", description: "Automatic vehicle entry and exit logging" },
      { label: "Parking Management", description: "Allocate and track parking slots" },
    ],
  },
  "courier-management": {
    hubKey: "security",
    description: "Log and manage incoming and outgoing couriers with resident notification system.",
    features: [
      { label: "Courier Logging", description: "Record all incoming packages" },
      { label: "Pickup Notification", description: "Notify residents of received couriers" },
      { label: "Delivery Tracking", description: "Track courier pickup and delivery status" },
    ],
  },
};

function humanize(slug: string) {
  return slug
    .split("-")
    .map((w) => (w.length ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

export default function HubFeaturePage({
  params,
}: {
  params: Promise<{ hub: string; slug: string }>;
}) {
  const { hub, slug } = use(params);
  const meta = HUB_META[hub] ?? { label: humanize(hub), icon: Hammer, description: `Manage and track ${humanize(hub).toLowerCase()} operations here.` };
  const Icon = meta.icon;
  const title = humanize(slug);

  // Look up module details
  const details = MODULE_DETAILS[slug];

  // Build features for the module page
  const features = details?.features?.map((f) => ({
    label: f.label,
    description: f.description,
    icon: <Icon size={18} />,
  }));

  // Build quick links to related pages
  const relatedLinks = details?.relatedLinks?.map((l) => ({
    label: l.label,
    href: l.href,
    icon: <l.icon size={16} />,
    description: l.description,
  }));

  // Build stats
  const stats = details?.stats?.map((s) => ({
    label: s.label,
    value: s.value,
    delta: s.delta,
    icon: <ClipboardList size={18} />,
    color: "#4338CA",
    bgColor: "#EEF0FD",
  }));

  return (
    <ModulePage
      title={title}
      description={details?.description ?? `Part of the ${meta.label} workspace. Manage and track ${title.toLowerCase()} here.`}
      icon={<Icon size={22} />}
      underConstruction={false}
      quickLinks={relatedLinks}
      stats={stats}
      features={features}
    />
  );
}