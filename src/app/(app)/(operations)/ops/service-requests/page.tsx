"use client";

import { useState, useEffect } from "react";
import {
  CircleHelp, ListChecks, Clock, Users, CheckCircle2, AlertCircle,
  Search, Loader2, ChevronDown, Building2, UserRound, BookOpen, Utensils,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import EmptyState from "@/components/ui/EmptyState";
import { OPS_SERVICE_REQUESTS, type OpsServiceRequest } from "@/lib/data/ops-complaint-data";

const STATUS_STYLES: Record<string, { color: string; bg: string; dot: string }> = {
  New: { color: "text-yellow-600 dark:text-yellow-400", bg: "bg-yellow-50 dark:bg-yellow-500/10", dot: "bg-yellow-500" },
  Assigned: { color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10", dot: "bg-blue-500" },
  "In Progress": { color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-50 dark:bg-orange-500/10", dot: "bg-orange-500" },
  Resolved: { color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-500/10", dot: "bg-green-500" },
};

const PRIORITY_STYLES: Record<string, { color: string; bg: string }> = {
  Critical: { color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-500/10" },
  High: { color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-50 dark:bg-orange-500/10" },
  Medium: { color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10" },
  Low: { color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-500/10" },
};

const SOURCE_ICONS: Record<string, { icon: React.ReactNode; color: string; bg: string }> = {
  Student: { icon: <UserRound size={14} />, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10" },
  Reception: { icon: <Building2 size={14} />, color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-50 dark:bg-purple-500/10" },
  Warden: { icon: <Users size={14} />, color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-50 dark:bg-orange-500/10" },
  Mess: { icon: <Utensils size={14} />, color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-500/10" },
  Library: { icon: <BookOpen size={14} />, color: "text-cyan-600 dark:text-cyan-400", bg: "bg-cyan-50 dark:bg-cyan-500/10" },
};

export default function ServiceRequestsPage() {
  const [requests, setRequests] = useState<OpsServiceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [filterSource, setFilterSource] = useState("ALL");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    setRequests(OPS_SERVICE_REQUESTS);
    setLoading(false);
  }, []);

  const newCount = requests.filter((r) => r.status === "New").length;
  const assignedCount = requests.filter((r) => r.status === "Assigned").length;
  const inProgressCount = requests.filter((r) => r.status === "In Progress").length;
  const resolvedCount = requests.filter((r) => r.status === "Resolved").length;
  const highPriorityCount = requests.filter((r) => r.priority === "High" || r.priority === "Critical").length;

  const filtered = requests.filter((r) => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!r.title.toLowerCase().includes(q) && !r.id.toLowerCase().includes(q) && !r.category.toLowerCase().includes(q)) return false;
    }
    if (filterStatus !== "ALL" && r.status !== filterStatus) return false;
    if (filterSource !== "ALL" && r.source !== filterSource) return false;
    return true;
  });

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Operations · Service Requests" />

      <div>
        <h1 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <CircleHelp size={22} className="text-gold" />
          Service Requests
        </h1>
        <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Manage service-level requests across maintenance, inventory, administration, and resident support operations</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Users size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="New Requests" value={String(newCount)} delta="Awaiting assignment" deltaTone="neutral" />
        <StatCard icon={<ListChecks size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Assigned" value={String(assignedCount)} delta="Ready for work" deltaTone="neutral" />
        <StatCard icon={<Clock size={18} />} iconColor="#EA580C" iconBg="#FFEDD5" label="In Progress" value={String(inProgressCount)} delta="Being handled" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Resolved" value={String(resolvedCount)} delta="Completed" deltaTone="up" />
      </div>

      <div className="card p-4 space-y-3">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search service requests..."
              className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="h-9 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-xs focus:outline-none focus:ring-2 focus:ring-gold/50"
          >
            <option value="ALL">All Statuses</option>
            <option value="New">New</option>
            <option value="Assigned">Assigned</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
          <select
            value={filterSource}
            onChange={(e) => setFilterSource(e.target.value)}
            className="h-9 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-xs focus:outline-none focus:ring-2 focus:ring-gold/50"
          >
            <option value="ALL">All Sources</option>
            <option value="Student">Student</option>
            <option value="Reception">Reception</option>
            <option value="Warden">Warden</option>
            <option value="Mess">Mess</option>
            <option value="Library">Library</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Loader2 size={24} className="animate-spin text-gold" /></div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<CircleHelp size={22} />}
          title="No service requests found"
          description="No service requests match the current filters."
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((r) => {
            const isExpanded = expandedId === r.id;
            const ss = STATUS_STYLES[r.status] || STATUS_STYLES.New;
            const ps = PRIORITY_STYLES[r.priority] || PRIORITY_STYLES.Medium;
            const src = SOURCE_ICONS[r.source] || SOURCE_ICONS.Student;
            return (
              <section key={r.id} className="card overflow-hidden">
                <button
                  onClick={() => toggleExpand(r.id)}
                  className="w-full p-4 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-navy-800/50 transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-navy-700 flex items-center justify-center shrink-0 text-slate-500">
                      <CircleHelp size={16} />
                    </div>
                    <div className="min-w-0 text-left">
                      <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 truncate">{r.title}</p>
                      <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                        <span className="text-[11px] font-mono text-slate-400">{r.id}</span>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${src.bg} ${src.color}`}>{src.icon}{r.source}</span>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${ss.bg} ${ss.color}`}>{r.status}</span>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${ps.bg} ${ps.color}`}>{r.priority}</span>
                      </div>
                    </div>
                  </div>
                  <ChevronDown size={16} className={`shrink-0 text-slate-400 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4">
                    <div className="border-t border-slate-100 dark:border-navy-700/60 pt-4">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-800/50">
                          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">Category</p>
                          <p className="text-[12px] text-slate-700 dark:text-slate-200">{r.category}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-800/50">
                          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">Requested On</p>
                          <p className="text-[12px] text-slate-700 dark:text-slate-200">{r.date}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-800/50">
                          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">SLA Hours</p>
                          <p className={`text-[12px] font-medium ${r.slaHours <= 24 ? "text-orange-500" : "text-slate-700 dark:text-slate-200"}`}>{r.slaHours}h</p>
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
        {requests.length} total requests | Service Requests Module · Part of HostelCore Operations
      </div>
    </main>
  );
}