"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import InlineBanner from "@/components/ui/InlineBanner";
import { MessageSquareWarning, UserPlus } from "lucide-react";
import { COMPLAINTS } from "@/lib/data/admin-portal-data";

export default function AdminComplaintsPage() {
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Admin Portal · Complaints & Helpdesk" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          {msg && <InlineBanner tone="success" message={msg} />}
          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><MessageSquareWarning size={14} /> Student & Employee Complaints</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {COMPLAINTS.map((c) => (
                <div key={c.id} className="p-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{c.title}</p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400">{c.raisedBy} · {c.category}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${c.status === "Open" ? "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300" : "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300"}`}>{c.status}</span>
                    <button onClick={() => setMsg(`${c.title} assigned`)} className="text-[11px] font-semibold px-3 py-1.5 rounded-lg border border-slate-200 dark:border-navy-700 hover:border-gold/50 transition flex items-center gap-1">
                      <UserPlus size={12} /> Assign
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
