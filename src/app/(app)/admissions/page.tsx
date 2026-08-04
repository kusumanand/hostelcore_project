"use client";

import { useMemo, useState } from "react";
import {
  UserPlus,
  Search,
  Filter,
  X,
  Phone,
  Mail,
  MapPin,
  FileText,
  BadgeCheck,
  Clock,
  CheckCircle2,
  IndianRupee,
  Home,
  Calendar,
  ChevronRight,
  ListChecks,
  Workflow,
  History,
  UploadCloud,
  ShieldCheck,
  CreditCard,
  DoorOpen,
  QrCode,
  BarChart3,
  ArrowRight,
  Printer,
  AlertCircle,
  FileCheck2,
  Send,
  CheckCheck,
  Ban,
} from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";


/* Types & mock data */


type AdmissionStatus = "New" | "Under Review" | "Approved" | "Waitlisted" | "Rejected";
type KycStatus = "Pending" | "Verified" | "Rejected";
type PaymentStatus = "Unpaid" | "Partial" | "Paid";
type DocStatus = "Uploaded" | "Missing";

const WORKFLOW_STAGES = [
  "Enquiry",
  "Application Submitted",
  "Document Verification",
  "KYC Verification",
  "Payment",
  "Room Allocation",
  "Confirmed",
] as const;

interface TimelineEvent {
  stage: string;
  date: string;
  note?: string;
}

interface DocumentItem {
  name: string;
  status: DocStatus;
}

interface Admission {
  id: string;
  name: string;
  phone: string;
  email: string;
  appliedOn: string;
  roomPreference: string;
  assignedRoom?: string;
  status: AdmissionStatus;
  kyc: KycStatus;
  payment: PaymentStatus;
  amountDue: number;
  guardianName: string;
  guardianPhone: string;
  address: string;
  documents: DocumentItem[];
  workflowStage: number; // index into WORKFLOW_STAGES
  timeline: TimelineEvent[];
}

const AVAILABLE_ROOMS = ["A-101", "A-108", "A-110", "B-201", "B-206", "C-302", "C-305", "D-101"];

