"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import { Star, MessageSquareWarning, Lightbulb } from "lucide-react";
import { MEAL_RATINGS, MESS_COMPLAINTS, STUDENT_SUGGESTIONS, type MessComplaint } from "@/lib/data/mess-manager-data";

const STATUS_CLASS: Record<MessComplaint["status"], string> = {
  Open: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  "In Progress": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Resolved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
};

function FeedbackTab() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {Object.entries(MEAL_RATINGS).map(([k, v]) => (
          <div key={k} className="card p-4 text-center">
            <p className="text-[11px] text-slate-400 capitalize mb-1">{k} Rating</p>
            <p className="text-2xl font-bold text-slate-800 dark:text-white flex items-center justify-center gap-1">{v} <Star size={16} className="fill-gold text-gold" /></p>
          </div>
        ))}
      </div>
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center gap-2"><Lightbulb size={15} className="text-amber-500" /><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Student Suggestions</h3></div>
        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {STUDENT_SUGGESTIONS.map((s) => (
            <div key={s.id} className="p-4">
              <p className="text-[13px] text-slate-700 dark:text-slate-100">{s.suggestion}</p>
              <p className="text-[11px] text-slate-400 mt-1">{s.student} · {s.date}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function ComplaintsTab() {
  return MESS_COMPLAINTS.length === 0 ? (
    <EmptyState icon={<MessageSquareWarning size={20} />} title="No complaints" description="Student complaints about food, hygiene, or service will appear here." />
  ) : (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {MESS_COMPLAINTS.map((c) => (
        <div key={c.id} className="p-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{c.title}</p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">{c.category} · {c.raisedBy} · {c.raisedOn}</p>
          </div>
          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${STATUS_CLASS[c.status]}`}>{c.status}</span>
        </div>
      ))}
    </section>
  );
}

export default function FeedbackComplaintsPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Mess Manager Portal · Student Feedback & Complaints" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "feedback", label: "Feedback", icon: <Star size={13} />, content: <FeedbackTab /> },
            { id: "complaints", label: "Complaints", icon: <MessageSquareWarning size={13} />, content: <ComplaintsTab /> },
          ]}
        />
      )}
    </main>
  );
}
