"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import { ClipboardList, Plus } from "lucide-react";
import { LEAVE_REQUESTS, type LeaveStatus } from "@/lib/data/parent-portal-data";
import NewLeaveRequestModal from "@/components/dashboard/NewLeaveRequestModal";

const STATUS_CLASS: Record<LeaveStatus, string> = {
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Approved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Rejected: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

export default function LeaveRequestsPage() {
  const [loading, setLoading] = useState(true);
  const [showNewRequest, setShowNewRequest] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Parent Portal · Leave Requests" />

      {loading ? (
        <PageSkeleton />
      ) : (
        <section className="card">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-slate-800 dark:text-white">Leave & Outing Requests</h2>
              <p className="text-[12px] text-slate-500 dark:text-slate-400">Track requests raised on behalf of your ward</p>
            </div>
            <button
              onClick={() => setShowNewRequest(true)}
              className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition"
            >
              <Plus size={14} /> New Request
            </button>
          </div>

          {LEAVE_REQUESTS.length === 0 ? (
            <div className="p-6">
              <EmptyState
                icon={<ClipboardList size={20} />}
                title="No leave requests yet"
                description="Requests you raise for your ward will show up here with live status updates."
              />
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {LEAVE_REQUESTS.map((req) => (
                <div key={req.id} className="p-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">
                      {req.type} · {req.from}{req.from !== req.to ? ` – ${req.to}` : ""}
                    </p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">{req.reason}</p>
                    <p className="text-[11px] text-slate-400 mt-1">Applied on {req.appliedOn} · {req.id}</p>
                  </div>
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full self-start sm:self-center ${STATUS_CLASS[req.status]}`}>
                    {req.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {showNewRequest && <NewLeaveRequestModal onClose={() => setShowNewRequest(false)} />}
    </main>
  );
}
