"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import { Contact, Plus } from "lucide-react";
import { VISITOR_REQUESTS, type VisitorRequestStatus } from "@/lib/data/parent-portal-data";
import RequestVisitModal from "@/components/dashboard/RequestVisitModal";

const STATUS_CLASS: Record<VisitorRequestStatus, string> = {
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Approved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Denied: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Completed: "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400",
};

export default function VisitorRequestsPage() {
  const [loading, setLoading] = useState(true);
  const [showRequestVisit, setShowRequestVisit] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Parent Portal · Visitor Requests" />

      {loading ? (
        <PageSkeleton />
      ) : (
        <section className="card">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-slate-800 dark:text-white">Visitor Requests</h2>
              <p className="text-[12px] text-slate-500 dark:text-slate-400">Request a visit or check approval status</p>
            </div>
            <button
              onClick={() => setShowRequestVisit(true)}
              className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition"
            >
              <Plus size={14} /> Request Visit
            </button>
          </div>

          {VISITOR_REQUESTS.length === 0 ? (
            <div className="p-6">
              <EmptyState icon={<Contact size={20} />} title="No visitor requests" description="Requests to visit your ward will appear here." />
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {VISITOR_REQUESTS.map((v) => (
                <div key={v.id} className="p-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{v.visitorName} <span className="text-slate-400 font-normal">· {v.relation}</span></p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">{v.requestedDate} · {v.timeSlot}</p>
                  </div>
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full self-start sm:self-center ${STATUS_CLASS[v.status]}`}>
                    {v.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {showRequestVisit && <RequestVisitModal onClose={() => setShowRequestVisit(false)} />}
    </main>
  );
}
