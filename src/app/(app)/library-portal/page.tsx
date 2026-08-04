"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import {
  BookOpen, CheckCircle2, BookMarked, AlertTriangle, Bookmark,
  ArrowRight, PlusCircle, ScanLine, RotateCcw, FileBarChart,
} from "lucide-react";
import { LIBRARY_OVERVIEW, ISSUE_RECORDS, RESERVATIONS } from "@/lib/data/librarian-data";

const QUICK_ACTIONS = [
  { label: "Add Book", href: "/library-portal/catalogue", icon: <PlusCircle size={16} /> },
  { label: "Issue Book", href: "/library-portal/issue-return", icon: <ScanLine size={16} /> },
  { label: "Return Book", href: "/library-portal/issue-return", icon: <RotateCcw size={16} /> },
  { label: "Student Search", href: "/library-portal/student-services", icon: <BookMarked size={16} /> },
  { label: "Generate Report", href: "/library-portal/reports", icon: <FileBarChart size={16} /> },
];

export default function LibraryPortalDashboard() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Librarian Portal · Library Overview" />
      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            <StatCard icon={<BookOpen size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Books" value={LIBRARY_OVERVIEW.totalBooks.toLocaleString("en-IN")} deltaTone="neutral" delta="In catalogue" />
            <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Available" value={LIBRARY_OVERVIEW.available.toLocaleString("en-IN")} deltaTone="up" delta="Ready to issue" />
            <StatCard icon={<BookMarked size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Issued" value={String(LIBRARY_OVERVIEW.issued)} deltaTone="neutral" delta="Currently out" />
            <StatCard icon={<AlertTriangle size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Overdue" value={String(LIBRARY_OVERVIEW.overdue)} deltaTone="down" delta="Needs follow-up" />
            <StatCard icon={<Bookmark size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Reservations" value={String(LIBRARY_OVERVIEW.reservations)} deltaTone="neutral" delta="Pending" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Recent Transactions</h3>
                <Link href="/library-portal/issue-return" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1">View all <ArrowRight size={11} /></Link>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {ISSUE_RECORDS.map((r) => (
                  <div key={r.id} className="p-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100 truncate">{r.book}</p>
                      <p className="text-[11px] text-slate-400">{r.student} · Due {r.dueDate}</p>
                    </div>
                    <span className={`text-[10.5px] font-semibold px-2 py-1 rounded-full shrink-0 ${r.status === "Overdue" ? "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300" : r.status === "Issued" ? "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300" : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"}`}>{r.status}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Reservations</h3>
                <Link href="/library-portal/student-services" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1">View all <ArrowRight size={11} /></Link>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {RESERVATIONS.map((r) => (
                  <div key={r.id} className="p-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100 truncate">{r.book}</p>
                      <p className="text-[11px] text-slate-400">{r.student} · Requested {r.requestedOn}</p>
                    </div>
                    <span className="text-[10.5px] font-semibold px-2 py-1 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300 shrink-0">{r.status}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section>
            <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              {QUICK_ACTIONS.map((a) => (
                <Link key={a.label} href={a.href} className="card flex flex-col items-center justify-center gap-1.5 p-3 text-center hover:border-gold/50 hover:shadow-sm transition-all">
                  <div className="w-8 h-8 rounded-lg bg-gold/10 text-gold-dark dark:text-gold flex items-center justify-center">{a.icon}</div>
                  <span className="text-[10.5px] font-medium text-slate-600 dark:text-slate-300 leading-tight">{a.label}</span>
                </Link>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
