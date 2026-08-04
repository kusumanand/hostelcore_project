"use client";

import { useMemo, useState } from "react";
import {
  Hammer, Search, CheckCircle2, Clock, AlertTriangle, XCircle,
  Eye, Edit3, Building2, CalendarDays, Wrench, Zap, Thermometer, Droplets, Plus,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

type PMStatus = "Scheduled" | "In Progress" | "Completed" | "Overdue" | "Cancelled";
type PMCategory = "Electrical" | "Plumbing" | "AC" | "Fire Safety" | "Structural" | "Pest Control" | "Generator" | "Water Treatment";

interface PMTask {
  id: string; task: string; category: PMCategory; location: string;
  frequency: "Weekly" | "Monthly" | "Quarterly" | "Half-Yearly" | "Yearly";
  assignedTo: string; scheduledDate: string; dueDate: string;
  status: PMStatus; completedDate?: string; inspectedBy?: string; notes?: string;
}

const INITIAL_TASKS: PMTask[] = [
  { id: "PM-001", task: "Fire extinguisher inspection", category: "Fire Safety", location: "All Blocks", frequency: "Monthly", assignedTo: "Mohit Patel", scheduledDate: "01 Aug 2026", dueDate: "05 Aug 2026", status: "Scheduled" },
  { id: "PM-002", task: "AC filter cleaning", category: "AC", location: "Block A, B, C", frequency: "Monthly", assignedTo: "Mohit Patel", scheduledDate: "25 Jul 2026", dueDate: "28 Jul 2026", status: "Scheduled" },
  { id: "PM-003", task: "Generator maintenance & oil change", category: "Generator", location: "Generator Room", frequency: "Quarterly", assignedTo: "Mohit Patel", scheduledDate: "15 Jul 2026", dueDate: "20 Jul 2026", status: "Completed", completedDate: "18 Jul 2026", inspectedBy: "Vikram Sharma" },
  { id: "PM-004", task: "Water tank cleaning", category: "Water Treatment", location: "All Blocks - Rooftop", frequency: "Quarterly", assignedTo: "Anjali Singh", scheduledDate: "10 Aug 2026", dueDate: "15 Aug 2026", status: "Scheduled" },
  { id: "PM-005", task: "Electrical panel inspection", category: "Electrical", location: "Main Switch Room", frequency: "Monthly", assignedTo: "Mohit Patel", scheduledDate: "20 Jul 2026", dueDate: "25 Jul 2026", status: "In Progress", notes: "Checking all breakers and wiring" },
  { id: "PM-006", task: "Pest control treatment", category: "Pest Control", location: "All Blocks", frequency: "Monthly", assignedTo: "External Vendor", scheduledDate: "28 Jul 2026", dueDate: "30 Jul 2026", status: "Scheduled" },
  { id: "PM-007", task: "Roof waterproofing check", category: "Structural", location: "Block C Roof", frequency: "Half-Yearly", assignedTo: "Mohit Patel", scheduledDate: "05 Jul 2026", dueDate: "10 Jul 2026", status: "Completed", completedDate: "08 Jul 2026", inspectedBy: "Vikram Sharma" },
  { id: "PM-008", task: "Plumbing line inspection", category: "Plumbing", location: "All Blocks", frequency: "Monthly", assignedTo: "Mohit Patel", scheduledDate: "22 Jul 2026", dueDate: "26 Jul 2026", status: "Overdue", notes: "Reschedule needed - staff on leave" },
  { id: "PM-009", task: "Smoke detector testing", category: "Fire Safety", location: "All Blocks", frequency: "Monthly", assignedTo: "Mohit Patel", scheduledDate: "15 Jul 2026", dueDate: "20 Jul 2026", status: "Completed", completedDate: "16 Jul 2026" },
  { id: "PM-010", task: "Annual electrical safety audit", category: "Electrical", location: "Entire Campus", frequency: "Yearly", assignedTo: "External Auditor", scheduledDate: "01 Sep 2026", dueDate: "15 Sep 2026", status: "Scheduled" },
  { id: "PM-011", task: "Sewage line cleaning", category: "Plumbing", location: "All Blocks", frequency: "Quarterly", assignedTo: "External Vendor", scheduledDate: "12 Jul 2026", dueDate: "15 Jul 2026", status: "Completed", completedDate: "14 Jul 2026" },
  { id: "PM-012", task: "Water pump maintenance", category: "Water Treatment", location: "Pump House", frequency: "Monthly", assignedTo: "Mohit Patel", scheduledDate: "18 Jul 2026", dueDate: "22 Jul 2026", status: "Overdue", notes: "Waiting for spare parts" },
];

const categoryIcons: Record<PMCategory, React.ReactNode> = {
  Electrical: <Zap size={14} />, Plumbing: <Droplets size={14} />, AC: <Thermometer size={14} />,
  "Fire Safety": <AlertTriangle size={14} />, Structural: <Building2 size={14} />,
  "Pest Control": <AlertTriangle size={14} />, Generator: <Wrench size={14} />, "Water Treatment": <Droplets size={14} />,
};

const statusColors: Record<PMStatus, string> = {
  Scheduled: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  "In Progress": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Completed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Overdue: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Cancelled: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
};

const freqColors: Record<string, string> = {
  Weekly: "bg-orange-50 text-orange-700", Monthly: "bg-blue-50 text-blue-700",
  Quarterly: "bg-purple-50 text-purple-700", "Half-Yearly": "bg-indigo-50 text-indigo-700", Yearly: "bg-rose-50 text-rose-700",
};

const categories: PMCategory[] = ["Electrical", "Plumbing", "AC", "Fire Safety", "Structural", "Pest Control", "Generator", "Water Treatment"];

export default function PreventiveMaintenancePage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<PMStatus | "All">("All");
  const [tasks, setTasks] = useState<PMTask[]>(INITIAL_TASKS);
  const [showCreate, setShowCreate] = useState(false);
  const [showDetail, setShowDetail] = useState<PMTask | null>(null);
  const [newForm, setNewForm] = useState({ task: "", category: "Electrical" as PMCategory, location: "", frequency: "Monthly" as PMTask["frequency"], assignedTo: "", scheduledDate: "", dueDate: "", notes: "" });

  const scheduled = tasks.filter((t) => t.status === "Scheduled").length;
  const completed = tasks.filter((t) => t.status === "Completed").length;
  const overdue = tasks.filter((t) => t.status === "Overdue").length;
  const inProgress = tasks.filter((t) => t.status === "In Progress").length;

  const filtered = useMemo(() => {
    return tasks.filter((t) => {
      const mq = `${t.task} ${t.category} ${t.location} ${t.assignedTo}`.toLowerCase().includes(query.toLowerCase());
      const ms = statusFilter === "All" || t.status === statusFilter;
      return mq && ms;
    });
  }, [query, statusFilter, tasks]);

  const handleCreate = () => {
    if (!newForm.task || !newForm.location) return;
    const newTask: PMTask = {
      id: `PM-${String(tasks.length + 1).padStart(3, "0")}`,
      task: newForm.task, category: newForm.category, location: newForm.location,
      frequency: newForm.frequency, assignedTo: newForm.assignedTo || "Unassigned",
      scheduledDate: newForm.scheduledDate || new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      dueDate: newForm.dueDate || new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      status: "Scheduled", notes: newForm.notes || undefined,
    };
    setTasks((prev) => [newTask, ...prev]);
    setShowCreate(false);
    setNewForm({ task: "", category: "Electrical", location: "", frequency: "Monthly", assignedTo: "", scheduledDate: "", dueDate: "", notes: "" });
  };

  const handleStatusUpdate = (id: string, status: PMStatus) => {
    setTasks((prev) => prev.map((t) => t.id === id ? { ...t, status, completedDate: status === "Completed" ? new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : t.completedDate } : t));
  };

  const handleDelete = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Hostel Management · Preventive Maintenance" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<CalendarDays size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Scheduled" value={String(scheduled)} delta="Upcoming tasks" deltaTone="neutral" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="In Progress" value={String(inProgress)} delta="Active tasks" deltaTone="up" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Completed" value={String(completed)} delta={`${Math.round((completed / tasks.length) * 100)}% rate`} deltaTone="up" />
        <StatCard icon={<XCircle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Overdue" value={String(overdue)} delta="Needs attention" deltaTone="down" />
      </div>

      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div><h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Preventive Maintenance Tasks</h2><p className="mt-0.5 text-[12px] text-slate-500">{filtered.length} tasks</p></div>
          <div className="flex flex-col sm:flex-row gap-2">
            <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition"><Plus size={16} /> Add Task</button>
            <label className="relative">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search tasks..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as PMStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option><option value="Scheduled">Scheduled</option><option value="In Progress">In Progress</option><option value="Completed">Completed</option><option value="Overdue">Overdue</option><option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Task</th><th className="px-4 py-3 font-semibold">Category</th><th className="px-4 py-3 font-semibold">Location</th><th className="px-4 py-3 font-semibold">Frequency</th><th className="px-4 py-3 font-semibold">Due Date</th><th className="px-4 py-3 font-semibold">Assigned To</th><th className="px-4 py-3 font-semibold">Status</th><th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map((t) => (
                <tr key={t.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                  <td className="px-4 py-3"><p className="font-semibold text-slate-700 dark:text-slate-100">{t.task}</p><p className="text-[11px] text-slate-400">{t.id}</p></td>
                  <td className="px-4 py-3"><span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">{categoryIcons[t.category]} {t.category}</span></td>
                  <td className="px-4 py-3 text-slate-500">{t.location}</td>
                  <td className="px-4 py-3"><span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${freqColors[t.frequency]}`}>{t.frequency}</span></td>
                  <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{t.dueDate}</td>
                  <td className="px-4 py-3"><div className="flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-full gold-gradient text-[9px] font-bold text-navy-950">{t.assignedTo.split(" ").map((p) => p[0]).join("")}</span><span className="text-slate-700 dark:text-slate-200">{t.assignedTo}</span></div></td>
                  <td className="px-4 py-3"><span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[t.status]}`}>{t.status === "Completed" ? <CheckCircle2 size={12} /> : t.status === "Overdue" ? <XCircle size={12} /> : t.status === "In Progress" ? <AlertTriangle size={12} /> : <Clock size={12} />}{t.status}</span></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => setShowDetail(t)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><Eye size={14} className="text-slate-500" /></button>
                      {t.status === "Scheduled" && <button onClick={() => handleStatusUpdate(t.id, "In Progress")} className="rounded-lg border border-blue-200 p-1.5 hover:bg-blue-50 dark:border-blue-800 dark:hover:bg-blue-900/20 transition" title="Start"><AlertTriangle size={14} className="text-blue-600" /></button>}
                      {(t.status === "In Progress" || t.status === "Overdue") && <button onClick={() => handleStatusUpdate(t.id, "Completed")} className="rounded-lg border border-emerald-200 p-1.5 hover:bg-emerald-50 dark:border-emerald-800 dark:hover:bg-emerald-900/20 transition" title="Complete"><CheckCircle2 size={14} className="text-emerald-600" /></button>}
                      <button onClick={() => handleDelete(t.id)} className="rounded-lg border border-rose-200 p-1.5 hover:bg-rose-50 dark:border-rose-800 dark:hover:bg-rose-900/20 transition"><XCircle size={14} className="text-rose-500" /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {!filtered.length && <tr><td colSpan={8} className="px-4 py-10 text-center text-sm text-slate-400">No tasks match the selected filters.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Add Maintenance Task</h3>
              <button onClick={() => setShowCreate(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Task Name</label><input value={newForm.task} onChange={(e) => setNewForm({...newForm, task: e.target.value})} placeholder="e.g. AC filter cleaning" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Category</label>
                  <select value={newForm.category} onChange={(e) => setNewForm({...newForm, category: e.target.value as PMCategory})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                    {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select></div>
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Frequency</label>
                  <select value={newForm.frequency} onChange={(e) => setNewForm({...newForm, frequency: e.target.value as PMTask["frequency"]})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                    <option value="Weekly">Weekly</option><option value="Monthly">Monthly</option><option value="Quarterly">Quarterly</option><option value="Half-Yearly">Half-Yearly</option><option value="Yearly">Yearly</option>
                  </select></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Location</label><input value={newForm.location} onChange={(e) => setNewForm({...newForm, location: e.target.value})} placeholder="e.g. Block A" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Assigned To</label><input value={newForm.assignedTo} onChange={(e) => setNewForm({...newForm, assignedTo: e.target.value})} placeholder="Staff name" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Scheduled Date</label><input type="date" value={newForm.scheduledDate} onChange={(e) => setNewForm({...newForm, scheduledDate: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Due Date</label><input type="date" value={newForm.dueDate} onChange={(e) => setNewForm({...newForm, dueDate: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
              </div>
              <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Notes</label><textarea value={newForm.notes} onChange={(e) => setNewForm({...newForm, notes: e.target.value})} rows={2} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200 resize-none" /></div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleCreate} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">Save Task</button>
                <button onClick={() => setShowCreate(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Task Details</h3>
              <button onClick={() => setShowDetail(null)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between"><span className="text-[11px] font-semibold text-slate-500 uppercase">{showDetail.id}</span><span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[showDetail.status]}`}>{showDetail.status}</span></div>
              <h4 className="text-[16px] font-semibold text-slate-800 dark:text-white">{showDetail.task}</h4>
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Category</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.category}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Location</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.location}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Frequency</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.frequency}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Assigned To</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.assignedTo}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Scheduled Date</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.scheduledDate}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Due Date</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.dueDate}</p></div>
                {showDetail.completedDate && <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Completed Date</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.completedDate}</p></div>}
                {showDetail.inspectedBy && <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Inspected By</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.inspectedBy}</p></div>}
              </div>
              {showDetail.notes && <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Notes</p><p className="text-[13px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3 mt-1">{showDetail.notes}</p></div>}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
