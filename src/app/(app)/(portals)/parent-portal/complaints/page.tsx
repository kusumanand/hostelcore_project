"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import { MessageSquareWarning, Plus } from "lucide-react";
import { COMPLAINTS, type ComplaintStatus } from "@/lib/data/parent-portal-data";
import RaiseComplaintModal from "@/components/dashboard/RaiseComplaintModal";

const STATUS_CLASS: Record<ComplaintStatus, string> = {
  Open: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  "In Progress": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Resolved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
};

export default function ComplaintsPage() {
  const [loading, setLoading] = useState(true);
  const [showRaiseComplaint, setShowRaiseComplaint] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Parent Portal · Complaint Tracking" />

      {loading ? (
        <PageSkeleton />
      ) : (
        <section className="card">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-slate-800 dark:text-white">Complaints</h2>
              <p className="text-[12px] text-slate-500 dark:text-slate-400">Raised for your ward's room, mess, or hostel services</p>
            </div>
            <button
              onClick={() => setShowRaiseComplaint(true)}
              className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition"
            >
              <Plus size={14} /> Raise Complaint
            </button>
          </div>

          {COMPLAINTS.length === 0 ? (
            <div className="p-6">
              <EmptyState icon={<MessageSquareWarning size={20} />} title="No complaints raised" description="Complaints you raise will be tracked here until resolved." />
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {COMPLAINTS.map((c) => (
                <div key={c.id} className="p-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{c.title}</p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">{c.category} · Raised {c.raisedOn}</p>
                    <p className="text-[11px] text-slate-400 mt-1">{c.lastUpdate}</p>
                  </div>
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full self-start sm:self-center ${STATUS_CLASS[c.status]}`}>
                    {c.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {showRaiseComplaint && <RaiseComplaintModal onClose={() => setShowRaiseComplaint(false)} />}
    </main>
  );
}
