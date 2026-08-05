"use client";

import { useMemo, useState } from "react";
import {
  Wrench, Search, CheckCircle2, Clock, AlertTriangle, XCircle, Eye, Edit3, Filter,
  Hammer, Zap, Droplets, Thermometer, Tv, Building2, User, CalendarDays, Flag, IndianRupee, Plus, UserCheck,
} from "lucide-react";
import { STAFF } from "@/lib/data/staff-data";
import { RESIDENTS } from "@/lib/data/residents-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

type MaintenanceCategory = "Plumbing" | "Electrical" | "AC" | "Furniture" | "Painting" | "Carpentry" | "Pest Control" | "Other";
type MaintenancePriority = "Critical" | "High" | "Medium" | "Low";
type MaintenanceStatus = "Reported" | "Assigned" | "In Progress" | "Resolved" | "Closed" | "On Hold";

interface MaintenanceRequest {
  id: string;
  category: MaintenanceCategory;
  title: string;
  description: string;
  location: string;
  roomNo: string;
  reportedBy: string;
  reportedById: string;
  reportedDate: string;
  priority: MaintenancePriority;
  status: MaintenanceStatus;
  assignedTo?: string;
  assignedDate?: string;
  resolvedDate?: string;
  estimatedCost?: number;
  actualCost?: number;
  remarks?: string;
}

const INITIAL_REQUESTS: MaintenanceRequest[] = [
  { id: "MNT-001", category: "Plumbing", title: "Leaking tap in bathroom", description: "Washbasin tap is continuously dripping and wasting water", location: "Block A", roomNo: "A-101", reportedBy: "Amit Sharma", reportedById: "RST-1001", reportedDate: "24 Jul 2026", priority: "Medium", status: "In Progress", assignedTo: "Mohit Patel", assignedDate: "24 Jul 2026", estimatedCost: 500, remarks: "Need to replace washer" },
  { id: "MNT-002", category: "Electrical", title: "Power socket not working", description: "Two power sockets near the study table are not functioning", location: "Block B", roomNo: "B-204", reportedBy: "Sneha Patel", reportedById: "RST-1002", reportedDate: "24 Jul 2026", priority: "High", status: "Assigned", assignedTo: "Mohit Patel", assignedDate: "24 Jul 2026", estimatedCost: 300 },
  { id: "MNT-003", category: "AC", title: "AC not cooling properly", description: "Room AC is running but not cooling below 26°C", location: "Block C", roomNo: "C-302", reportedBy: "Rahul Verma", reportedById: "RST-1003", reportedDate: "23 Jul 2026", priority: "Critical", status: "In Progress", assignedTo: "Mohit Patel", assignedDate: "23 Jul 2026", estimatedCost: 2000, remarks: "Gas refill needed" },
  { id: "MNT-004", category: "Furniture", title: "Broken chair", description: "Study chair leg is broken and unstable", location: "Block A", roomNo: "A-110", reportedBy: "Priya Singh", reportedById: "RST-1004", reportedDate: "23 Jul 2026", priority: "Low", status: "Reported", estimatedCost: 800 },
  { id: "MNT-005", category: "Plumbing", title: "Toilet flush not working", description: "Flush tank not filling water properly", location: "Block B", roomNo: "B-206", reportedBy: "Vikram Joshi", reportedById: "RST-1005", reportedDate: "22 Jul 2026", priority: "High", status: "Resolved", assignedTo: "Mohit Patel", assignedDate: "22 Jul 2026", resolvedDate: "23 Jul 2026", actualCost: 350, remarks: "Replaced flush valve" },
  { id: "MNT-006", category: "Electrical", title: "Tube light flickering", description: "Ceiling tube light flickers intermittently", location: "Block A", roomNo: "A-101", reportedBy: "Amit Sharma", reportedById: "RST-1001", reportedDate: "22 Jul 2026", priority: "Medium", status: "Resolved", assignedTo: "Mohit Patel", assignedDate: "22 Jul 2026", resolvedDate: "22 Jul 2026", actualCost: 200, remarks: "Replaced starter" },
  { id: "MNT-007", category: "Carpentry", title: "Door handle loose", description: "Main door handle is loose and may fall off", location: "Block C", roomNo: "C-301", reportedBy: "Deepak P.", reportedById: "STU-1007", reportedDate: "21 Jul 2026", priority: "Low", status: "Closed", assignedTo: "Mohit Patel", assignedDate: "21 Jul 2026", resolvedDate: "21 Jul 2026", actualCost: 0, remarks: "Tightened screws" },
  { id: "MNT-008", category: "Pest Control", title: "Ant infestation in room", description: "Small ants found near food storage area and desk", location: "Block B", roomNo: "B-201", reportedBy: "Sneha R.", reportedById: "STU-1005", reportedDate: "20 Jul 2026", priority: "Medium", status: "On Hold", assignedTo: "Mohit Patel", assignedDate: "20 Jul 2026", remarks: "Waiting for pest control vendor" },
  { id: "MNT-009", category: "Painting", title: "Wall paint peeling off", description: "Paint near window is peeling due to moisture", location: "Block A", roomNo: "A-102", reportedBy: "Priya M.", reportedById: "STU-1003", reportedDate: "19 Jul 2026", priority: "Low", status: "Reported", estimatedCost: 1500 },
  { id: "MNT-010", category: "Plumbing", title: "Water pressure low", description: "Very low water pressure in shower during peak hours", location: "Block C", roomNo: "C-305", reportedBy: "Neha Gupta", reportedById: "STU-1006", reportedDate: "18 Jul 2026", priority: "High", status: "Assigned", assignedTo: "Mohit Patel", assignedDate: "24 Jul 2026", estimatedCost: 1000 },
  { id: "MNT-011", category: "AC", title: "AC making strange noise", description: "Loud rattling noise from AC outdoor unit", location: "Block A", roomNo: "A-201", reportedBy: "Vikram S.", reportedById: "STU-1004", reportedDate: "17 Jul 2026", priority: "Critical", status: "Resolved", assignedTo: "Mohit Patel", assignedDate: "17 Jul 2026", resolvedDate: "18 Jul 2026", actualCost: 3000, remarks: "Fan motor bearing replaced" },
  { id: "MNT-012", category: "Electrical", title: "Main switchboard tripping", description: "Room main switch trips frequently when using multiple appliances", location: "Block B", roomNo: "B-212", reportedBy: "Kavita Reddy", reportedById: "STU-1008", reportedDate: "16 Jul 2026", priority: "Critical", status: "Closed", assignedTo: "Mohit Patel", assignedDate: "16 Jul 2026", resolvedDate: "16 Jul 2026", actualCost: 1200, remarks: "Rewired switchboard" },
];

