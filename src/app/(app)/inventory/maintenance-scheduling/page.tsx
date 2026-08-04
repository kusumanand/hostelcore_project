"use client";

import { useState, useMemo } from "react";
import {
  Wrench,
  Search,
  RefreshCw,
  CalendarDays,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Settings,
  Hammer,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

interface MaintenanceTask {
  id: string;
  assetName: string;
  assetId: string;
  type: "preventive" | "corrective" | "inspection";
  priority: "high" | "medium" | "low";
  status: "scheduled" | "in-progress" | "completed" | "overdue";
  scheduledDate: string;
  assignedTo: string;
  estimatedHours: number;
  description: string;
  lastPerformed: string;
}

const TASKS: MaintenanceTask[] = [
  { id: "MT-001", assetName: "Water Cooler - Block A", assetId: "AST-004", type: "preventive", priority: "medium", status: "scheduled", scheduledDate: "2026-04-15", assignedTo: "Ramesh Kumar", estimatedHours: 2, description: "Quarterly cleaning and filter replacement", lastPerformed: "2026-01-15" },
  { id: "MT-002", assetName: "Air Conditioner - Room 201", assetId: "AST-007", type: "preventive", priority: "high", status: "scheduled", scheduledDate: "2026-04-10", assignedTo: "Suresh Electronics", estimatedHours: 3, description: "Pre-summer AC servicing and gas refill check", lastPerformed: "2025-10-20" },
  { id: "MT-003", assetName: "Ceiling Fan - Room 310", assetId: "AST-003", type: "corrective", priority: "high", status: "in-progress", scheduledDate: "2026-04-05", assignedTo: "Ramesh Kumar", estimatedHours: 1, description: "Fan making noise - bearing replacement needed", lastPerformed: "2026-01-15" },
  { id: "MT-004", assetName: "Washing Machine - Block B", assetId: "AST-008", type: "corrective", priority: "medium", status: "overdue", scheduledDate: "2026-03-28", assignedTo: "LaundryPro Inc.", estimatedHours: 4, description: "Drain pump not working properly", lastPerformed: "2026-01-30" },
  { id: "MT-005", assetName: "Fire Extinguishers - All Blocks", assetId: "AST-010", type: "inspection", priority: "high", status: "scheduled", scheduledDate: "2026-04-20", assignedTo: "SafeGuard Systems", estimatedHours: 3, description: "Annual fire safety inspection and refill", lastPerformed: "2025-04-20" },
  { id: "MT-006", assetName: "LED TV - Common Room", assetId: "AST-006", type: "inspection", priority: "low", status: "completed", scheduledDate: "2026-03-25", assignedTo: "TechWorld Electronics", estimatedHours: 1, description: "Routine check and software update", lastPerformed: "2026-03-25" },
  { id: "MT-007", assetName: "Almirah - Room 108", assetId: "AST-005", type: "corrective", priority: "low", status: "scheduled", scheduledDate: "2026-04-12", assignedTo: "Carpentry Team", estimatedHours: 2, description: "Door hinge repair and lock replacement", lastPerformed: "2025-12-20" },
  { id: "MT-008", assetName: "Water Cooler - Block B", assetId: "AST-004", type: "preventive", priority: "medium", status: "overdue", scheduledDate: "2026-03-20", assignedTo: "Ramesh Kumar", estimatedHours: 2, description: "Filter replacement and deep cleaning", lastPerformed: "2025-12-20" },
];

export default function MaintenanceSchedulingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const filtered = useMemo(() => {
    return TASKS.filter((t) => {
      const matchesSearch = t.assetName.toLowerCase().includes(searchQuery.toLowerCase()) || t.id.toLowerCase().includes(searchQuery.toLowerCase()) || t.assignedTo.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === "All" || t.status === statusFilter;
      const matchesPriority = priorityFilter === "All" || t.priority === priorityFilter;
      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [searchQuery, statusFilter, priorityFilter]);

  const scheduledCount = TASKS.filter((t) => t.status === "scheduled").length;
  const inProgressCount = TASKS.filter((t) => t.status === "in-progress").length;
  const overdueCount = TASKS.filter((t) => t.status === "overdue").length;
  const completedCount = TASKS.filter((t) => t.status === "completed").length;

  const typeIcon = (type: string) => {
    switch (type) {
      case "preventive": return <Settings size={14} className="text-blue-500" />;
      case "corrective": return <Hammer size={14} className="text-amber-500" />;
      case "inspection": return <Search size={14} className="text-purple-500" />;
      default: return <Wrench size={14} />;
    }
  };

  const statusBadge = (status: string) => {
    const styles: Record<string, string> = {
      scheduled: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-300",
      "in-progress": "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300",
      completed: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300",
      overdue: "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-300",
    };
    return styles[status] || styles.scheduled;
  };

  const priorityBadge = (priority: string) => {
    const styles: Record<string, string> = {
      high: "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-300",
      medium: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300",
      low: "bg-slate-50 text-slate-500 border-slate-200 dark:bg-navy-700 dark:text-slate-400",
    };
    return styles[priority] || styles.low;
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Inventory · Maintenance Scheduling" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<CalendarDays size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Scheduled" value={String(scheduledCount)} delta="Upcoming tasks" deltaTone="neutral" />
        <StatCard icon={<Clock size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="In Progress" value={String(inProgressCount)} delta="Active tasks" deltaTone="neutral" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Overdue" value={String(overdueCount)} delta="Past due date" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Completed" value={String(completedCount)} delta="This month" deltaTone="up" />
      </div>

      <div className="card p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search tasks..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Status</option>
            <option value="scheduled">Scheduled</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="overdue">Overdue</option>
          </select>
          <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Priority</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <button onClick={() => { setSearchQuery(""); setStatusFilter("All"); setPriorityFilter("All"); }} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors">
            <RefreshCw size={14} /> Reset
          </button>
          <Link href="/inventory" className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors ml-auto">
            ← Back to Inventory
          </Link>
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((task) => (
          <div key={task.id} className="card p-4">
            <div className="flex items-start justify-between flex-wrap gap-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 bg-slate-100 dark:bg-navy-800">
                  {typeIcon(task.type)}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">{task.assetName}</h3>
                    <span className="text-[10px] text-slate-400 font-mono">{task.assetId}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">{task.id} · {task.type.charAt(0).toUpperCase() + task.type.slice(1)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${priorityBadge(task.priority)}`}>
                  {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                </span>
                <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusBadge(task.status)}`}>
                  {task.status === "in-progress" ? "In Progress" : task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                </span>
              </div>
            </div>

            <p className="text-[12px] text-slate-600 dark:text-slate-300 mt-3">{task.description}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide">Scheduled Date</p>
                <p className="text-[12px] font-medium text-slate-700 dark:text-slate-200 mt-0.5">{task.scheduledDate}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide">Assigned To</p>
                <p className="text-[12px] text-slate-600 dark:text-slate-300 mt-0.5">{task.assignedTo}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide">Est. Hours</p>
                <p className="text-[12px] font-medium text-slate-700 dark:text-slate-200 mt-0.5">{task.estimatedHours}h</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide">Last Performed</p>
                <p className="text-[12px] text-slate-600 dark:text-slate-300 mt-0.5">{task.lastPerformed}</p>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="card p-8 text-center text-[13px] text-slate-400">No maintenance tasks found.</div>
        )}
      </div>
    </main>
  );
}