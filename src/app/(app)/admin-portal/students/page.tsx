"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { Users, UserPlus2 } from "lucide-react";
import { STUDENTS, NEW_ADMISSIONS } from "@/lib/data/admin-portal-data";

export default function AdminStudentsPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Admin Portal · Student Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><Users size={14} /> Student Directory</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {STUDENTS.map((s) => (
                <div key={s.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{s.name}</p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400">{s.room} · {s.course}</p>
                  </div>
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${s.status === "Active" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"}`}>{s.status}</span>
                </div>
              ))}
            </div>
          </section>
          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><UserPlus2 size={14} /> New Admissions & Registrations</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {NEW_ADMISSIONS.map((a) => (
                <div key={a.id} className="p-4 flex items-center justify-between">
                  <p className="text-[13px] text-slate-700 dark:text-slate-100">{a.name}</p>
                  <span className="text-[12px] text-amber-600 dark:text-amber-400">{a.status}</span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
