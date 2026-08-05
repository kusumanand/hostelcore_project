"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import { Megaphone, Pin } from "lucide-react";
import { NOTICES, type Notice } from "@/lib/data/parent-portal-data";

const CATEGORY_CLASS: Record<Notice["category"], string> = {
  General: "bg-slate-100 text-slate-600 dark:bg-navy-700 dark:text-slate-300",
  Fees: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Academic: "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300",
  Event: "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300",
  Emergency: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

export default function NoticesPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Parent Portal · Notices" />

      {loading ? (
        <PageSkeleton />
      ) : NOTICES.length === 0 ? (
        <EmptyState icon={<Megaphone size={20} />} title="No notices yet" description="Hostel announcements and circulars will appear here." />
      ) : (
        NOTICES.map((n) => (
          <section key={n.id} className="card p-4 flex gap-3">
            <div className="w-9 h-9 rounded-lg gold-gradient/10 flex items-center justify-center shrink-0 text-navy-950 dark:text-white">
              {n.pinned ? <Pin size={16} /> : <Megaphone size={16} />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <p className="text-[13px] font-semibold text-slate-800 dark:text-white">{n.title}</p>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${CATEGORY_CLASS[n.category]}`}>{n.category}</span>
              </div>
              <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{n.body}</p>
              <p className="text-[11px] text-slate-400 mt-2">Posted {n.postedOn}</p>
            </div>
          </section>
        ))
      )}
    </main>
  );
}