const categories = [...new Set(INITIAL_REQUESTS.map((r) => r.category))] as MaintenanceCategory[];

const categoryIcons: Record<MaintenanceCategory, React.ReactNode> = {
  Plumbing: <Droplets size={14} />, Electrical: <Zap size={14} />, AC: <Thermometer size={14} />,
  Furniture: <Tv size={14} />, Painting: <Hammer size={14} />, Carpentry: <Hammer size={14} />,
  "Pest Control": <AlertTriangle size={14} />, Other: <Wrench size={14} />,
};

const priorityColors: Record<MaintenancePriority, string> = {
  Critical: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  High: "bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-300",
  Medium: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Low: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
};

const statusColors: Record<MaintenanceStatus, string> = {
  Reported: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
  Assigned: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  "In Progress": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Resolved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Closed: "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-300",
  "On Hold": "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300",
};

const statusIcons: Record<MaintenanceStatus, React.ReactNode> = {
  Reported: <Clock size={12} />, Assigned: <User size={12} />, "In Progress": <AlertTriangle size={12} />,
  Resolved: <CheckCircle2 size={12} />, Closed: <CheckCircle2 size={12} />, "On Hold": <XCircle size={12} />,
};

export default function MaintenancePage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<MaintenanceStatus | "All">("All");
  const [categoryFilter, setCategoryFilter] = useState<MaintenanceCategory | "All">("All");
  const [selectedRequest, setSelectedRequest] = useState<MaintenanceRequest | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [requests, setRequests] = useState<MaintenanceRequest[]>(INITIAL_REQUESTS);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [assigningId, setAssigningId] = useState<string | null>(null);
  const [assignStaff, setAssignStaff] = useState("");
  const [newRequest, setNewRequest] = useState({
    category: "Plumbing" as MaintenanceCategory, title: "", description: "", location: "Block A",
    roomNo: "", reportedBy: "", priority: "Medium" as MaintenancePriority,
  });

  const openCount = requests.filter((r) => r.status === "Reported" || r.status === "Assigned" || r.status === "In Progress").length;
  const resolvedCount = requests.filter((r) => r.status === "Resolved" || r.status === "Closed").length;
  const criticalCount = requests.filter((r) => r.priority === "Critical" && r.status !== "Closed" && r.status !== "Resolved").length;
  const onHoldCount = requests.filter((r) => r.status === "On Hold").length;
  const totalCost = requests.reduce((acc, r) => acc + (r.actualCost ?? r.estimatedCost ?? 0), 0);

  const filteredRequests = useMemo(() => {
    return requests.filter((r) => {
      const matchesQuery = `${r.title} ${r.description} ${r.location} ${r.roomNo} ${r.reportedBy} ${r.id} ${r.category}`.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === "All" || r.status === statusFilter;
      const matchesCategory = categoryFilter === "All" || r.category === categoryFilter;
      return matchesQuery && matchesStatus && matchesCategory;
    });
  }, [query, statusFilter, categoryFilter, requests]);

  const openDetail = (req: MaintenanceRequest) => {
    setSelectedRequest(req);
    setShowModal(true);
  };

  const handleCreateRequest = () => {
    if (!newRequest.title || !newRequest.description || !newRequest.roomNo) return;
    const newId = `MNT-${String(requests.length + 1).padStart(3, "0")}`;
    const today = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    const req: MaintenanceRequest = {
      id: newId, category: newRequest.category, title: newRequest.title,
      description: newRequest.description, location: newRequest.location, roomNo: newRequest.roomNo,
      reportedBy: newRequest.reportedBy || "Admin", reportedById: "ADMIN", reportedDate: today,
      priority: newRequest.priority, status: "Reported",
    };
    setRequests(prev => [...prev, req]);
    setShowCreateModal(false);
    setNewRequest({ category: "Plumbing", title: "", description: "", location: "Block A", roomNo: "", reportedBy: "", priority: "Medium" });
  };

  const handleAssignStaff = () => {
    if (!assigningId || !assignStaff) return;
    const today = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    setRequests(prev => prev.map(r =>
      r.id === assigningId ? { ...r, assignedTo: assignStaff, assignedDate: today, status: "Assigned" } : r
    ));
    setShowAssignModal(false);
    setAssigningId(null);
    setAssignStaff("");
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Maintenance Management" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Wrench size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Open Requests" value={String(openCount)} delta="Pending resolution" deltaTone="down" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Resolved" value={String(resolvedCount)} delta={`${Math.round((resolvedCount / requests.length) * 100)}% rate`} deltaTone="up" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Critical" value={String(criticalCount)} delta="Urgent attention" deltaTone="down" />
        <StatCard icon={<IndianRupee size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Total Cost" value={`₹${(totalCost / 1000).toFixed(1)}K`} delta="All requests" deltaTone="neutral" />
      </div>

      {/* Create Request Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Create Maintenance Request</h3>
              <button onClick={() => setShowCreateModal(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Title</label>
                  <input value={newRequest.title} onChange={e => setNewRequest({...newRequest, title: e.target.value})} placeholder="e.g. Leaking tap in bathroom" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
                <div className="col-span-2">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Description</label>
                  <textarea value={newRequest.description} onChange={e => setNewRequest({...newRequest, description: e.target.value})} placeholder="Detailed description..." className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" rows={3} />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Category</label>
                  <select value={newRequest.category} onChange={e => setNewRequest({...newRequest, category: e.target.value as MaintenanceCategory})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Priority</label>
                  <select value={newRequest.priority} onChange={e => setNewRequest({...newRequest, priority: e.target.value as MaintenancePriority})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                    <option value="Critical">Critical</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Location</label>
                  <select value={newRequest.location} onChange={e => setNewRequest({...newRequest, location: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                    <option value="Block A">Block A</option>
                    <option value="Block B">Block B</option>
                    <option value="Block C">Block C</option>
                    <option value="Common Area">Common Area</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Room No.</label>
                  <input value={newRequest.roomNo} onChange={e => setNewRequest({...newRequest, roomNo: e.target.value})} placeholder="e.g. A-101" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
                <div className="col-span-2">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Reported By</label>
                  <input value={newRequest.reportedBy} onChange={e => setNewRequest({...newRequest, reportedBy: e.target.value})} placeholder="Name of reporter" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
              </div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleCreateRequest} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                  <Plus size={16} className="inline mr-1" /> Create Request
                </button>
                <button onClick={() => setShowCreateModal(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Assign Staff Modal */}
      {showAssignModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Assign Maintenance Staff</h3>
              <button onClick={() => setShowAssignModal(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Select Staff</label>
                <select value={assignStaff} onChange={e => setAssignStaff(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option value="">Choose staff member...</option>
                  {STAFF.filter(s => s.role === "Maintenance" || s.role === "Warden" || s.role === "Support Staff").map(s => (
                    <option key={s.id} value={s.name}>{s.name} ({s.role})</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleAssignStaff} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                  <UserCheck size={16} className="inline mr-1" /> Assign Staff
                </button>
                <button onClick={() => setShowAssignModal(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Maintenance Requests</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filteredRequests.length} of {requests.length} requests</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <label className="relative">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search requests..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as MaintenanceStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option>
              <option value="Reported">Reported</option><option value="Assigned">Assigned</option>
              <option value="In Progress">In Progress</option><option value="Resolved">Resolved</option>
              <option value="Closed">Closed</option><option value="On Hold">On Hold</option>
            </select>
            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value as MaintenanceCategory | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Categories</option>
              {categories.map((cat) => (<option key={cat} value={cat}>{cat}</option>))}
            </select>
            <button onClick={() => setShowCreateModal(true)} className="flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition">
              <Plus size={16} /> New Request
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Request</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Location</th>
                <th className="px-4 py-3 font-semibold">Reported By</th>
                <th className="px-4 py-3 font-semibold">Priority</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filteredRequests.map((req) => (
                <tr key={req.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-semibold text-slate-700 dark:text-slate-100">{req.title}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5 max-w-[200px] truncate">{req.description}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
                      {categoryIcons[req.category]} {req.category}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <Building2 size={12} className="text-gold shrink-0" />
                      <div><p className="font-medium text-slate-700 dark:text-slate-200">{req.location}</p><p className="text-[10px] text-slate-400">{req.roomNo}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full gold-gradient text-[9px] font-bold text-navy-950">{req.reportedBy.split(" ").map((p) => p[0]).join("")}</span>
                      <div><p className="font-medium text-slate-700 dark:text-slate-200">{req.reportedBy}</p><p className="text-[10px] text-slate-400">{req.reportedDate}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${priorityColors[req.priority]}`}><Flag size={10} /> {req.priority}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[req.status]}`}>{statusIcons[req.status]} {req.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => openDetail(req)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="View Details"><Eye size={14} className="text-slate-500" /></button>
                      {req.status === "Reported" && (
                        <button onClick={() => { setAssigningId(req.id); setAssignStaff(""); setShowAssignModal(true); }} className="rounded-lg border border-blue-200 p-1.5 hover:bg-blue-50 dark:border-blue-700/30 dark:hover:bg-blue-900/20 transition" title="Assign"><UserCheck size={14} className="text-blue-600" /></button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {!filteredRequests.length && (
                <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">No maintenance requests match the selected filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {showModal && selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Maintenance Request Details</h3>
              <button onClick={() => setShowModal(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">{selectedRequest.id}</span>
                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[selectedRequest.status]}`}>{selectedRequest.status}</span>
              </div>
              <h4 className="text-[16px] font-semibold text-slate-800 dark:text-white">{selectedRequest.title}</h4>
              <p className="text-[13px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3">{selectedRequest.description}</p>
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Category</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRequest.category}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Priority</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRequest.priority}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Location</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRequest.location} · {selectedRequest.roomNo}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Reported By</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRequest.reportedBy}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Reported Date</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRequest.reportedDate}</p></div>
                {selectedRequest.assignedTo && <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Assigned To</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRequest.assignedTo}</p></div>}
                {selectedRequest.resolvedDate && <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Resolved Date</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRequest.resolvedDate}</p></div>}
                {(selectedRequest.estimatedCost ?? 0) > 0 && <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Est. Cost</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">₹{selectedRequest.estimatedCost?.toLocaleString()}</p></div>}
                {(selectedRequest.actualCost ?? 0) > 0 && <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Actual Cost</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">₹{selectedRequest.actualCost?.toLocaleString()}</p></div>}
              </div>
              {selectedRequest.remarks && (
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Remarks</p><p className="text-[13px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3 mt-1">{selectedRequest.remarks}</p></div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}