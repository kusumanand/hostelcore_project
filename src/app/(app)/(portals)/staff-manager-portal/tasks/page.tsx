"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import InlineBanner from "@/components/ui/InlineBanner";
import { ListChecks, Plus, ClipboardPlus } from "lucide-react";
import { TASKS, type Task } from "@/lib/data/staff-manager-data";

const COLUMNS: Task["status"][] = ["Pending", "In Progress", "Completed", "Overdue"];
const PRIORITY_CLASS: Record<Task["priority"], string> = {
  Low: "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400",
  Medium: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  High: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

export default function TaskManagementPage() {
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Staff Manager Portal · Task & Work Order Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <section className="card p-5 flex flex-col sm:flex-row sm:items-end gap-3">
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input placeholder="Task title" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
              <input placeholder="Assign to" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
              <input type="date" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
            </div>
            <button onClick={() => setSuccess(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2 shrink-0">
              <ClipboardPlus size={14} /> Assign Task
            </button>
          </section>
          {success && <InlineBanner tone="success" message="Task assigned" />}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COLUMNS.map((col) => {
              const items = TASKS.filter((t) => t.status === col);
              return (
                <div key={col} className="card p-3">
                  <h3 className="text-[12.5px] font-semibold text-slate-700 dark:text-slate-100 mb-3 flex items-center gap-2">
                    <ListChecks size={14} /> {col} <span className="text-slate-400 font-normal">({items.length})</span>
                  </h3>
                  {items.length === 0 ? (
                    <p className="text-[11px] text-slate-400 py-4 text-center">No tasks</p>
                  ) : (
                    <div className="space-y-2">
                      {items.map((t) => (
                        <div key={t.id} className="p-3 rounded-lg border border-slate-100 dark:border-navy-700">
                          <p className="text-[12px] font-medium text-slate-700 dark:text-slate-100">{t.title}</p>
                          <p className="text-[11px] text-slate-400 mt-1">{t.assignedTo} · Due {t.dueDate}</p>
                          <span className={`inline-block mt-2 text-[10px] font-semibold px-2 py-0.5 rounded-full ${PRIORITY_CLASS[t.priority]}`}>{t.priority}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}
    </main>
  );
}
