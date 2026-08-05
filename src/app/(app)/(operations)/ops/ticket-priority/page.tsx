"use client";

import { useState, useEffect } from "react";
import {
  AlertTriangle, Layers, CircleDot, Zap, Search, Loader2, ArrowUpDown,
  CheckCircle2, Clock, Filter, X,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import EmptyState from "@/components/ui/EmptyState";
import { OPS_TICKETS, type OpsTicket, type OpsTicketPriority } from "@/lib/data/ops-complaint-data";

const PRIORITY_ORDER: Record<OpsTicketPriority, number> = { Critical: 0, High: 1, Medium: 2, Low: 3 };

const PRIORITY_STYLES: Record<OpsTicketPriority, { label: string; color: string; bg: string; border: string }> = {
  Critical: { label: "Critical", color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-500/10", border: "border-red-200 dark:border-red-500/20" },
  High: { label: "High", color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-50 dark:bg-orange-500/10", border: "border-orange-200 dark:border-orange-500/20" },
  Medium: { label: "Medium", color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10", border: "border-blue-200 dark:border-blue-500/20" },
  Low: { label: "Low", color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-500/10", border: "border-green-200 dark:border-green-500/20" },
};

const STATUS_STYLES: Record<string, { color: string; bg: string }> = {
  Open: { color: "text-yellow-600 dark:text-yellow-400", bg: "bg-yellow-50 dark:bg-yellow-500/10" },
  "In Progress": { color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10" },
  Resolved: { color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-500/10" },
  Closed: { color: "text-gray-600 dark:text-gray-400", bg: "bg-gray-50 dark:bg-gray-500/10" },
  Escalated: { color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-500/10" },
};

export default function TicketPriorityPage() {
  const [tickets, setTickets] = useState<OpsTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [sortBy, setSortBy] = useState<"priority" | "sla" | "updated">("priority");

  useEffect(() => {
    setTickets(OPS_TICKETS);
    setLoading(false);
  }, []);

  const criticalCount = tickets.filter((t) => t.priority === "Critical").length;
  const highCount = tickets.filter((t) => t.priority === "High").length;
  const mediumCount = tickets.filter((t) => t.priority === "Medium").length;
  const lowCount = tickets.filter((t) => t.priority === "Low").length;

  const filtered = tickets
    .filter((t) => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (!t.title.toLowerCase().includes(q) && !t.ticketId.toLowerCase().includes(q) && !t.category.toLowerCase().includes(q)) return false;
      }
      if (filterStatus !== "ALL" && t.status !== filterStatus) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "priority") return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
      if (sortBy === "sla") return a.slaHours - b.slaHours;
      return new Date(b.updatedOn).getTime() - new Date(a.updatedOn).getTime();
    });

  const changePriority = (id: string, priority: OpsTicketPriority) => {
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, priority } : t)));
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Operations · Ticket Priority" />

      <div>
        <h1 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <AlertTriangle size={22} className="text-gold" />
          Ticket Priority
        </h1>
        <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Set priority levels and focus on high-impact complaint tickets</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Zap size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Critical" value={String(criticalCount)} delta="Highest impact" deltaTone="down" />
        <StatCard icon={<Layers size={18} />} iconColor="#EA580C" iconBg="#FFEDD5" label="High" value={String(highCount)} delta="Urgent issues" deltaTone="neutral" />
        <StatCard icon={<CircleDot size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="Medium" value={String(mediumCount)} delta="Action required" deltaTone="neutral" />
        <StatCard icon={<CircleDot size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Low" value={String(lowCount)} delta="Maintenance" deltaTone="up" />
      </div>

      <div className="card p-4 space-y-3">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tickets..."
              className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="h-9 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-xs focus:outline-none focus:ring-2 focus:ring-gold/50"
          >
            <option value="ALL">All Statuses</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Closed">Closed</option>
            <option value="Escalated">Escalated</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="h-9 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-xs focus:outline-none focus:ring-2 focus:ring-gold/50"
          >
            <option value="priority">Sort by Priority</option>
            <option value="sla">Sort by SLA</option>
            <option value="updated">Sort by Updated</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Loader2 size={24} className="animate-spin text-gold" /></div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<AlertTriangle size={22} />}
          title="No tickets found"
          description="No tickets match the current filters."
        />
      ) : (
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Priority Management</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filtered.length} tickets · Click priority to change</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-slate-50 dark:bg-navy-800/70">
                <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <th className="px-4 py-3 font-semibold">Ticket</th>
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">Priority</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">SLA</th>
                  <th className="px-4 py-3 font-semibold">Assigned To</th>
                  <th className="px-4 py-3 font-semibold">Updated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                {filtered.map((t) => {
                  const ps = PRIORITY_STYLES[t.priority];
                  const ss = STATUS_STYLES[t.status] || STATUS_STYLES.Open;
                  return (
                    <tr key={t.id} className="text-[12px] text-slate-600 dark:text-slate-300 hover:bg-gold/5 dark:hover:bg-navy-700/30 transition">
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-semibold text-slate-700 dark:text-slate-100 truncate max-w-[220px]">{t.title}</p>
                          <p className="text-[11px] font-mono text-slate-400">{t.ticketId}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-500">{t.category}</td>
                      <td className="px-4 py-3">
                        <select
                          value={t.priority}
                          onChange={(e) => changePriority(t.id, e.target.value as OpsTicketPriority)}
                          className={`h-8 px-2 rounded-lg border text-[11px] font-medium focus:outline-none focus:ring-2 focus:ring-gold/50 ${ps.bg} ${ps.color} ${ps.border}`}
                        >
                          <option value="Critical">Critical</option>
                          <option value="High">High</option>
                          <option value="Medium">Medium</option>
                          <option value="Low">Low</option>
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${ss.bg} ${ss.color}`}>{t.status}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <Clock size={12} className="text-slate-400" />
                          <span className={t.slaHours <= 24 ? "text-red-500 font-medium" : "text-slate-500"}>{t.slaHours}h</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-500">{t.assignedTo}</td>
                      <td className="px-4 py-3 text-slate-500">{t.updatedOn}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <div className="text-center text-[12px] text-slate-400 dark:text-slate-500 pt-2 pb-1">
        {tickets.length} total tickets | Ticket Priority Module · Part of HostelCore Operations
      </div>
    </main>
  );
}