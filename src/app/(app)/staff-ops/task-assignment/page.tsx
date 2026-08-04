"use client";

import { useMemo, useState } from "react";
import { ClipboardList, Search, CheckCircle2, Clock, AlertTriangle, XCircle, Eye, Flag, ListTodo, Plus } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

type TaskPriority = "High" | "Medium" | "Low";
type TaskStatus = "Pending" | "In Progress" | "Completed" | "Cancelled";

interface Task {
  id: string; title: string; description: string; assignedTo: string;
  staffId: string; department: string; priority: TaskPriority;
  status: TaskStatus; dueDate: string; assignedDate: string;
  completedDate?: string; category: string;
}

const INITIAL_TASKS: Task[] = [
  { id: "TSK-001", title: "Deep clean Block A corridors", description: "Sweep, mop and disinfect all corridors on floors 1-3", assignedTo: "Anjali Singh", staffId: "STF-2003", department: "Operations", priority: "High", status: "In Progress", dueDate: "25 Jul 2026", assignedDate: "22 Jul 2026", category: "Cleaning" },
  { id: "TSK-002", title: "Inspect fire extinguishers", description: "Check all fire extinguishers in Block B and log readings", assignedTo: "Mohit Patel", staffId: "STF-2004", department: "Maintenance", priority: "High", status: "Pending", dueDate: "26 Jul 2026", assignedDate: "22 Jul 2026", category: "Safety" },
  { id: "TSK-003", title: "Prepare daily mess report", description: "Compile food inventory usage and wastage for the day", assignedTo: "Deepak Singh", staffId: "STF-2006", department: "Mess Operations", priority: "Medium", status: "Completed", dueDate: "23 Jul 2026", assignedDate: "22 Jul 2026", completedDate: "23 Jul 2026", category: "Reports" },
  { id: "TSK-004", title: "Restock cleaning supplies", description: "Inventory check and restock of cleaning supplies", assignedTo: "Anjali Singh", staffId: "STF-2003", department: "Operations", priority: "Medium", status: "Pending", dueDate: "27 Jul 2026", assignedDate: "23 Jul 2026", category: "Inventory" },
  { id: "TSK-005", title: "Repair bathroom fixtures", description: "Fix leaking taps and flush in Block C common bathrooms", assignedTo: "Mohit Patel", staffId: "STF-2004", department: "Maintenance", priority: "High", status: "In Progress", dueDate: "24 Jul 2026", assignedDate: "22 Jul 2026", category: "Maintenance" },
  { id: "TSK-006", title: "Night security patrol report", description: "Document night patrol findings for Block A and B perimeter", assignedTo: "Rajesh Kumar", staffId: "STF-2002", department: "Security", priority: "Low", status: "Completed", dueDate: "23 Jul 2026", assignedDate: "22 Jul 2026", completedDate: "23 Jul 2026", category: "Reports" },
  { id: "TSK-007", title: "Update visitor logs", description: "Enter all visitor entries from the past week into the digital log", assignedTo: "Priya Verma", staffId: "STF-2005", department: "Administration", priority: "Low", status: "Pending", dueDate: "28 Jul 2026", assignedDate: "23 Jul 2026", category: "Administration" },
  { id: "TSK-008", title: "Kitchen deep cleaning", description: "Deep clean kitchen area including stoves, exhaust fans and storage racks", assignedTo: "Deepak Singh", staffId: "STF-2006", department: "Mess Operations", priority: "Medium", status: "Pending", dueDate: "26 Jul 2026", assignedDate: "23 Jul 2026", category: "Cleaning" },
  { id: "TSK-009", title: "Warden office organization", description: "File management and organization of administrative records", assignedTo: "Priya Verma", staffId: "STF-2005", department: "Administration", priority: "Low", status: "Completed", dueDate: "22 Jul 2026", assignedDate: "20 Jul 2026", completedDate: "22 Jul 2026", category: "Administration" },
  { id: "TSK-010", title: "Gardening maintenance", description: "Water plants, trim hedges and clean the garden area", assignedTo: "Anjali Singh", staffId: "STF-2003", department: "Operations", priority: "Low", status: "In Progress", dueDate: "25 Jul 2026", assignedDate: "24 Jul 2026", category: "Maintenance" },
];

