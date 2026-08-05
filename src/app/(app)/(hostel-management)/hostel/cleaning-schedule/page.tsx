"use client";

import { useMemo, useState } from "react";
import { CalendarDays, Search, CheckCircle2, Clock, AlertTriangle, XCircle, Eye, Building2, User, Plus } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

type CleaningStatus = "Scheduled" | "In Progress" | "Completed" | "Skipped";
type AreaType = "Room" | "Corridor" | "Bathroom" | "Common Area" | "Kitchen" | "Garden" | "Other";

interface CleaningTask {
  id: string; area: string; areaType: AreaType; block: string; floor: string;
  assignedTo: string; scheduledDate: string; timeSlot: string;
  status: CleaningStatus; completedDate?: string; remarks?: string;
}

const INITIAL_TASKS: CleaningTask[] = [
  { id: "CLN-001", area: "Corridor A-1", areaType: "Corridor", block: "Block A", floor: "1st Floor", assignedTo: "Anjali Singh", scheduledDate: "25 Jul 2026", timeSlot: "06:00 - 08:00", status: "Scheduled" },
  { id: "CLN-002", area: "Bathroom B-2", areaType: "Bathroom", block: "Block B", floor: "2nd Floor", assignedTo: "Anjali Singh", scheduledDate: "25 Jul 2026", timeSlot: "08:00 - 10:00", status: "Scheduled" },
  { id: "CLN-003", area: "Common Room C-1", areaType: "Common Area", block: "Block C", floor: "Ground Floor", assignedTo: "Anjali Singh", scheduledDate: "24 Jul 2026", timeSlot: "06:00 - 08:00", status: "Completed", completedDate: "24 Jul 2026", remarks: "All cleaned" },
  { id: "CLN-004", area: "Kitchen Main", areaType: "Kitchen", block: "Mess Block", floor: "Ground Floor", assignedTo: "Deepak Singh", scheduledDate: "24 Jul 2026", timeSlot: "10:00 - 12:00", status: "Completed", completedDate: "24 Jul 2026" },
  { id: "CLN-005", area: "Garden Area", areaType: "Garden", block: "Block A", floor: "Ground Floor", assignedTo: "Anjali Singh", scheduledDate: "25 Jul 2026", timeSlot: "14:00 - 16:00", status: "Scheduled" },
  { id: "CLN-006", area: "Corridor A-2", areaType: "Corridor", block: "Block A", floor: "2nd Floor", assignedTo: "Anjali Singh", scheduledDate: "24 Jul 2026", timeSlot: "06:00 - 08:00", status: "In Progress", remarks: "Still cleaning" },
  { id: "CLN-007", area: "Bathroom A-1", areaType: "Bathroom", block: "Block A", floor: "1st Floor", assignedTo: "Anjali Singh", scheduledDate: "23 Jul 2026", timeSlot: "08:00 - 10:00", status: "Skipped", remarks: "Water supply issue" },
  { id: "CLN-008", area: "Guest Room G-01", areaType: "Room", block: "Block A", floor: "Ground Floor", assignedTo: "Anjali Singh", scheduledDate: "25 Jul 2026", timeSlot: "10:00 - 11:00", status: "Scheduled" },
];

