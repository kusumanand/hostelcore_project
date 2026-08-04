"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Clock, AlertCircle, ListChecks, Calendar, User, Flag, ArrowRight, XCircle } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

type TaskPriority = "High" | "Medium" | "Low";
type TaskStatus = "Not Started" | "In Progress" | "Completed" | "On Hold" | "Cancelled";

interface AssignedTask {
  id: string;
  title: string;
  description: string;
  assignedBy: string;
  assignedDate: string;
  dueDate: string;
  priority: TaskPriority;
  status: TaskStatus;
  category: string;
  completedDate?: string;
}

const INITIAL_TASKS: AssignedTask[] = [
  { id: "TSK-001", title: "Conduct Room Inspection - Block A", description: "Inspect all rooms in Block A for cleanliness and maintenance issues. Report findings by end of day.", assignedBy: "Admin", assignedDate: "22 Jul 2026", dueDate: "23 Jul 2026", priority: "High", status: "In Progress", category: "Inspection" },
  { id: "TSK-002", title: "Review Leave Applications", description: "Review and approve pending leave applications for security staff.", assignedBy: "HR Manager", assignedDate: "21 Jul 2026", dueDate: "24 Jul 2026", priority: "High", status: "Not Started", category: "HR" },
  { id: "TSK-003", title: "Update Resident Records", description: "Update resident contact information and emergency contacts in the system.", assignedBy: "Admin", assignedDate: "20 Jul 2026", dueDate: "25 Jul 2026", priority: "Medium", status: "In Progress", category: "Administration" },
  { id: "TSK-004", title: "Prepare Monthly Attendance Report", description: "Compile and submit monthly attendance report for all staff members.", assignedBy: "HR Manager", assignedDate: "19 Jul 2026", dueDate: "28 Jul 2026", priority: "Medium", status: "Not Started", category: "Reports" },
  { id: "TSK-005", title: "Verify Gate Entry Logs", description: "Cross-verify gate entry logs for the past week for any discrepancies.", assignedBy: "Security Head", assignedDate: "18 Jul 2026", dueDate: "22 Jul 2026", priority: "Low", status: "Completed", category: "Security", completedDate: "22 Jul 2026" },
  { id: "TSK-006", title: "Coordinate Mess Menu Meeting", description: "Schedule and coordinate meeting with mess staff for next month's menu planning.", assignedBy: "Admin", assignedDate: "18 Jul 2026", dueDate: "26 Jul 2026", priority: "Low", status: "On Hold", category: "Mess" },
  { id: "TSK-007", title: "Check Fire Safety Equipment", description: "Inspect all fire extinguishers and safety equipment across all blocks.", assignedBy: "Safety Officer", assignedDate: "17 Jul 2026", dueDate: "21 Jul 2026", priority: "High", status: "Completed", category: "Safety", completedDate: "21 Jul 2026" },
  { id: "TSK-008", title: "Resolve Complaint #CMP-023", description: "Address the water leakage complaint in Room 204, Block B.", assignedBy: "Admin", assignedDate: "16 Jul 2026", dueDate: "20 Jul 2026", priority: "High", status: "Completed", category: "Maintenance", completedDate: "19 Jul 2026" },
];

const priorityColors: Record<TaskPriority, string> = {
  High: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Medium: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Low: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
};

