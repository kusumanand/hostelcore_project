"use client";

import { useState, useEffect } from "react";
import {
  Zap, ShieldCheck, Clock, TrendingUp, Search, Loader2,
  AlertTriangle, CheckCircle2, X, Gauge,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import EmptyState from "@/components/ui/EmptyState";
import { OPS_TICKETS, type OpsTicket, type OpsTicketStatus } from "@/lib/data/ops-complaint-data";

const STATUS_STYLES: Record<OpsTicketStatus, { color: string; bg: string }> = {
  Open: { color: "text-yellow-600 dark:text-yellow-400", bg: "bg-yellow-50 dark:bg-yellow-500/10" },
  "In Progress": { color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10" },
  Resolved: { color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-500/10" },
  Closed: { color: "text-gray-600 dark:text-gray-400", bg: "bg-gray-50 dark:bg-gray-500/10" },
  Escalated: { color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-500/10" },
};

const PRIORITY_STYLES: Record<string, { color: string; bg: string }> = {
  Critical: { color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-500/10" },
  High: { color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-50 dark:bg-orange-500/10" },
  Medium: { color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10" },
  Low: { color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-500/10" },
};

export default function SlaMonitoringPage() {
  const [tickets, setTickets] = useState<OpsTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterPriority, setFilterPriority] = useState("ALL");

  useEffect(() => {
    setTickets(OPS_TICKETS);
    setLoading(false);
  }, []);

  const totalTickets = tickets.length;
  const atRisk = tickets.filter((t) => t.status !== "Resolved" && t.status !== "Closed" && t.slaHours <= 24).length;
  const resolvedCount = tickets.filter((t) => t.status === "Resolved" || t.status === "Closed").length;
  const onTime = totalTickets > 0 ? Math.round((resolvedCount / totalTickets) * 100) : 0;

  const filtered = tickets.filter((t) => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!t.title.toLowerCase().includes(q) && !t.ticketId.toLowerCase().includes(q)) return false;
    }
    if (filterPriority !== "ALL" && t.priority !== filterPriority) return false;
    return true;
  });

  const getSlaStatus = (t: OpsTicket): { label: string; color: string; bg: string } => {
    if (t.status === "Resolved" || t.status === "Closed") {
      return { label: "On Time", color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-500/10" };
    }
    if (t.slaHours <= 12) {
      return { label: "Critical", color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-500/10" };
    }
    if (t.slaHours <= 24) {
      return { label: "At Risk", color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-50 dark:bg-orange-500/10" };
    }
    return { label: "On Track", color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10" };
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Operations · SLA Monitoring" />

      <div>
        <h1 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <Zap size={22} className="text-gold" />
          SLA Monitoring
        </h1>
        <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Monitor response and resolution SLAs for complaint tickets</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<TrendingUp size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="Total Tickets" value={String(totalTickets)} delta="Under SLA review" deltaTone="neutral" />
        <StatCard icon={<ShieldCheck size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="At Risk" value={String(atRisk)} delta="Urgent attention" deltaTone="down" />
        <StatCard icon={<Clock size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Resolution Rate" value={`${onTime}%`} delta="On-time closure" deltaTone="up" />
        <StatCard icon={<Gauge size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Avg SLA" value={`${Math.round(tickets.reduce((s, t) => s + t.slaHours, 0) / Math.max(tickets.length, 1))}h`} delta="Per ticket" deltaTone="neutral" />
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
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="h-9 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-xs focus:outline-none focus:ring-2 focus:ring-gold/50"
          >
            <option value="ALL">All Priorities</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Loader2 size={24} className="animate-spin text-gold" /></div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Zap size={22} />}
          title="No tickets found"
          description="No tickets match the current filters."
        />
      ) : (
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">SLA Compliance</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filtered.length} tickets under review</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-slate-50 dark:bg-navy-800/70">
                <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <th className="px-4 py-3 font-semibold">Ticket</th>
                  <th className="px-4 py-3 font-semibold">Priority</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">SLA Hours</th>
                  <th className="px-4 py-3 font-semibold">SLA Status</th>
                  <th className="px-4 py-3 font-semibold">Assigned To</th>
                  <th className="px-4 py-3 font-semibold">Updated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                {filtered.map((t) => {
                  const ps = PRIORITY_STYLES[t.priority] || PRIORITY_STYLES.Medium;
                  const ss = STATUS_STYLES[t.status] || STATUS_STYLES.Open;
                  const sla = getSlaStatus(t);
                  return (
                    <tr key={t.id} className="text-[12px] text-slate-600 dark:text-slate-300 hover:bg-gold/5 dark:hover:bg-navy-700/30 transition">
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-semibold text-slate-700 dark:text-slate-100 truncate max-w-[220px]">{t.title}</p>
                          <p className="text-[11px] font-mono text-slate-400">{t.ticketId}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${ps.bg} ${ps.color}`}>{t.priority}</span>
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
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${sla.bg} ${sla.color}`}>
                          {sla.label === "On Time" ? <CheckCircle2 size={10} /> : sla.label === "Critical" ? <AlertTriangle size={10} /> : <Clock size={10} />}
                          {sla.label}
                        </span>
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
        {tickets.length} total tickets | SLA Monitoring Module · Part of HostelCore Operations
      </div>
    </main>
  );
}