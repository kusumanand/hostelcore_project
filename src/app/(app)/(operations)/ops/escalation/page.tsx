"use client";

import { useState, useEffect } from "react";
import {
  TrendingUp, AlertCircle, BellRing, ShieldAlert, Search, Loader2,
  ChevronDown, ArrowUpRight, Clock, AlertTriangle,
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

const ESCALATION_LEVELS = [
  { level: 0, label: "Level 0", description: "No escalation", color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-500/10" },
  { level: 1, label: "Level 1", description: "Supervisor review", color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-50 dark:bg-orange-500/10" },
  { level: 2, label: "Level 2", description: "Manager intervention", color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-500/10" },
  { level: 3, label: "Level 3", description: "Director approval", color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-50 dark:bg-purple-500/10" },
];

export default function EscalationPage() {
  const [tickets, setTickets] = useState<OpsTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterPriority, setFilterPriority] = useState("ALL");
  const [filterLevel, setFilterLevel] = useState("ALL");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    setTickets(OPS_TICKETS);
    setLoading(false);
  }, []);

  const escalatedTickets = tickets.filter((t) => t.status === "Escalated" || t.escalationLevel > 0);
  const criticalEscalated = escalatedTickets.filter((t) => t.priority === "Critical").length;
  const level1Count = escalatedTickets.filter((t) => t.escalationLevel === 1).length;
  const level2PlusCount = escalatedTickets.filter((t) => t.escalationLevel >= 2).length;

  const filtered = escalatedTickets.filter((t) => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!t.title.toLowerCase().includes(q) && !t.ticketId.toLowerCase().includes(q) && !t.assignedTo.toLowerCase().includes(q)) return false;
    }
    if (filterPriority !== "ALL" && t.priority !== filterPriority) return false;
    if (filterLevel !== "ALL" && t.escalationLevel !== Number(filterLevel)) return false;
    return true;
  });

  const getEscalationInfo = (t: OpsTicket) => {
    return ESCALATION_LEVELS.find((e) => e.level === t.escalationLevel) || ESCALATION_LEVELS[0];
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Operations · Escalation" />

      <div>
        <h1 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <TrendingUp size={22} className="text-gold" />
          Escalation
        </h1>
        <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Track escalated complaint tickets, enforce escalation rules, and restore service levels quickly</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<BellRing size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Escalated Tickets" value={String(escalatedTickets.length)} delta="Needs senior review" deltaTone="down" />
        <StatCard icon={<AlertCircle size={18} />} iconColor="#EA580C" iconBg="#FFEDD5" label="Critical Escalations" value={String(criticalEscalated)} delta="Highest priority" deltaTone="down" />
        <StatCard icon={<ShieldAlert size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="Level 1" value={String(level1Count)} delta="Supervisor review" deltaTone="neutral" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Level 2+" value={String(level2PlusCount)} delta="Manager intervention" deltaTone="down" />
      </div>

      <div className="card p-4 space-y-3">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search escalated tickets..."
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
          <select
            value={filterLevel}
            onChange={(e) => setFilterLevel(e.target.value)}
            className="h-9 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-xs focus:outline-none focus:ring-2 focus:ring-gold/50"
          >
            <option value="ALL">All Levels</option>
            <option value="1">Level 1</option>
            <option value="2">Level 2</option>
            <option value="3">Level 3</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Loader2 size={24} className="animate-spin text-gold" /></div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<TrendingUp size={22} />}
          title="No escalated tickets"
          description="No escalated tickets match the current filters. All tickets are within normal service levels."
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((t) => {
            const isExpanded = expandedId === t.id;
            const ps = PRIORITY_STYLES[t.priority] || PRIORITY_STYLES.Medium;
            const esc = getEscalationInfo(t);
            return (
              <section key={t.id} className="card overflow-hidden">
                <button
                  onClick={() => toggleExpand(t.id)}
                  className="w-full p-4 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-navy-800/50 transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-red-50 dark:bg-red-500/10 flex items-center justify-center shrink-0 text-red-500">
                      <ArrowUpRight size={16} />
                    </div>
                    <div className="min-w-0 text-left">
                      <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 truncate">{t.title}</p>
                      <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                        <span className="text-[11px] font-mono text-slate-400">{t.ticketId}</span>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${ps.bg} ${ps.color}`}>{t.priority}</span>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${esc.bg} ${esc.color}`}>{esc.label}</span>
                        <span className="text-[11px] text-slate-400">{t.assignedTo}</span>
                      </div>
                    </div>
                  </div>
                  <ChevronDown size={16} className={`shrink-0 text-slate-400 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4">
                    <div className="border-t border-slate-100 dark:border-navy-700/60 pt-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-800/50">
                          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">Escalation Level</p>
                          <div className="flex items-center gap-2">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${esc.bg} ${esc.color}`}>{esc.label}</span>
                            <span className="text-[12px] text-slate-600 dark:text-slate-300">{esc.description}</span>
                          </div>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-800/50">
                          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">SLA Hours</p>
                          <div className="flex items-center gap-1.5">
                            <Clock size={12} className="text-slate-400" />
                            <span className={`text-[12px] font-medium ${t.slaHours <= 12 ? "text-red-500" : t.slaHours <= 24 ? "text-orange-500" : "text-slate-600 dark:text-slate-300"}`}>{t.slaHours}h</span>
                          </div>
                        </div>
                      </div>

                      <div className="mb-4">
                        <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1.5">Last Update</p>
                        <p className="text-[13px] text-slate-700 dark:text-slate-200">{t.lastUpdate}</p>
                      </div>

                      <div>
                        <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-2">Escalation Timeline</p>
                        <div className="space-y-0">
                          {t.timeline.map((entry, i) => {
                            const entryStyle = STATUS_STYLES[entry.status] || STATUS_STYLES.Open;
                            return (
                              <div key={i} className="flex gap-3">
                                <div className="flex flex-col items-center">
                                  <div className={`w-2.5 h-2.5 rounded-full mt-1.5 ${entry.status === "Escalated" ? "bg-red-500" : entry.status === "Resolved" ? "bg-green-500" : entry.status === "In Progress" ? "bg-blue-500" : "bg-yellow-500"}`} />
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
        {escalatedTickets.length} escalated tickets | Escalation Module · Part of HostelCore Operations
      </div>
    </main>
  );
}