"use client";

import { useMemo, useState } from "react";
import {
  Sparkles,
  Search,
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  Eye,
  Edit3,
  Building2,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

type CleaningStatus = "Scheduled" | "In Progress" | "Completed" | "Missed" | "Pending Inspection";
type CleaningZone = "Block A" | "Block B" | "Block C" | "Kitchen" | "Common Areas" | "Garden";

interface CleaningTask {
  id: string;
  zone: CleaningZone;
  area: string;
  assignedTo: string;
  staffId: string;
  task: string;
  frequency: "Daily" | "Weekly" | "Monthly";
  status: CleaningStatus;
  scheduledDate: string;
  completedDate?: string;
  remarks?: string;
  inspectedBy?: string;
}

const CLEANING_TASKS: CleaningTask[] = [
  { id: "CLN-001", zone: "Block A", area: "Corridors Floor 1-3", assignedTo: "Anjali Singh", staffId: "STF-2003", task: "Sweep, mop and disinfect all corridors", frequency: "Daily", status: "Completed", scheduledDate: "24 Jul 2026", completedDate: "24 Jul 2026", inspectedBy: "Vikram Sharma" },
  { id: "CLN-002", zone: "Block A", area: "Bathrooms Ground Floor", assignedTo: "Anjali Singh", staffId: "STF-2003", task: "Deep clean bathrooms including tiles and fixtures", frequency: "Daily", status: "Completed", scheduledDate: "24 Jul 2026", completedDate: "24 Jul 2026" },
  { id: "CLN-003", zone: "Block B", area: "Common Room & Lounge", assignedTo: "Anjali Singh", staffId: "STF-2003", task: "Clean furniture, dust surfaces, mop floor", frequency: "Daily", status: "In Progress", scheduledDate: "24 Jul 2026", remarks: "Working on lounge area currently" },
  { id: "CLN-004", zone: "Block C", area: "Staircases & Railings", assignedTo: "Anjali Singh", staffId: "STF-2003", task: "Sweep stairs, wipe railings and window sills", frequency: "Weekly", status: "Scheduled", scheduledDate: "26 Jul 2026" },
  { id: "CLN-005", zone: "Kitchen", area: "Main Kitchen Area", assignedTo: "Deepak Singh", staffId: "STF-2006", task: "Clean stoves, exhaust fans, storage racks and floor", frequency: "Daily", status: "Completed", scheduledDate: "24 Jul 2026", completedDate: "24 Jul 2026", inspectedBy: "Vikram Sharma" },
  { id: "CLN-006", zone: "Kitchen", area: "Dining Hall", assignedTo: "Deepak Singh", staffId: "STF-2006", task: "Clean tables, chairs, serving counters and floor", frequency: "Daily", status: "In Progress", scheduledDate: "24 Jul 2026", remarks: "Post-lunch cleanup in progress" },
  { id: "CLN-007", zone: "Common Areas", area: "Main Entrance & Reception", assignedTo: "Anjali Singh", staffId: "STF-2003", task: "Dust, sweep and mop entrance area and reception", frequency: "Daily", status: "Scheduled", scheduledDate: "25 Jul 2026" },
  { id: "CLN-008", zone: "Common Areas", area: "Laundry Room", assignedTo: "Anjali Singh", staffId: "STF-2003", task: "Clean washing machines, dryers and sorting area", frequency: "Weekly", status: "Missed", scheduledDate: "23 Jul 2026", remarks: "Missed due to staff shortage" },
  { id: "CLN-009", zone: "Garden", area: "Garden & Pathways", assignedTo: "Anjali Singh", staffId: "STF-2003", task: "Sweep pathways, empty trash bins, water plants", frequency: "Daily", status: "Pending Inspection", scheduledDate: "24 Jul 2026", completedDate: "24 Jul 2026" },
  { id: "CLN-010", zone: "Block B", area: "Bathrooms Floor 1-2", assignedTo: "Anjali Singh", staffId: "STF-2003", task: "Deep clean bathrooms including shower areas", frequency: "Daily", status: "Scheduled", scheduledDate: "25 Jul 2026" },
];

const zones = [...new Set(CLEANING_TASKS.map((t) => t.zone))] as CleaningZone[];

const statusColors: Record<CleaningStatus, string> = {
  Scheduled: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
  "In Progress": "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Completed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Missed: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  "Pending Inspection": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
};

const statusIcons: Record<CleaningStatus, React.ReactNode> = {
  Scheduled: <Clock size={12} />,
  "In Progress": <AlertTriangle size={12} />,
  Completed: <CheckCircle2 size={12} />,
  Missed: <XCircle size={12} />,
  "Pending Inspection": <AlertTriangle size={12} />,
};

export default function CleaningManagementPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<CleaningStatus | "All">("All");
  const [zoneFilter, setZoneFilter] = useState<CleaningZone | "All">("All");
  const [selectedTask, setSelectedTask] = useState<CleaningTask | null>(null);
  const [showModal, setShowModal] = useState(false);

  const completedCount = CLEANING_TASKS.filter((t) => t.status === "Completed").length;
  const inProgressCount = CLEANING_TASKS.filter((t) => t.status === "In Progress").length;
  const missedCount = CLEANING_TASKS.filter((t) => t.status === "Missed").length;
  const pendingInspection = CLEANING_TASKS.filter((t) => t.status === "Pending Inspection").length;

  const filteredTasks = useMemo(() => {
    return CLEANING_TASKS.filter((t) => {
      const matchesQuery = `${t.zone} ${t.area} ${t.task} ${t.assignedTo} ${t.id}`.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === "All" || t.status === statusFilter;
      const matchesZone = zoneFilter === "All" || t.zone === zoneFilter;
      return matchesQuery && matchesStatus && matchesZone;
    });
  }, [query, statusFilter, zoneFilter]);

  const openDetail = (task: CleaningTask) => {
    setSelectedTask(task);
    setShowModal(true);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Staff Operations · Cleaning Management" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Sparkles size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Completed" value={String(completedCount)} delta={`${Math.round((completedCount / CLEANING_TASKS.length) * 100)}% rate`} deltaTone="up" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="In Progress" value={String(inProgressCount)} delta="Active cleaning" deltaTone="up" />
        <StatCard icon={<XCircle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Missed" value={String(missedCount)} delta="Needs attention" deltaTone="down" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending Inspection" value={String(pendingInspection)} delta="Awaiting sign-off" deltaTone="neutral" />
      </div>

      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Cleaning Schedule</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filteredTasks.length} of {CLEANING_TASKS.length} tasks</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <label className="relative">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search cleaning tasks..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as CleaningStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option>
              <option value="Scheduled">Scheduled</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Missed">Missed</option>
              <option value="Pending Inspection">Pending Inspection</option>
            </select>
            <select value={zoneFilter} onChange={(e) => setZoneFilter(e.target.value as CleaningZone | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Zones</option>
              {zones.map((zone) => (<option key={zone} value={zone}>{zone}</option>))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Task</th>
                <th className="px-4 py-3 font-semibold">Zone / Area</th>
                <th className="px-4 py-3 font-semibold">Assigned To</th>
                <th className="px-4 py-3 font-semibold">Frequency</th>
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filteredTasks.map((task) => (
                <tr key={task.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-semibold text-slate-700 dark:text-slate-100">{task.task}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{task.id}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <Building2 size={12} className="text-gold shrink-0" />
                      <div>
                        <p className="font-medium text-slate-700 dark:text-slate-200">{task.zone}</p>
                        <p className="text-[11px] text-slate-400">{task.area}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full gold-gradient text-[9px] font-bold text-navy-950">
                        {task.assignedTo.split(" ").map((p) => p[0]).join("")}
                      </span>
                      <span className="text-slate-700 dark:text-slate-200">{task.assignedTo}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                      task.frequency === "Daily" ? "bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-300" :
                      task.frequency === "Weekly" ? "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300" :
                      "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300"
                    }`}>{task.frequency}</span>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{task.scheduledDate}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[task.status]}`}>
                      {statusIcons[task.status]} {task.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => openDetail(task)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="View Details"><Eye size={14} className="text-slate-500" /></button>
                      <button className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="Edit"><Edit3 size={14} className="text-slate-500" /></button>
                      {task.status === "Pending Inspection" && (
                        <button className="rounded-lg border border-emerald-200 p-1.5 hover:bg-emerald-50 dark:border-emerald-700/30 dark:hover:bg-emerald-900/20 transition" title="Approve"><CheckCircle2 size={14} className="text-emerald-600" /></button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {!filteredTasks.length && (
                <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">No cleaning tasks match the selected filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {showModal && selectedTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Cleaning Task Details</h3>
              <button onClick={() => setShowModal(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">{selectedTask.id}</span>
                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[selectedTask.status]}`}>{selectedTask.status}</span>
              </div>
              <h4 className="text-[16px] font-semibold text-slate-800 dark:text-white">{selectedTask.task}</h4>
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Zone</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedTask.zone}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Area</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedTask.area}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Assigned To</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedTask.assignedTo}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Frequency</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedTask.frequency}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Scheduled Date</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedTask.scheduledDate}</p></div>
                {selectedTask.completedDate && <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Completed Date</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedTask.completedDate}</p></div>}
                {selectedTask.inspectedBy && <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Inspected By</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedTask.inspectedBy}</p></div>}
              </div>
              {selectedTask.remarks && (
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Remarks</p><p className="text-[13px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3 mt-1">{selectedTask.remarks}</p></div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}