const statusColors: Record<TaskStatus, string> = {
  "Not Started": "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
  "In Progress": "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  "Completed": "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "On Hold": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  "Cancelled": "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

const statusIcons: Record<TaskStatus, React.ReactNode> = {
  "Not Started": <Clock size={14} />,
  "In Progress": <AlertCircle size={14} />,
  "Completed": <CheckCircle2 size={14} />,
  "On Hold": <Clock size={14} />,
  "Cancelled": <AlertCircle size={14} />,
};

export default function AssignedTasksPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<TaskStatus | "All">("All");
  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | "All">("All");
  const [selectedTask, setSelectedTask] = useState<AssignedTask | null>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [tasks, setTasks] = useState<AssignedTask[]>(INITIAL_TASKS);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [newStatus, setNewStatus] = useState<TaskStatus>("In Progress");

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesQuery = `${task.title} ${task.description} ${task.category}`.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === "All" || task.status === statusFilter;
      const matchesPriority = priorityFilter === "All" || task.priority === priorityFilter;
      return matchesQuery && matchesStatus && matchesPriority;
    });
  }, [query, statusFilter, priorityFilter, tasks]);

  const openDetail = (task: AssignedTask) => {
    setSelectedTask(task);
    setShowDetail(true);
  };

  const handleMarkComplete = (id: string) => {
    const today = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: "Completed", completedDate: today } : t));
    if (selectedTask?.id === id) {
      setSelectedTask(prev => prev ? { ...prev, status: "Completed", completedDate: today } : null);
    }
  };

  const handleUpdateStatus = () => {
    if (!selectedTask) return;
    setTasks(prev => prev.map(t => t.id === selectedTask.id ? { ...t, status: newStatus } : t));
    setSelectedTask(prev => prev ? { ...prev, status: newStatus } : null);
    setShowStatusModal(false);
  };

  const pendingCount = tasks.filter((t) => t.status !== "Completed" && t.status !== "Cancelled").length;
  const completedCount = tasks.filter((t) => t.status === "Completed").length;
  const highPriorityCount = tasks.filter((t) => t.priority === "High" && t.status !== "Completed").length;

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="Employee Self Service · My Tasks" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<ListChecks size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Tasks" value={String(tasks.length)} delta="All assigned" deltaTone="neutral" />
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending" value={String(pendingCount)} delta="Not completed" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Completed" value={String(completedCount)} delta="Done" deltaTone="up" />
        <StatCard icon={<AlertCircle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="High Priority" value={String(highPriorityCount)} delta="Needs attention" deltaTone="down" />
      </div>

      {/* Update Status Modal */}
      {showStatusModal && selectedTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Update Task Status</h3>
              <button onClick={() => setShowStatusModal(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <p className="text-[13px] text-slate-600 dark:text-slate-300"><span className="font-semibold">{selectedTask.title}</span> - Current: {selectedTask.status}</p>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">New Status</label>
                <select value={newStatus} onChange={e => setNewStatus(e.target.value as TaskStatus)} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option value="Not Started">Not Started</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="On Hold">On Hold</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleUpdateStatus} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">Update Status</button>
                <button onClick={() => setShowStatusModal(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Assigned Tasks</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filteredTasks.length} task(s)</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search tasks..." className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as TaskStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option>
              <option value="Not Started">Not Started</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="On Hold">On Hold</option>
              <option value="Cancelled">Cancelled</option>
            </select>
            <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value as TaskPriority | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Priority</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-navy-700/60">
          {filteredTasks.map((task) => (
            <div key={task.id} onClick={() => openDetail(task)} className="p-4 cursor-pointer hover:bg-gold/5 dark:hover:bg-navy-700/30 transition">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">{task.title}</h3>
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${priorityColors[task.priority]}`}>{task.priority}</span>
                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${statusColors[task.status]}`}>
                      {statusIcons[task.status]} {task.status}
                    </span>
                  </div>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{task.description}</p>
                  <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-slate-400">
                    <span className="flex items-center gap-1"><User size={12} /> {task.assignedBy}</span>
                    <span className="flex items-center gap-1"><Calendar size={12} /> Due: {task.dueDate}</span>
                    <span className="flex items-center gap-1"><Flag size={12} /> {task.category}</span>
                  </div>
                </div>
                <ArrowRight size={16} className="text-slate-300 dark:text-slate-600 mt-1 shrink-0" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {showDetail && selectedTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Task Details</h3>
              <button onClick={() => setShowDetail(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <div>
                  <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{selectedTask.title}</h4>
                  <p className="text-[12px] text-slate-500">{selectedTask.id}</p>
                </div>
                <div className="flex gap-2">
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${priorityColors[selectedTask.priority]}`}>{selectedTask.priority}</span>
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[selectedTask.status]}`}>
                    {statusIcons[selectedTask.status]} {selectedTask.status}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Description</p>
                <p className="text-[13px] text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3">{selectedTask.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <ProfileField label="Assigned By" value={selectedTask.assignedBy} />
                <ProfileField label="Category" value={selectedTask.category} />
                <ProfileField label="Assigned Date" value={selectedTask.assignedDate} />
                <ProfileField label="Due Date" value={selectedTask.dueDate} />
                {selectedTask.completedDate && <ProfileField label="Completed Date" value={selectedTask.completedDate} />}
              </div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                {selectedTask.status !== "Completed" && (
                  <button onClick={() => handleMarkComplete(selectedTask.id)} className="flex-1 flex items-center justify-center gap-2 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                    <CheckCircle2 size={16} /> Mark Complete
                  </button>
                )}
                <button onClick={() => { setNewStatus(selectedTask.status); setShowStatusModal(true); }} className="flex-1 flex items-center justify-center gap-2 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-800 transition">
                  <Clock size={16} /> Update Status
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}