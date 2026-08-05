"use client";

import { useState, useEffect } from "react";
import {
  Clock, ListChecks, Activity, Repeat, Search, Loader2, ChevronDown,
  CheckCircle2, AlertTriangle, Info, AlertCircle, X,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import EmptyState from "@/components/ui/EmptyState";
import { OPS_TICKETS, type OpsTicket, type OpsTicketStatus } from "@/lib/data/ops-complaint-data";

const STATUS_STYLES: Record<OpsTicketStatus, { label: string; color: string; bg: string; dot: string }> = {
  Open: { label: "Open", color: "text-yellow-600 dark:text-yellow-400", bg: "bg-yellow-50 dark:bg-yellow-500/10", dot: "bg-yellow-500" },
  "In Progress": { label: "In Progress", color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10", dot: "bg-blue-500" },
  Resolved: { label: "Resolved", color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-500/10", dot: "bg-green-500" },
  Closed: { label: "Closed", color: "text-gray-600 dark:text-gray-400", bg: "bg-gray-50 dark:bg-gray-500/10", dot: "bg-gray-500" },
  Escalated: { label: "Escalated", color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-500/10", dot: "bg-red-500" },
};

export default function TicketTimelinePage() {
  const [tickets, setTickets] = useState<OpsTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTicket, setSelectedTicket] = useState<OpsTicket | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    setTickets(OPS_TICKETS);
    setLoading(false);
  }, []);

  const timelineEntries = tickets.reduce((sum, t) => sum + t.timeline.length, 0);
  const ticketsWithHistory = tickets.filter((t) => t.timeline.length > 1).length;

  const filtered = tickets.filter((t) => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!t.title.toLowerCase().includes(q) && !t.ticketId.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Operations · Ticket Timeline" />

      <div>
        <h1 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <Clock size={22} className="text-gold" />
          Ticket Timeline
        </h1>
        <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Follow ticket status history and track updates over time</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Activity size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Timeline Events" value={String(timelineEntries)} delta="Process visibility" deltaTone="neutral" />
        <StatCard icon={<ListChecks size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Tickets w/ History" value={String(ticketsWithHistory)} delta="Tracked workflows" deltaTone="up" />
        <StatCard icon={<Repeat size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="Total Tickets" value={String(tickets.length)} delta="All workflows" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Resolved" value={String(tickets.filter((t) => t.status === "Resolved" || t.status === "Closed").length)} delta="Completed" deltaTone="up" />
      </div>

      <div className="card p-4">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tickets by title or ID..."
            className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Loader2 size={24} className="animate-spin text-gold" /></div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Clock size={22} />}
          title="No tickets found"
          description="No tickets match the current search."
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((t) => {
            const isExpanded = expandedId === t.id;
            return (
              <section key={t.id} className="card overflow-hidden">
                <button
                  onClick={() => toggleExpand(t.id)}
                  className="w-full p-4 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-navy-800/50 transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-navy-700 flex items-center justify-center shrink-0 text-slate-500">
                      <Activity size={16} />
                    </div>
                    <div className="min-w-0 text-left">
                      <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 truncate">{t.title}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[11px] font-mono text-slate-400">{t.ticketId}</span>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${STATUS_STYLES[t.status].bg} ${STATUS_STYLES[t.status].color}`}>{t.status}</span>
                        <span className="text-[11px] text-slate-400">{t.timeline.length} events</span>
                      </div>
                    </div>
                  </div>
                  <ChevronDown size={16} className={`shrink-0 text-slate-400 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4">
                    <div className="border-t border-slate-100 dark:border-navy-700/60 pt-4">
                      <div className="space-y-0">
                        {t.timeline.map((entry, i) => {
                          const ss = STATUS_STYLES[entry.status] || STATUS_STYLES.Open;
                          return (
                            <div key={i} className="flex gap-3">
                              <div className="flex flex-col items-center">
                                <div className={`w-2.5 h-2.5 rounded-full mt-1.5 ${ss.dot}`} />
                                {i < t.timeline.length - 1 && <div className="w-px flex-1 bg-slate-200 dark:bg-navy-600" />}
                              </div>
                              <div className="pb-4">
                                <p className="text-[13px] text-slate-700 dark:text-slate-200">{entry.note}</p>
                                <div className="flex items-center gap-2 mt-0.5">
                                  <span className="text-[11px] text-slate-400">{entry.time}</span>
                                  <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${ss.bg} ${ss.color}`}>{entry.status}</span>
                                </div>
                              </div>
                            </div>
                          );
                        })}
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
        {tickets.length} total tickets | Ticket Timeline Module · Part of HostelCore Operations
      </div>
    </main>
  );
}