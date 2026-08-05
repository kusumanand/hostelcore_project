"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import { MessageSquareWarning, HeartHandshake } from "lucide-react";
import { COMPLAINTS, WELFARE_CASES, type Complaint } from "@/lib/data/warden-data";

const STATUS_CLASS: Record<Complaint["status"], string> = {
  Open: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  "In Progress": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Resolved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
};

function ComplaintsTab() {
  return COMPLAINTS.length === 0 ? (
    <EmptyState icon={<MessageSquareWarning size={20} />} title="No complaints" description="Student complaints will appear here." />
  ) : (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {COMPLAINTS.map((c) => (
        <div key={c.id} className="p-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{c.title}</p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">{c.student} · {c.category} · {c.date}</p>
          </div>
          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${STATUS_CLASS[c.status]}`}>{c.status}</span>
        </div>
      ))}
    </section>
  );
}

function WelfareTab() {
  return WELFARE_CASES.length === 0 ? (
    <EmptyState icon={<HeartHandshake size={20} />} title="No welfare cases" description="Counseling requests and welfare concerns will appear here." />
  ) : (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {WELFARE_CASES.map((w) => (
        <div key={w.id} className="p-4">
          <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{w.student}</p>
          <p className="text-[12px] text-slate-500 dark:text-slate-400">{w.concern}</p>
          <span className="text-[11px] text-amber-600 dark:text-amber-400">{w.status}</span>
        </div>
      ))}
    </section>
  );
}

export default function ComplaintsWelfarePage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Warden Portal · Complaints & Student Welfare" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "complaints", label: "Complaints", icon: <MessageSquareWarning size={13} />, content: <ComplaintsTab /> },
            { id: "welfare", label: "Student Welfare", icon: <HeartHandshake size={13} />, content: <WelfareTab /> },
          ]}
        />
      )}
    </main>
  );
}