const categories = [...new Set(INITIAL_TASKS.map((t) => t.category))];

const priorityColors: Record<TaskPriority, string> = {
  High: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Medium: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Low: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
};

const statusColors: Record<TaskStatus, string> = {
  Pending: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
  "In Progress": "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Completed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Cancelled: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

export default function TaskAssignmentPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<TaskStatus | "All">("All");
  const [categoryFilter, setCategoryFilter] = useState<string | "All">("All");
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [showCreate, setShowCreate] = useState(false);
  const [showModal, setShowModal] = useState<Task | null>(null);
  const [newForm, setNewForm] = useState({ title: "", description: "", assignedTo: "", department: "Operations", priority: "Medium" as TaskPriority, dueDate: "", category: "Other" });

  const pending = tasks.filter((t) => t.status === "Pending").length;
  const inProgress = tasks.filter((t) => t.status === "In Progress").length;
  const completed = tasks.filter((t) => t.status === "Completed").length;

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      const matchesQuery = `${t.title} ${t.assignedTo} ${t.id} ${t.category} ${t.description}`.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === "All" || t.status === statusFilter;
      const matchesCategory = categoryFilter === "All" || t.category === categoryFilter;
      return matchesQuery && matchesStatus && matchesCategory;
    });
  }, [query, statusFilter, categoryFilter, tasks]);

  const handleCreate = () => {
    if (!newForm.title || !newForm.assignedTo) return;
    const newTask: Task = {
      id: `TSK-${String(tasks.length + 1).padStart(3, "0")}`,
      title: newForm.title, description: newForm.description || "N/A",
      assignedTo: newForm.assignedTo, staffId: "STF-0000",
      department: newForm.department, priority: newForm.priority,
      status: "Pending", dueDate: newForm.dueDate || new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      assignedDate: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      category: newForm.category,
    };
    setTasks((prev) => [newTask, ...prev]);
    setShowCreate(false);
    setNewForm({ title: "", description: "", assignedTo: "", department: "Operations", priority: "Medium", dueDate: "", category: "Other" });
  };

  const handleStatusUpdate = (id: string, status: TaskStatus) => {
    setTasks((prev) => prev.map((t) => t.id === id ? { ...t, status, completedDate: status === "Completed" ? new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : t.completedDate } : t));
  };

  const handleDelete = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Staff Operations · Task Assignment" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<ListTodo size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Tasks" value={String(tasks.length)} delta="Current period" deltaTone="neutral" />
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending" value={String(pending)} delta="Awaiting start" deltaTone="neutral" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="In Progress" value={String(inProgress)} delta="Active tasks" deltaTone="up" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Completed" value={String(completed)} delta={`${Math.round((completed / tasks.length) * 100)}% rate`} deltaTone="up" />
      </div>

      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div><h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Task Assignments</h2><p className="mt-0.5 text-[12px] text-slate-400">{filteredTasks.length} of {tasks.length} tasks</p></div>
          <div className="flex flex-col sm:flex-row gap-2">
            <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition"><Plus size={16} /> Add Task</button>
            <label className="relative">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search tasks..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as TaskStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option><option value="Pending">Pending</option><option value="In Progress">In Progress</option><option value="Completed">Completed</option><option value="Cancelled">Cancelled</option>
            </select>
            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Categories</option>{categories.map((cat) => (<option key={cat} value={cat}>{cat}</option>))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">Task</th><th className="px-4 py-3 font-semibold">Assigned To</th><th className="px-4 py-3 font-semibold">Category</th><th className="px-4 py-3 font-semibold">Priority</th><th className="px-4 py-3 font-semibold">Due Date</th><th className="px-4 py-3 font-semibold">Status</th><th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filteredTasks.map((task) => (
                <tr key={task.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                  <td className="px-4 py-3"><div><p className="font-semibold text-slate-700 dark:text-slate-100">{task.title}</p><p className="text-[11px] text-slate-400 mt-0.5 max-w-[250px] truncate">{task.description}</p></div></td>
                  <td className="px-4 py-3"><div className="flex items-center gap-2"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full gold-gradient text-[9px] font-bold text-navy-950">{task.assignedTo.split(" ").map((p) => p[0]).join("")}</span><div><p className="font-medium text-slate-700 dark:text-slate-200">{task.assignedTo}</p><p className="text-[10px] text-slate-400">{task.staffId}</p></div></div></td>
                  <td className="px-4 py-3"><span className="inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">{task.category}</span></td>
                  <td className="px-4 py-3"><span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${priorityColors[task.priority]}`}><Flag size={10} />{task.priority}</span></td>
                  <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{task.dueDate}</td>
                  <td className="px-4 py-3"><span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[task.status]}`}>{task.status === "Completed" ? <CheckCircle2 size={12} /> : task.status === "In Progress" ? <AlertTriangle size={12} /> : task.status === "Cancelled" ? <XCircle size={12} /> : <Clock size={12} />} {task.status}</span></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => setShowModal(task)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><Eye size={14} className="text-slate-500" /></button>
                      {task.status === "Pending" && <button onClick={() => handleStatusUpdate(task.id, "In Progress")} className="rounded-lg border border-blue-200 p-1.5 hover:bg-blue-50 dark:border-blue-800 dark:hover:bg-blue-900/20 transition" title="Start"><AlertTriangle size={14} className="text-blue-600" /></button>}
                      {(task.status === "In Progress" || task.status === "Pending") && <button onClick={() => handleStatusUpdate(task.id, "Completed")} className="rounded-lg border border-emerald-200 p-1.5 hover:bg-emerald-50 dark:border-emerald-800 dark:hover:bg-emerald-900/20 transition" title="Complete"><CheckCircle2 size={14} className="text-emerald-600" /></button>}
                      <button onClick={() => handleDelete(task.id)} className="rounded-lg border border-rose-200 p-1.5 hover:bg-rose-50 dark:border-rose-800 dark:hover:bg-rose-900/20 transition"><XCircle size={14} className="text-rose-500" /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {!filteredTasks.length && <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">No tasks match the selected filters.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Create Task</h3>
              <button onClick={() => setShowCreate(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Title</label><input value={newForm.title} onChange={(e) => setNewForm({...newForm, title: e.target.value})} placeholder="Task title" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
              <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Description</label><textarea value={newForm.description} onChange={(e) => setNewForm({...newForm, description: e.target.value})} rows={2} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200 resize-none" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Assigned To</label><input value={newForm.assignedTo} onChange={(e) => setNewForm({...newForm, assignedTo: e.target.value})} placeholder="Staff name" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Department</label><input value={newForm.department} onChange={(e) => setNewForm({...newForm, department: e.target.value})} placeholder="Department" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Priority</label>
                  <select value={newForm.priority} onChange={(e) => setNewForm({...newForm, priority: e.target.value as TaskPriority})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                    <option value="High">High</option><option value="Medium">Medium</option><option value="Low">Low</option>
                  </select></div>
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Category</label>
                  <select value={newForm.category} onChange={(e) => setNewForm({...newForm, category: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                    {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                    <option value="Other">Other</option>
                  </select></div>
              </div>
              <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Due Date</label><input type="date" value={newForm.dueDate} onChange={(e) => setNewForm({...newForm, dueDate: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleCreate} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">Create Task</button>
                <button onClick={() => setShowCreate(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Task Details</h3>
              <button onClick={() => setShowModal(null)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between"><span className="text-[11px] font-semibold text-slate-500 uppercase">{showModal.id}</span><span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[showModal.status]}`}>{showModal.status}</span></div>
              <h4 className="text-[16px] font-semibold text-slate-800 dark:text-white">{showModal.title}</h4>
              <p className="text-[13px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3">{showModal.description}</p>
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Assigned To</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showModal.assignedTo}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Department</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showModal.department}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Priority</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showModal.priority}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Category</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showModal.category}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Due Date</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showModal.dueDate}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Assigned Date</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showModal.assignedDate}</p></div>
                {showModal.completedDate && <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Completed</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showModal.completedDate}</p></div>}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