const INITIAL_ADMISSIONS: Admission[] = [
  {
    id: "ADM-1042",
    name: "Ankit Kumar",
    phone: "+91 98765 43210",
    email: "ankit.kumar@example.com",
    appliedOn: "18 Jul 2026",
    roomPreference: "Double Sharing · Block A",
    status: "Under Review",
    kyc: "Pending",
    payment: "Unpaid",
    amountDue: 15000,
    guardianName: "Rakesh Kumar",
    guardianPhone: "+91 98765 00001",
    address: "24, MG Road, Indore, MP",
    documents: [
      { name: "Aadhaar Card", status: "Uploaded" },
      { name: "College ID", status: "Uploaded" },
      { name: "Passport Photo", status: "Missing" },
    ],
    workflowStage: 2,
    timeline: [
      { stage: "Enquiry", date: "16 Jul 2026" },
      { stage: "Application Submitted", date: "18 Jul 2026" },
      { stage: "Document Verification", date: "19 Jul 2026", note: "Passport photo pending" },
    ],
  },
  {
    id: "ADM-1041",
    name: "Riya Shah",
    phone: "+91 91234 56780",
    email: "riya.shah@example.com",
    appliedOn: "17 Jul 2026",
    roomPreference: "Single Room · Block B",
    assignedRoom: "B-204",
    status: "Approved",
    kyc: "Verified",
    payment: "Paid",
    amountDue: 0,
    guardianName: "Meena Shah",
    guardianPhone: "+91 91234 00002",
    address: "12, Park Street, Bhopal, MP",
    documents: [
      { name: "Aadhaar Card", status: "Uploaded" },
      { name: "College ID", status: "Uploaded" },
      { name: "Passport Photo", status: "Uploaded" },
      { name: "Fee Receipt", status: "Uploaded" },
    ],
    workflowStage: 6,
    timeline: [
      { stage: "Enquiry", date: "14 Jul 2026" },
      { stage: "Application Submitted", date: "15 Jul 2026" },
      { stage: "Document Verification", date: "15 Jul 2026" },
      { stage: "KYC Verification", date: "16 Jul 2026" },
      { stage: "Payment", date: "16 Jul 2026", note: "Paid via Razorpay" },
      { stage: "Room Allocation", date: "17 Jul 2026", note: "Allocated B-204" },
      { stage: "Confirmed", date: "17 Jul 2026" },
    ],
  },
  {
    id: "ADM-1040",
    name: "Manav Verma",
    phone: "+91 99887 66554",
    email: "manav.verma@example.com",
    appliedOn: "16 Jul 2026",
    roomPreference: "Triple Sharing · Block C",
    status: "Waitlisted",
    kyc: "Verified",
    payment: "Partial",
    amountDue: 6000,
    guardianName: "Suresh Verma",
    guardianPhone: "+91 99887 00003",
    address: "9, Civil Lines, Indore, MP",
    documents: [
      { name: "Aadhaar Card", status: "Uploaded" },
      { name: "College ID", status: "Uploaded" },
    ],
    workflowStage: 4,
    timeline: [
      { stage: "Enquiry", date: "12 Jul 2026" },
      { stage: "Application Submitted", date: "13 Jul 2026" },
      { stage: "Document Verification", date: "14 Jul 2026" },
      { stage: "KYC Verification", date: "15 Jul 2026" },
      { stage: "Payment", date: "16 Jul 2026", note: "Advance paid, no vacancy yet" },
    ],
  },
  {
    id: "ADM-1039",
    name: "Priya Singh",
    phone: "+91 90909 12345",
    email: "priya.singh@example.com",
    appliedOn: "15 Jul 2026",
    roomPreference: "Double Sharing · Block A",
    assignedRoom: "A-110",
    status: "Approved",
    kyc: "Verified",
    payment: "Paid",
    amountDue: 0,
    guardianName: "Anil Singh",
    guardianPhone: "+91 90909 00004",
    address: "77, Race Course Road, Indore, MP",
    documents: [
      { name: "Aadhaar Card", status: "Uploaded" },
      { name: "College ID", status: "Uploaded" },
      { name: "Passport Photo", status: "Uploaded" },
      { name: "Fee Receipt", status: "Uploaded" },
    ],
    workflowStage: 6,
    timeline: [
      { stage: "Enquiry", date: "11 Jul 2026" },
      { stage: "Application Submitted", date: "12 Jul 2026" },
      { stage: "Document Verification", date: "12 Jul 2026" },
      { stage: "KYC Verification", date: "13 Jul 2026" },
      { stage: "Payment", date: "14 Jul 2026" },
      { stage: "Room Allocation", date: "14 Jul 2026", note: "Allocated A-110" },
      { stage: "Confirmed", date: "15 Jul 2026" },
    ],
  },
  {
    id: "ADM-1038",
    name: "Sahil Khan",
    phone: "+91 98123 45670",
    email: "sahil.khan@example.com",
    appliedOn: "14 Jul 2026",
    roomPreference: "Single Room · Block B",
    status: "Rejected",
    kyc: "Rejected",
    payment: "Unpaid",
    amountDue: 0,
    guardianName: "Imran Khan",
    guardianPhone: "+91 98123 00005",
    address: "5, Station Road, Ujjain, MP",
    documents: [{ name: "Aadhaar Card", status: "Uploaded" }],
    workflowStage: 2,
    timeline: [
      { stage: "Enquiry", date: "10 Jul 2026" },
      { stage: "Application Submitted", date: "11 Jul 2026" },
      { stage: "Document Verification", date: "14 Jul 2026", note: "Documents invalid — application rejected" },
    ],
  },
  {
    id: "ADM-1037",
    name: "Karan Patel",
    phone: "+91 97654 32109",
    email: "karan.patel@example.com",
    appliedOn: "13 Jul 2026",
    roomPreference: "Double Sharing · Block C",
    status: "New",
    kyc: "Pending",
    payment: "Unpaid",
    amountDue: 15000,
    guardianName: "Dinesh Patel",
    guardianPhone: "+91 97654 00006",
    address: "31, Vijay Nagar, Indore, MP",
    documents: [
      { name: "Aadhaar Card", status: "Uploaded" },
      { name: "College ID", status: "Missing" },
    ],
    workflowStage: 1,
    timeline: [
      { stage: "Enquiry", date: "12 Jul 2026" },
      { stage: "Application Submitted", date: "13 Jul 2026" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Style maps                                                          */
/* ------------------------------------------------------------------ */

const STATUS_STYLES: Record<AdmissionStatus, string> = {
  New: "bg-slate-100 text-slate-600 dark:bg-slate-700/40 dark:text-slate-300",
  "Under Review": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Approved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Waitlisted: "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300",
  Rejected: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

const KYC_STYLES: Record<KycStatus, string> = {
  Pending: "text-amber-600 dark:text-amber-400",
  Verified: "text-emerald-600 dark:text-emerald-400",
  Rejected: "text-rose-600 dark:text-rose-400",
};

const PAYMENT_STYLES: Record<PaymentStatus, string> = {
  Unpaid: "text-rose-600 dark:text-rose-400",
  Partial: "text-amber-600 dark:text-amber-400",
  Paid: "text-emerald-600 dark:text-emerald-400",
};

const STATUS_FILTERS: Array<AdmissionStatus | "All"> = [
  "All",
  "New",
  "Under Review",
  "Approved",
  "Waitlisted",
  "Rejected",
];

const TABS = [
  { key: "online", label: "Online Admission", icon: UserPlus },
  { key: "waiting", label: "Waiting List", icon: ListChecks },
  { key: "workflow", label: "Admission Workflow", icon: Workflow },
  { key: "timeline", label: "Status Timeline", icon: History },
  { key: "documents", label: "Document Upload", icon: UploadCloud },
  { key: "kyc", label: "KYC Verification", icon: ShieldCheck },
  { key: "payment", label: "Online Payment", icon: CreditCard },
  { key: "rooms", label: "Room Allocation", icon: DoorOpen },
  { key: "qr", label: "QR Admission Slip", icon: QrCode },
  { key: "analytics", label: "Admission Analytics", icon: BarChart3 },
] as const;

type TabKey = (typeof TABS)[number]["key"];

function initials(name: string) {
  return name.split(" ").map((n) => n[0]).slice(0, 2).join("");
}

/* Root page*/


export default function AdmissionsPage() {
  const [admissions, setAdmissions] = useState<Admission[]>(INITIAL_ADMISSIONS);
  const [activeTab, setActiveTab] = useState<TabKey>("online");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<AdmissionStatus | "All">("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showNewForm, setShowNewForm] = useState(false);

  const selected = admissions.find((a) => a.id === selectedId) ?? null;

  const filtered = useMemo(() => {
    return admissions.filter((a) => {
      const matchesStatus = statusFilter === "All" || a.status === statusFilter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.id.toLowerCase().includes(q) ||
        a.phone.includes(q) ||
        a.email.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [admissions, query, statusFilter]);

  const total = admissions.length;
  const pending = admissions.filter((a) => a.status === "New" || a.status === "Under Review").length;
  const approved = admissions.filter((a) => a.status === "Approved").length;
  const waitlisted = admissions.filter((a) => a.status === "Waitlisted").length;

  function updateAdmission(id: string, patch: Partial<Admission>) {
    setAdmissions((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  }

  function addTimelineEvent(id: string, stage: string, note?: string) {
    setAdmissions((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              timeline: [
                ...a.timeline,
                { stage, date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }), note },
              ],
            }
          : a
      )
    );
  }

  function addNewAdmission(name: string, phone: string, email: string, roomPreference: string) {
    const id = `ADM-${1043 + admissions.length}`;
    const today = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    const fresh: Admission = {
      id,
      name,
      phone,
      email,
      appliedOn: today,
      roomPreference,
      status: "New",
      kyc: "Pending",
      payment: "Unpaid",
      amountDue: 15000,
      guardianName: "—",
      guardianPhone: "—",
      address: "—",
      documents: [
        { name: "Aadhaar Card", status: "Missing" },
        { name: "College ID", status: "Missing" },
        { name: "Passport Photo", status: "Missing" },
      ],
      workflowStage: 1,
      timeline: [{ stage: "Application Submitted", date: today }],
    };
    setAdmissions((prev) => [fresh, ...prev]);
    setShowNewForm(false);
  }

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Admissions · Online Admission Management" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard icon={<UserPlus size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Applications" value={String(total)} delta="All time" deltaTone="neutral" />
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending Review" value={String(pending)} delta="Needs action" deltaTone="down" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Approved" value={String(approved)} delta="This month" deltaTone="up" />
        <StatCard icon={<ListChecks size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Waitlisted" value={String(waitlisted)} delta="Awaiting vacancy" deltaTone="neutral" />
      </div>

      {/* Tabs */}
      <div className="card border-gold/50 bg-white/95 p-2 flex items-center gap-2 overflow-x-auto shadow-lg shadow-navy-950/10 dark:bg-navy-800">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`shrink-0 flex items-center gap-1.5 text-[12.5px] px-3 py-2 rounded-lg border-2 shadow-sm transition-all whitespace-nowrap ${
               active
               ? "gold-gradient border-gold-dark text-navy-950 shadow-md font-semibold"
               : "border-slate-300 bg-slate-50 text-slate-700 hover:border-gold/60 hover:bg-gold/10 dark:border-navy-600 dark:bg-navy-700/50 dark:text-slate-200 dark:hover:border-gold/60 dark:hover:bg-navy-700"
              }`}
            >
              <Icon size={14} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === "online" && (
        <OnlineAdmissionTab
          admissions={filtered}
          query={query}
          setQuery={setQuery}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          onSelect={setSelectedId}
          showNewForm={showNewForm}
          setShowNewForm={setShowNewForm}
          onCreate={addNewAdmission}
        />
      )}

      {activeTab === "waiting" && (
        <WaitingListTab
          admissions={admissions.filter((a) => a.status === "Waitlisted")}
          onPromote={(id) => {
            updateAdmission(id, { status: "Under Review" });
            addTimelineEvent(id, "Under Review", "Promoted from waiting list");
          }}
        />
      )}

      {activeTab === "workflow" && <WorkflowTab admissions={admissions} onAdvance={(id, stage) => {
        updateAdmission(id, { workflowStage: stage });
        addTimelineEvent(id, WORKFLOW_STAGES[stage]);
      }} />}

      {activeTab === "timeline" && (
        <StatusTimelineTab admissions={admissions} />
      )}

      {activeTab === "documents" && (
        <DocumentUploadTab
          admissions={admissions}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
          onToggleDoc={(id, docName) =>
            setAdmissions((prev) =>
              prev.map((a) =>
                a.id === id
                  ? {
                      ...a,
                      documents: a.documents.map((d) =>
                        d.name === docName ? { ...d, status: d.status === "Uploaded" ? "Missing" : "Uploaded" } : d
                      ),
                    }
                  : a
              )
            )
          }
        />
      )}

      {activeTab === "kyc" && (
        <KycVerificationTab
          admissions={admissions}
          onVerify={(id) => {
            updateAdmission(id, { kyc: "Verified" });
            addTimelineEvent(id, "KYC Verification", "KYC verified");
          }}
          onReject={(id) => {
            updateAdmission(id, { kyc: "Rejected" });
            addTimelineEvent(id, "KYC Verification", "KYC rejected");
          }}
        />
      )}

      {activeTab === "payment" && (
        <OnlinePaymentTab
          admissions={admissions}
          onMarkPaid={(id) => {
            updateAdmission(id, { payment: "Paid", amountDue: 0 });
            addTimelineEvent(id, "Payment", "Marked as paid");
          }}
          onSendLink={(id) => addTimelineEvent(id, "Payment", "Payment link sent")}
        />
      )}

      {activeTab === "rooms" && (
        <RoomAllocationTab
          admissions={admissions}
          onAllocate={(id, room) => {
            updateAdmission(id, { assignedRoom: room, status: "Approved", workflowStage: 6 });
            addTimelineEvent(id, "Room Allocation", `Allocated ${room}`);
          }}
        />
      )}

      {activeTab === "qr" && <QrAdmissionSlipTab admissions={admissions.filter((a) => a.assignedRoom)} />}

      {activeTab === "analytics" && <AdmissionAnalyticsTab admissions={admissions} />}

      {selected && <AdmissionDrawer admission={selected} onClose={() => setSelectedId(null)} />}
    </main>
  );
}

/* Tab: Online Admission (list + new application form)*/


function OnlineAdmissionTab({
  admissions,
  query,
  setQuery,
  statusFilter,
  setStatusFilter,
  onSelect,
  showNewForm,
  setShowNewForm,
  onCreate,
}: {
  admissions: Admission[];
  query: string;
  setQuery: (v: string) => void;
  statusFilter: AdmissionStatus | "All";
  setStatusFilter: (v: AdmissionStatus | "All") => void;
  onSelect: (id: string) => void;
  showNewForm: boolean;
  setShowNewForm: (v: boolean) => void;
  onCreate: (name: string, phone: string, email: string, roomPreference: string) => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [roomPreference, setRoomPreference] = useState("Double Sharing · Block A");

  return (
    <div className="space-y-4">
      <div className="card p-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, application ID, phone or email"
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-[13px] text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <Filter size={14} className="text-slate-400 shrink-0" />
          {STATUS_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              className={`shrink-0 text-[12px] px-3 py-1.5 rounded-full border transition-colors ${
             statusFilter === f
             ? "gold-gradient border-2 border-gold-dark text-navy-950 shadow-sm ring-2 ring-gold/25 font-semibold"
                  : "border-slate-200 dark:border-navy-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-navy-800"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <button
          onClick={() => setShowNewForm(!showNewForm)}
          className="shrink-0 flex items-center gap-1.5 text-[12.5px] font-medium px-3 py-2 rounded-lg gold-gradient text-navy-950"
        >
          <UserPlus size={14} /> New Application
        </button>
      </div>

      {showNewForm && (
        <div className="card p-4 space-y-3">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">New Online Admission</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="px-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/40" />
            <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone number" className="px-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/40" />
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="px-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/40" />
            <select value={roomPreference} onChange={(e) => setRoomPreference(e.target.value)} className="px-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/40">
              <option>Single Room · Block A</option>
              <option>Double Sharing · Block A</option>
              <option>Double Sharing · Block B</option>
              <option>Triple Sharing · Block C</option>
            </select>
          </div>
          <button
            disabled={!name || !phone}
            onClick={() => onCreate(name, phone, email, roomPreference)}
            className="text-[12.5px] font-medium px-4 py-2 rounded-lg gold-gradient text-navy-950 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Submit Application
          </button>
        </div>
      )}

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 dark:border-navy-700/60 text-[11px] uppercase tracking-wide text-slate-400">
                <th className="px-4 py-3 font-medium">Applicant</th>
                <th className="px-4 py-3 font-medium">Applied On</th>
                <th className="px-4 py-3 font-medium">Room Preference</th>
                <th className="px-4 py-3 font-medium">KYC</th>
                <th className="px-4 py-3 font-medium">Payment</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">Details</th>
              </tr>
            </thead>
            <tbody>
              {admissions.map((a) => (
                <tr
                  key={a.id}
                  onClick={() => onSelect(a.id)}
                  className="border-b last:border-0 border-slate-50 dark:border-navy-800 hover:bg-slate-50/70 dark:hover:bg-navy-800/40 cursor-pointer transition-colors"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full gold-gradient flex items-center justify-center text-navy-950 font-semibold text-[12px] shrink-0">
                        {initials(a.name)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100 truncate">{a.name}</p>
                        <p className="text-[11px] text-slate-400 truncate">{a.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400 whitespace-nowrap">{a.appliedOn}</td>
                  <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400">
                    {a.roomPreference}
                    {a.assignedRoom && <span className="ml-1.5 text-[11px] text-emerald-600 dark:text-emerald-400">→ {a.assignedRoom}</span>}
                  </td>
                  <td className={`px-4 py-3 text-[12px] font-medium ${KYC_STYLES[a.kyc]}`}>{a.kyc}</td>
                  <td className={`px-4 py-3 text-[12px] font-medium ${PAYMENT_STYLES[a.payment]}`}>{a.payment}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${STATUS_STYLES[a.status]}`}>{a.status}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <ChevronRight size={16} className="text-slate-300 dark:text-slate-600 inline-block" />
                  </td>
                </tr>
              ))}
              {admissions.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-[13px] text-slate-400">
                    No applications match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}


/* Tab: Waiting List*/


function WaitingListTab({ admissions, onPromote }: { admissions: Admission[]; onPromote: (id: string) => void }) {
  return (
    <div className="card overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
        <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 flex items-center gap-2">
          <ListChecks size={14} /> Waiting List ({admissions.length})
        </h3>
        <span className="text-[11px] text-slate-400">Ordered by application date</span>
      </div>
      <div className="divide-y divide-slate-50 dark:divide-navy-800">
        {admissions.map((a, i) => (
          <div key={a.id} className="px-4 py-3 flex items-center gap-3">
            <span className="w-6 text-[12px] font-semibold text-slate-400">#{i + 1}</span>
            <div className="w-9 h-9 rounded-full gold-gradient flex items-center justify-center text-navy-950 font-semibold text-[12px] shrink-0">
              {initials(a.name)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100 truncate">{a.name}</p>
              <p className="text-[11px] text-slate-400 truncate">{a.roomPreference} · Applied {a.appliedOn}</p>
            </div>
            <button
              onClick={() => onPromote(a.id)}
              className="shrink-0 flex items-center gap-1.5 text-[12px] font-medium px-3 py-1.5 rounded-lg border border-gold/40 text-gold-dark dark:text-gold-light hover:bg-gold/10 transition-colors"
            >
              <ArrowRight size={13} /> Promote
            </button>
          </div>
        ))}
        {admissions.length === 0 && (
          <div className="px-4 py-10 text-center text-[13px] text-slate-400">No one is currently waitlisted.</div>
        )}
      </div>
    </div>
  );
}

/* Tab: Admission Workflow */


function WorkflowTab({ admissions, onAdvance }: { admissions: Admission[]; onAdvance: (id: string, stage: number) => void }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
      {WORKFLOW_STAGES.map((stage, stageIndex) => {
        const items = admissions.filter((a) => a.workflowStage === stageIndex);
        return (
          <div key={stage} className="card p-3 min-h-[160px]">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-[12px] font-semibold text-slate-600 dark:text-slate-300">{stage}</h4>
              <span className="text-[11px] text-slate-400">{items.length}</span>
            </div>
            <div className="space-y-2">
              {items.map((a) => (
                <div key={a.id} className="rounded-lg border border-slate-100 dark:border-navy-700/60 p-2.5">
                  <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100">{a.name}</p>
                  <p className="text-[11px] text-slate-400 mb-1.5">{a.id}</p>
                  {stageIndex < WORKFLOW_STAGES.length - 1 && (
                    <button
                      onClick={() => onAdvance(a.id, stageIndex + 1)}
                      className="w-full flex items-center justify-center gap-1 text-[11px] font-medium py-1.5 rounded-md bg-gold/10 text-gold-dark dark:text-gold-light hover:bg-gold/20 transition-colors"
                    >
                      Move to {WORKFLOW_STAGES[stageIndex + 1]} <ArrowRight size={11} />
                    </button>
                  )}
                </div>
              ))}
              {items.length === 0 && <p className="text-[11px] text-slate-300 dark:text-slate-600">No applicants</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}


/* Tab: Admission Status Timeline*/


function StatusTimelineTab({
  admissions,
}: {
  admissions: Admission[];
}) {
  const [timelineSelectedId, setTimelineSelectedId] = useState<string | null>(admissions[0]?.id ?? null);
  const active = admissions.find((a) => a.id === timelineSelectedId) ?? admissions[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="card overflow-hidden lg:col-span-1">
        <div className="px-4 py-3 border-b border-slate-100 dark:border-navy-700/60">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">Select Applicant</h3>
        </div>
        <div className="divide-y divide-slate-50 dark:divide-navy-800 max-h-[420px] overflow-y-auto">
          {admissions.map((a) => (
            <button
              key={a.id}
              onClick={() => setTimelineSelectedId(a.id)}
              className={`w-full text-left px-4 py-3 flex items-center gap-3 transition-colors ${
                active?.id === a.id ? "bg-gold/10 border-l-4 border-gold-dark" : "hover:bg-slate-50 dark:hover:bg-navy-800/40"
              }`}
            >
              <div className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center text-navy-950 font-semibold text-[11px] shrink-0">
                {initials(a.name)}
              </div>
              <div className="min-w-0">
                <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100 truncate">{a.name}</p>
                <p className="text-[11px] text-slate-400 truncate">{a.id}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="card p-5 lg:col-span-2">
        {active ? (
          <>
            <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-4">
              {active.name} — Admission Timeline
            </h3>
            <ol className="relative border-l-2 border-slate-100 dark:border-navy-700/60 ml-2 space-y-6">
              {active.timeline.map((ev, i) => (
                <li key={i} className="ml-4">
                  <span className="absolute -left-[7px] mt-1 w-3 h-3 rounded-full bg-gold border-2 border-white dark:border-navy-900" />
                  <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{ev.stage}</p>
                  <p className="text-[11px] text-slate-400">{ev.date}</p>
                  {ev.note && <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">{ev.note}</p>}
                </li>
              ))}
            </ol>
          </>
        ) : (
          <p className="text-[13px] text-slate-400">Select an applicant to view their timeline.</p>
        )}
      </div>
    </div>
  );
}


/* Tab: Document Upload  */


function DocumentUploadTab({
  admissions,
  selectedId,
  setSelectedId,
  onToggleDoc,
}: {
  admissions: Admission[];
  selectedId: string | null;
  setSelectedId: (id: string) => void;
  onToggleDoc: (id: string, docName: string) => void;
}) {
  const active = admissions.find((a) => a.id === selectedId) ?? admissions[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="card overflow-hidden lg:col-span-1">
        <div className="px-4 py-3 border-b border-slate-100 dark:border-navy-700/60">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">Applicants</h3>
        </div>
        <div className="divide-y divide-slate-50 dark:divide-navy-800 max-h-[420px] overflow-y-auto">
          {admissions.map((a) => {
            const missing = a.documents.filter((d) => d.status === "Missing").length;
            return (
              <button
                key={a.id}
                onClick={() => setSelectedId(a.id)}
                className={`w-full text-left px-4 py-3 flex items-center gap-3 transition-colors ${
               active?.id === a.id ? "bg-indigo-50 border-l-4 border-indigo-600"   : "hover:bg-slate-50 dark:hover:bg-navy-800/40"
                }`}
              >
                <div className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center text-navy-950 font-semibold text-[11px] shrink-0">
                  {initials(a.name)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100 truncate">{a.name}</p>
                  <p className="text-[11px] text-slate-400 truncate">{a.id}</p>
                </div>
                {missing > 0 && (
                  <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-300">
                    {missing} missing
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="card p-5 lg:col-span-2">
        {active ? (
          <>
            <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-4">
              {active.name} — Documents
            </h3>
            <div className="space-y-2.5">
              {active.documents.map((doc) => (
                <div
                  key={doc.name}
                  className="flex items-center justify-between rounded-lg border border-slate-100 dark:border-navy-700/60 px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <FileText size={16} className="text-slate-400" />
                    <span className="text-[13px] text-slate-600 dark:text-slate-300">{doc.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
                        doc.status === "Uploaded"
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
                          : "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"
                      }`}
                    >
                      {doc.status}
                    </span>
                    <button
                      onClick={() => onToggleDoc(active.id, doc.name)}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-md border border-slate-200 dark:border-navy-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-navy-800 flex items-center gap-1"
                    >
                      <UploadCloud size={12} /> {doc.status === "Uploaded" ? "Re-upload" : "Upload"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="text-[13px] text-slate-400">Select an applicant to manage documents.</p>
        )}
      </div>
    </div>
  );
}


/* Tab: KYC Verification */


function KycVerificationTab({
  admissions,
  onVerify,
  onReject,
}: {
  admissions: Admission[];
  onVerify: (id: string) => void;
  onReject: (id: string) => void;
}) {
  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-100 dark:border-navy-700/60 text-[11px] uppercase tracking-wide text-slate-400">
              <th className="px-4 py-3 font-medium">Applicant</th>
              <th className="px-4 py-3 font-medium">Documents</th>
              <th className="px-4 py-3 font-medium">KYC Status</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {admissions.map((a) => (
              <tr key={a.id} className="border-b last:border-0 border-slate-50 dark:border-navy-800">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full gold-gradient flex items-center justify-center text-navy-950 font-semibold text-[12px] shrink-0">
                      {initials(a.name)}
                    </div>
                    <div>
                      <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{a.name}</p>
                      <p className="text-[11px] text-slate-400">{a.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-[12px] text-slate-500 dark:text-slate-400">
                  {a.documents.filter((d) => d.status === "Uploaded").length}/{a.documents.length} uploaded
                </td>
                <td className={`px-4 py-3 text-[12px] font-medium ${KYC_STYLES[a.kyc]}`}>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck size={13} /> {a.kyc}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onVerify(a.id)}
                      disabled={a.kyc === "Verified"}
                      className="flex items-center gap-1 text-[11px] font-medium px-2.5 py-1.5 rounded-md bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300 disabled:opacity-40"
                    >
                      <CheckCheck size={12} /> Verify
                    </button>
                    <button
                      onClick={() => onReject(a.id)}
                      disabled={a.kyc === "Rejected"}
                      className="flex items-center gap-1 text-[11px] font-medium px-2.5 py-1.5 rounded-md bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300 disabled:opacity-40"
                    >
                      <Ban size={12} /> Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


/* Tab: Online Payment*/


function OnlinePaymentTab({
  admissions,
  onMarkPaid,
  onSendLink,
}: {
  admissions: Admission[];
  onMarkPaid: (id: string) => void;
  onSendLink: (id: string) => void;
}) {
  const totalDue = admissions.reduce((sum, a) => sum + a.amountDue, 0);
  const collected = admissions.filter((a) => a.payment === "Paid").length;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <StatCard icon={<IndianRupee size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Amount Due" value={`₹${totalDue.toLocaleString("en-IN")}`} delta="Across applicants" deltaTone="down" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Fully Paid" value={String(collected)} delta="Applicants" deltaTone="up" />
        <StatCard icon={<CreditCard size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Gateway" value="Razorpay" delta="Connected" deltaTone="neutral" />
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 dark:border-navy-700/60 text-[11px] uppercase tracking-wide text-slate-400">
                <th className="px-4 py-3 font-medium">Applicant</th>
                <th className="px-4 py-3 font-medium">Payment Status</th>
                <th className="px-4 py-3 font-medium">Amount Due</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {admissions.map((a) => (
                <tr key={a.id} className="border-b last:border-0 border-slate-50 dark:border-navy-800">
                  <td className="px-4 py-3">
                    <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{a.name}</p>
                    <p className="text-[11px] text-slate-400">{a.id}</p>
                  </td>
                  <td className={`px-4 py-3 text-[12px] font-medium ${PAYMENT_STYLES[a.payment]}`}>{a.payment}</td>
                  <td className="px-4 py-3 text-[13px] text-slate-600 dark:text-slate-300">
                    {a.amountDue > 0 ? `₹${a.amountDue.toLocaleString("en-IN")}` : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => onSendLink(a.id)}
                        className="flex items-center gap-1 text-[11px] font-medium px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-navy-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-navy-800"
                      >
                        <Send size={12} /> Send Link
                      </button>
                      <button
                        onClick={() => onMarkPaid(a.id)}
                        disabled={a.payment === "Paid"}
                        className="flex items-center gap-1 text-[11px] font-medium px-2.5 py-1.5 rounded-md bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300 disabled:opacity-40"
                      >
                        <CheckCircle2 size={12} /> Mark Paid
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}


/* Tab: Room Allocation */


function RoomAllocationTab({
  admissions,
  onAllocate,
}: {
  admissions: Admission[];
  onAllocate: (id: string, room: string) => void;
}) {
  const [roomChoice, setRoomChoice] = useState<Record<string, string>>({});
  const occupied = new Set(admissions.map((a) => a.assignedRoom).filter(Boolean) as string[]);
  const unassigned = admissions.filter((a) => !a.assignedRoom && (a.status === "Approved" || a.status === "Under Review"));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="card p-4 lg:col-span-2">
        <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3 flex items-center gap-2">
          <DoorOpen size={14} /> Pending Room Allocation
        </h3>
        <div className="space-y-2.5">
          {unassigned.map((a) => (
            <div key={a.id} className="flex items-center gap-3 rounded-lg border border-slate-100 dark:border-navy-700/60 px-3.5 py-2.5">
              <div className="w-9 h-9 rounded-full gold-gradient flex items-center justify-center text-navy-950 font-semibold text-[12px] shrink-0">
                {initials(a.name)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100 truncate">{a.name}</p>
                <p className="text-[11px] text-slate-400 truncate">{a.roomPreference}</p>
              </div>
              <select
                value={roomChoice[a.id] ?? ""}
                onChange={(e) => setRoomChoice((prev) => ({ ...prev, [a.id]: e.target.value }))}
                className="text-[12px] px-2 py-1.5 rounded-md border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-gold/40"
              >
                <option value="">Select room</option>
                {AVAILABLE_ROOMS.filter((r) => !occupied.has(r)).map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
              <button
                onClick={() => roomChoice[a.id] && onAllocate(a.id, roomChoice[a.id])}
                disabled={!roomChoice[a.id]}
                className="shrink-0 text-[11px] font-medium px-3 py-1.5 rounded-md gold-gradient text-navy-950 disabled:opacity-40"
              >
                Allocate
              </button>
            </div>
          ))}
          {unassigned.length === 0 && (
            <p className="text-[13px] text-slate-400 text-center py-6">Everyone has been allocated a room.</p>
          )}
        </div>
      </div>

      <div className="card p-4">
        <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Room Availability</h3>
        <div className="grid grid-cols-2 gap-2">
          {AVAILABLE_ROOMS.map((r) => (
            <div
              key={r}
              className={`text-[12px] font-medium rounded-lg px-3 py-2 text-center ${
                occupied.has(r)
                  ? "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-300"
                  : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
              }`}
            >
              {r}
              <div className="text-[10px] opacity-70">{occupied.has(r) ? "Occupied" : "Available"}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


/* Tab: QR Admission Slip */


function QrAdmissionSlipTab({ admissions }: { admissions: Admission[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(admissions[0]?.id ?? null);
  const active = admissions.find((a) => a.id === selectedId) ?? admissions[0];

  if (!active) {
    return (
      <div className="card p-10 text-center text-[13px] text-slate-400 flex flex-col items-center gap-2">
        <AlertCircle size={22} className="text-slate-300" />
        No confirmed admissions with a room allocated yet. Allocate a room first to generate a slip.
      </div>
    );
  }

  const qrPayload = encodeURIComponent(
    JSON.stringify({ id: active.id, name: active.name, room: active.assignedRoom })
  );
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${qrPayload}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="card overflow-hidden lg:col-span-1">
        <div className="px-4 py-3 border-b border-slate-100 dark:border-navy-700/60">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">Confirmed Admissions</h3>
        </div>
        <div className="divide-y divide-slate-50 dark:divide-navy-800 max-h-[420px] overflow-y-auto">
          {admissions.map((a) => (
            <button
              key={a.id}
              onClick={() => setSelectedId(a.id)}
              className={`w-full text-left px-4 py-3 flex items-center gap-3 transition-colors ${
                active.id === a.id ? "bg-gold/10" : "hover:bg-slate-50 dark:hover:bg-navy-800/40"
              }`}
            >
              <div className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center text-navy-950 font-semibold text-[11px] shrink-0">
                {initials(a.name)}
              </div>
              <div className="min-w-0">
                <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100 truncate">{a.name}</p>
                <p className="text-[11px] text-slate-400 truncate">Room {a.assignedRoom}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-2 flex items-center justify-center">
        <div className="card p-6 w-full max-w-sm text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-slate-500 dark:text-slate-400">
            <QrCode size={16} /> <span className="text-[12px] uppercase tracking-wide font-medium">Admission Slip</span>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={qrUrl} alt={`QR code for ${active.id}`} className="mx-auto rounded-lg border border-slate-100 dark:border-navy-700/60" width={200} height={200} />
          <div>
            <p className="text-[15px] font-semibold text-slate-800 dark:text-white">{active.name}</p>
            <p className="text-[12px] text-slate-400">{active.id}</p>
          </div>
          <div className="text-[12px] text-slate-500 dark:text-slate-400 space-y-1">
            <p>Room: <span className="font-medium text-slate-700 dark:text-slate-200">{active.assignedRoom}</span></p>
            <p>Status: <span className="font-medium text-emerald-600 dark:text-emerald-400">{active.status}</span></p>
          </div>
          <button className="w-full flex items-center justify-center gap-2 text-[12.5px] font-medium py-2 rounded-lg gold-gradient text-navy-950">
            <Printer size={14} /> Print Slip
          </button>
        </div>
      </div>
    </div>
  );
}


/* Tab: Admission Analytics  */


function AdmissionAnalyticsTab({ admissions }: { admissions: Admission[] }) {
  const byStatus = STATUS_FILTERS.filter((s) => s !== "All").map((s) => ({
    status: s,
    count: admissions.filter((a) => a.status === s).length,
  }));

  const byDay = useMemo(() => {
    const counts: Record<string, number> = {};
    admissions.forEach((a) => {
      counts[a.appliedOn] = (counts[a.appliedOn] ?? 0) + 1;
    });
    return Object.entries(counts)
      .map(([date, count]) => ({ date, count }))
      .reverse();
  }, [admissions]);

  const kycSplit = (["Pending", "Verified", "Rejected"] as KycStatus[]).map((k) => ({
    name: k,
    value: admissions.filter((a) => a.kyc === k).length,
  }));

  const KYC_COLORS = ["#F5B544", "#059669", "#E11D48"];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="card p-4 lg:col-span-2">
        <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">Applications by Status</h3>
        <div style={{ height: 240 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={byStatus} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="status" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
              <Bar dataKey="count" fill="#4338CA" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card p-4">
        <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">KYC Split</h3>
        <div style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={kycSplit} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={42} outerRadius={64} paddingAngle={2} strokeWidth={0}>
                {kycSplit.map((d, i) => (
                  <Cell key={d.name} fill={KYC_COLORS[i]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-1 mt-2">
          {kycSplit.map((d, i) => (
            <div key={d.name} className="flex items-center justify-between text-[12px]">
              <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: KYC_COLORS[i] }} /> {d.name}
              </span>
              <span className="text-slate-600 dark:text-slate-300 font-medium">{d.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-4 lg:col-span-3">
        <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">Applications Received (by day)</h3>
        <div style={{ height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={byDay} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
              <Line type="monotone" dataKey="count" stroke="#7C3AED" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}


/* Shared: applicant detail drawer */


function AdmissionDrawer({ admission, onClose }: { admission: Admission; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="h-full w-full max-w-md bg-white dark:bg-navy-900 shadow-2xl overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-navy-700/60">
          <div>
            <p className="text-[15px] font-semibold text-slate-800 dark:text-white">{admission.name}</p>
            <p className="text-[12px] text-slate-400">{admission.id}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-800">
            <X size={16} />
          </button>
        </div>

        <div className="p-4 space-y-5">
          <span className={`inline-block text-[11px] font-medium px-2.5 py-1 rounded-full ${STATUS_STYLES[admission.status]}`}>
            {admission.status}
          </span>

          <section className="space-y-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Contact</h4>
            <div className="flex items-center gap-2 text-[13px] text-slate-600 dark:text-slate-300"><Phone size={14} className="text-slate-400" /> {admission.phone}</div>
            <div className="flex items-center gap-2 text-[13px] text-slate-600 dark:text-slate-300"><Mail size={14} className="text-slate-400" /> {admission.email}</div>
            <div className="flex items-center gap-2 text-[13px] text-slate-600 dark:text-slate-300"><MapPin size={14} className="text-slate-400" /> {admission.address}</div>
          </section>

          <section className="space-y-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Guardian</h4>
            <p className="text-[13px] text-slate-600 dark:text-slate-300">{admission.guardianName}</p>
            <p className="text-[13px] text-slate-500 dark:text-slate-400">{admission.guardianPhone}</p>
          </section>

          <section className="space-y-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Room</h4>
            <div className="flex items-center gap-2 text-[13px] text-slate-600 dark:text-slate-300"><Home size={14} className="text-slate-400" /> {admission.roomPreference}</div>
            {admission.assignedRoom && (
              <div className="flex items-center gap-2 text-[13px] text-emerald-600 dark:text-emerald-400"><BadgeCheck size={14} /> Assigned: {admission.assignedRoom}</div>
            )}
          </section>

          <section className="space-y-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">KYC & Payment</h4>
            <div className={`flex items-center gap-2 text-[13px] ${KYC_STYLES[admission.kyc]}`}><BadgeCheck size={14} /> KYC: {admission.kyc}</div>
            <div className={`flex items-center gap-2 text-[13px] ${PAYMENT_STYLES[admission.payment]}`}>
              <IndianRupee size={14} /> Payment: {admission.payment}
              {admission.amountDue > 0 && <span className="text-slate-400">· ₹{admission.amountDue.toLocaleString("en-IN")} due</span>}
            </div>
            <div className="flex items-center gap-2 text-[13px] text-slate-500 dark:text-slate-400"><Calendar size={14} className="text-slate-400" /> Applied on {admission.appliedOn}</div>
          </section>

          <section className="space-y-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Documents</h4>
            <div className="space-y-1.5">
              {admission.documents.map((doc) => (
                <div key={doc.name} className="flex items-center gap-2 text-[13px] text-slate-600 dark:text-slate-300">
                  {doc.status === "Uploaded" ? <FileCheck2 size={14} className="text-emerald-500" /> : <FileText size={14} className="text-slate-400" />}
                  {doc.name}
                  {doc.status === "Missing" && <span className="text-[11px] text-rose-500">(missing)</span>}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