const statusColors: Record<CleaningStatus, string> = {
  Scheduled: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  "In Progress": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Completed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Skipped: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

export default function CleaningSchedulePage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<CleaningStatus | "All">("All");
  const [tasks, setTasks] = useState<CleaningTask[]>(INITIAL_TASKS);
  const [showCreate, setShowCreate] = useState(false);
  const [showDetail, setShowDetail] = useState<CleaningTask | null>(null);
  const [newForm, setNewForm] = useState({ area: "", areaType: "Room" as AreaType, block: "", floor: "", assignedTo: "", scheduledDate: "", timeSlot: "", remarks: "" });

  const scheduled = tasks.filter((t) => t.status === "Scheduled").length;
  const completed = tasks.filter((t) => t.status === "Completed").length;
  const inProgress = tasks.filter((t) => t.status === "In Progress").length;

  const filtered = useMemo(() => {
    return tasks.filter((t) => {
      const mq = (t.area + " " + t.block + " " + t.assignedTo + " " + t.areaType).toLowerCase().includes(query.toLowerCase());
      const ms = statusFilter === "All" || t.status === statusFilter;
      return mq && ms;
    });
  }, [query, statusFilter, tasks]);

  const handleCreate = () => {
    if (!newForm.area || !newForm.block || !newForm.assignedTo) return;
    const newTask: CleaningTask = {
      id: "CLN-" + String(tasks.length + 1).padStart(3, "0"),
      area: newForm.area, areaType: newForm.areaType, block: newForm.block,
      floor: newForm.floor || "Ground Floor", assignedTo: newForm.assignedTo,
      scheduledDate: newForm.scheduledDate || new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      timeSlot: newForm.timeSlot || "06:00 - 08:00", status: "Scheduled",
      remarks: newForm.remarks || undefined,
    };
    setTasks((prev) => [newTask, ...prev]);
    setShowCreate(false);
    setNewForm({ area: "", areaType: "Room", block: "", floor: "", assignedTo: "", scheduledDate: "", timeSlot: "", remarks: "" });
  };

  const handleStatusUpdate = (id: string, status: CleaningStatus) => {
    setTasks((prev) => prev.map((t) => t.id === id ? { ...t, status, completedDate: status === "Completed" ? new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : t.completedDate } : t));
  };

  const handleDelete = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Hostel Management · Cleaning Schedule" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<CalendarDays size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Scheduled" value={String(scheduled)} delta="Upcoming" deltaTone="neutral" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="In Progress" value={String(inProgress)} delta="Active" deltaTone="up" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Completed" value={String(completed)} delta={String(Math.round((completed / tasks.length) * 100)) + "%"} deltaTone="up" />
        <StatCard icon={<User size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Staff" value={String(new Set(tasks.map((t) => t.assignedTo)).size)} delta="Active cleaners" deltaTone="neutral" />
      </div>
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div><h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Cleaning Tasks</h2><p className="mt-0.5 text-[12px] text-slate-400">{filtered.length} tasks</p></div>
          <div className="flex flex-col sm:flex-row gap-2">
            <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition"><Plus size={16} /> Add Task</button>
            <label className="relative"><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" /><Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /></label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as CleaningStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option><option value="Scheduled">Scheduled</option><option value="In Progress">In Progress</option><option value="Completed">Completed</option><option value="Skipped">Skipped</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">Area</th><th className="px-4 py-3 font-semibold">Location</th><th className="px-4 py-3 font-semibold">Assigned To</th><th className="px-4 py-3 font-semibold">Date</th><th className="px-4 py-3 font-semibold">Time</th><th className="px-4 py-3 font-semibold">Status</th><th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map((t) => (
                <tr key={t.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                  <td className="px-4 py-3"><p className="font-semibold text-slate-700 dark:text-slate-100">{t.area}</p><p className="text-[11px] text-slate-400">{t.areaType}</p></td>
                  <td className="px-4 py-3"><div className="flex items-center gap-1.5"><Building2 size={12} className="text-gold" /><div><p className="font-medium text-slate-700 dark:text-slate-200">{t.block}</p><p className="text-[11px] text-slate-400">{t.floor}</p></div></div></td>
                  <td className="px-4 py-3"><div className="flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-full gold-gradient text-[9px] font-bold text-navy-950">{t.assignedTo.split(" ").map((p) => p[0]).join("")}</span><span className="text-slate-700 dark:text-slate-200">{t.assignedTo}</span></div></td>
                  <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{t.scheduledDate}</td>
                  <td className="px-4 py-3 text-slate-500">{t.timeSlot}</td>
                  <td className="px-4 py-3"><span className={"inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold " + statusColors[t.status]}>{t.status === "Completed" ? <CheckCircle2 size={12} /> : t.status === "In Progress" ? <AlertTriangle size={12} /> : <Clock size={12} />}{t.status}</span></td>
                  <td className="px-4 py-3"><div className="flex gap-1">
                    <button onClick={() => setShowDetail(t)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><Eye size={14} className="text-slate-500" /></button>
                    {t.status === "Scheduled" && <button onClick={() => handleStatusUpdate(t.id, "In Progress")} className="rounded-lg border border-blue-200 p-1.5 hover:bg-blue-50 dark:border-blue-800 dark:hover:bg-blue-900/20 transition"><AlertTriangle size={14} className="text-blue-600" /></button>}
                    {(t.status === "In Progress" || t.status === "Scheduled") && <button onClick={() => handleStatusUpdate(t.id, "Completed")} className="rounded-lg border border-emerald-200 p-1.5 hover:bg-emerald-50 dark:border-emerald-800 dark:hover:bg-emerald-900/20 transition"><CheckCircle2 size={14} className="text-emerald-600" /></button>}
                    <button onClick={() => handleDelete(t.id)} className="rounded-lg border border-rose-200 p-1.5 hover:bg-rose-50 dark:border-rose-800 dark:hover:bg-rose-900/20 transition"><XCircle size={14} className="text-rose-500" /></button>
                  </div></td>
                </tr>
              ))}
              {!filtered.length && <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">No tasks match.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Add Cleaning Task</h3>
              <button onClick={() => setShowCreate(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Area</label><input value={newForm.area} onChange={(e) => setNewForm({...newForm, area: e.target.value})} placeholder="e.g. Corridor A-1" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Area Type</label>
                  <select value={newForm.areaType} onChange={(e) => setNewForm({...newForm, areaType: e.target.value as AreaType})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                    <option value="Room">Room</option><option value="Corridor">Corridor</option><option value="Bathroom">Bathroom</option><option value="Common Area">Common Area</option><option value="Kitchen">Kitchen</option><option value="Garden">Garden</option><option value="Other">Other</option>
                  </select></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Block</label><input value={newForm.block} onChange={(e) => setNewForm({...newForm, block: e.target.value})} placeholder="Block A" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Floor</label><input value={newForm.floor} onChange={(e) => setNewForm({...newForm, floor: e.target.value})} placeholder="1st Floor" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Assigned To</label><input value={newForm.assignedTo} onChange={(e) => setNewForm({...newForm, assignedTo: e.target.value})} placeholder="Staff name" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Date</label><input type="date" value={newForm.scheduledDate} onChange={(e) => setNewForm({...newForm, scheduledDate: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
              </div>
              <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Time Slot</label><input value={newForm.timeSlot} onChange={(e) => setNewForm({...newForm, timeSlot: e.target.value})} placeholder="e.g. 06:00 - 08:00" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
              <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Remarks</label><textarea value={newForm.remarks} onChange={(e) => setNewForm({...newForm, remarks: e.target.value})} rows={2} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200 resize-none" /></div>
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
              <div className="flex items-center justify-between"><span className="text-[11px] font-semibold text-slate-500 uppercase">{showDetail.id}</span><span className={"inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold " + statusColors[showDetail.status]}>{showDetail.status}</span></div>
              <h4 className="text-[16px] font-semibold text-slate-800 dark:text-white">{showDetail.area}</h4>
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Type</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.areaType}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Block</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.block}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Floor</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.floor}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Assigned</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.assignedTo}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Date</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.scheduledDate}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Time</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.timeSlot}</p></div>
                {showDetail.completedDate && <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Completed</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.completedDate}</p></div>}
              </div>
              {showDetail.remarks && <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Remarks</p><p className="text-[13px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3 mt-1">{showDetail.remarks}</p></div>}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
