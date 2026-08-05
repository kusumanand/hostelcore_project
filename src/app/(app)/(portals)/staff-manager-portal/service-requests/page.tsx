"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import InlineBanner from "@/components/ui/InlineBanner";
import { MessageSquareWarning, UserPlus, AlertTriangle } from "lucide-react";
import { SERVICE_REQUESTS, type ServiceRequest } from "@/lib/data/staff-manager-data";

const STATUS_CLASS: Record<ServiceRequest["status"], string> = {
  New: "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300",
  Assigned: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  "In Progress": "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300",
  Resolved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
};

export default function ServiceRequestsPage() {
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Staff Manager Portal · Service Request Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <section className="card">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700">
            <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Requests from Warden, Reception, Students, Mess, Library, Medical Room, Security & Administration</h3>
          </div>
          {msg && <div className="p-4"><InlineBanner tone="success" message={msg} /></div>}
          {SERVICE_REQUESTS.length === 0 ? (
            <div className="p-6"><EmptyState icon={<MessageSquareWarning size={20} />} title="No service requests" description="Requests from hostel departments will appear here." /></div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {SERVICE_REQUESTS.map((r) => (
                <div key={r.id} className="p-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{r.title}</p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400">{r.from} · {r.category} · SLA {r.slaHours}h · {r.date}</p>
                  </div>
                  {r.priority === "High" && <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300 flex items-center gap-1 self-start"><AlertTriangle size={11} /> High</span>}
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full self-start ${STATUS_CLASS[r.status]}`}>{r.status}</span>
                  <button onClick={() => setMsg(`${r.title} assigned to maintenance team`)} className="text-[11px] font-semibold px-3 py-1.5 rounded-lg border border-slate-200 dark:border-navy-700 hover:border-gold/50 transition flex items-center gap-1 self-start sm:self-center">
                    <UserPlus size={12} /> Assign Staff
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </main>
  );
}
