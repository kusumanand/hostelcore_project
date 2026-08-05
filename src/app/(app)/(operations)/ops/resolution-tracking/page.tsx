"use client";

import { useState, useEffect } from "react";
import {
  ListChecks, CheckCircle2, Clock, Activity, Search, Loader2,
  ChevronDown, AlertTriangle, XCircle, Filter,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import EmptyState from "@/components/ui/EmptyState";
import { OPS_TICKETS, type OpsTicket, type OpsTicketStatus } from "@/lib/data/ops-complaint-data";

const STATUS_STYLES: Record<OpsTicketStatus, { color: string; bg: string; dot: string }> = {
  Open: { color: "text-yellow-600 dark:text-yellow-400", bg: "bg-yellow-50 dark:bg-yellow-500/10", dot: "bg-yellow-500" },
  "In Progress": { color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10", dot: "bg-blue-500" },
  Resolved: { color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-500/10", dot: "bg-green-500" },
  Closed: { color: "text-gray-600 dark:text-gray-400", bg: "bg-gray-50 dark:bg-gray-500/10", dot: "bg-gray-500" },
  Escalated: { color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-500/10", dot: "bg-red-500" },
};

const PRIORITY_STYLES: Record<string, { color: string; bg: string }> = {
  Critical: { color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-500/10" },
  High: { color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-50 dark:bg-orange-500/10" },
  Medium: { color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10" },
  Low: { color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-500/10" },
};

export default function ResolutionTrackingPage() {
  const [tickets, setTickets] = useState<OpsTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    setTickets(OPS_TICKETS);
    setLoading(false);
  }, []);

  const resolvedCount = tickets.filter((t) => t.status === "Resolved" || t.status === "Closed").length;
  const inProgressCount = tickets.filter((t) => t.status === "In Progress").length;
  const openCount = tickets.filter((t) => t.status === "Open").length;
  const escalatedCount = tickets.filter((t) => t.status === "Escalated").length;
  const resolutionRate = tickets.length > 0 ? Math.round((resolvedCount / tickets.length) * 100) : 0;

  const filtered = tickets.filter((t) => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!t.title.toLowerCase().includes(q) && !t.ticketId.toLowerCase().includes(q) && !t.assignedTo.toLowerCase().includes(q)) return false;
    }
    if (filterStatus !== "ALL" && t.status !== filterStatus) return false;
    return true;
  });

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Operations · Resolution Tracking" />

      <div>
        <h1 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <ListChecks size={22} className="text-gold" />
          Resolution Tracking
        </h1>
        <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Monitor ticket closure progress, resolve service issues efficiently, and keep stakeholders informed</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Resolved" value={String(resolvedCount)} delta="Closed successfully" deltaTone="up" />
        <StatCard icon={<Activity size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="In Progress" value={String(inProgressCount)} delta="Active follow-ups" deltaTone="neutral" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Escalated" value={String(escalatedCount)} delta="Needs attention" deltaTone="down" />
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Resolution Rate" value={`${resolutionRate}%`} delta="Overall closure" deltaTone="up" />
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
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Loader2 size={24} className="animate-spin text-gold" /></div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<ListChecks size={22} />}
          title="No tickets found"
          description="No tickets match the current filters."
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((t) => {
            const isExpanded = expandedId === t.id;
            const ss = STATUS_STYLES[t.status] || STATUS_STYLES.Open;
            const ps = PRIORITY_STYLES[t.priority] || PRIORITY_STYLES.Medium;
            const isResolved = t.status === "Resolved" || t.status === "Closed";
            return (
              <section key={t.id} className="card overflow-hidden">
                <button
                  onClick={() => toggleExpand(t.id)}
                  className="w-full p-4 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-navy-800/50 transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${isResolved ? "bg-green-50 dark:bg-green-500/10 text-green-500" : "bg-slate-100 dark:bg-navy-700 text-slate-500"}`}>
                      {isResolved ? <CheckCircle2 size={16} /> : <Activity size={16} />}
                    </div>
                    <div className="min-w-0 text-left">
                      <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 truncate">{t.title}</p>
                      <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                        <span className="text-[11px] font-mono text-slate-400">{t.ticketId}</span>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${ss.bg} ${ss.color}`}>{t.status}</span>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${ps.bg} ${ps.color}`}>{t.priority}</span>
                        <span className="text-[11px] text-slate-400">{t.assignedTo}</span>
                      </div>
                    </div>
                  </div>
                  <ChevronDown size={16} className={`shrink-0 text-slate-400 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4">
                    <div className="border-t border-slate-100 dark:border-navy-700/60 pt-4">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-800/50">
                          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">Created</p>
                          <p className="text-[12px] text-slate-700 dark:text-slate-200">{t.createdOn}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-800/50">
                          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">Last Updated</p>
                          <p className="text-[12px] text-slate-700 dark:text-slate-200">{t.updatedOn}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-800/50">
                          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">SLA Hours</p>
                          <p className={`text-[12px] font-medium ${t.slaHours <= 12 ? "text-red-500" : t.slaHours <= 24 ? "text-orange-500" : "text-slate-700 dark:text-slate-200"}`}>{t.slaHours}h</p>
                        </div>
                      </div>

                      <div className="mb-4">
                        <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1.5">Latest Update</p>
                        <p className="text-[13px] text-slate-700 dark:text-slate-200">{t.lastUpdate}</p>
                      </div>

                      <div>
                        <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-2">Resolution Timeline</p>
                        <div className="space-y-0">
                          {t.timeline.map((entry, i) => {
                            const entryStyle = STATUS_STYLES[entry.status] || STATUS_STYLES.Open;
                            return (
                              <div key={i} className="flex gap-3">
                                <div className="flex flex-col items-center">
                                  <div className={`w-2.5 h-2.5 rounded-full mt-1.5 ${entryStyle.dot}`} />
                                  {i < t.timeline.length - 1 && <div className="w-px flex-1 bg-slate-200 dark:bg-navy-600" />}
                                </div>
                                <div className="pb-4">
                                  <p className="text-[13px] text-slate-700 dark:text-slate-200">{entry.note}</p>
                                  <div className="flex items-center gap-2 mt-0.5">
                                    <span className="text-[11px] text-slate-400">{entry.time}</span>
                                    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${entryStyle.bg} ${entryStyle.color}`}>{entry.status}</span>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      <div className="text-center text-[12px] text-slate-400 dark:text-slate-500 pt-2 pb-1">
        {tickets.length} total tickets | Resolution Tracking Module · Part of HostelCore Operations
      </div>
    </main>
  );
}