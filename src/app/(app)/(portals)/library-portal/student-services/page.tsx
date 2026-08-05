"use client";

import { useEffect, useMemo, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { Search, BookMarked, History, Bookmark, Check, X } from "lucide-react";
import { STUDENT_LIBRARY_PROFILES, READING_HISTORY, RESERVATIONS } from "@/lib/data/librarian-data";

function StudentSearchTab() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => STUDENT_LIBRARY_PROFILES.filter((s) => s.name.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <section className="card">
      <div className="p-4 border-b border-slate-100 dark:border-navy-700">
        <div className="relative max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search student…" className="w-full pl-8 pr-3 py-2 text-[12.5px] rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
      </div>
      <div className="divide-y divide-slate-100 dark:divide-navy-700">
        {filtered.map((s) => (
          <div key={s.id} className="p-4 flex items-center justify-between">
            <div>
              <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{s.name}</p>
              <p className="text-[12px] text-slate-500 dark:text-slate-400">{s.room} · {s.totalBorrowed} books borrowed total</p>
            </div>
            <div className="text-right">
              <p className="text-[12px] text-slate-600 dark:text-slate-300">{s.currentBorrowings} current</p>
              {s.overdue > 0 && <p className="text-[11px] text-rose-500">{s.overdue} overdue</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function BorrowingHistoryTab() {
  const entries = Object.entries(READING_HISTORY);
  return entries.length === 0 ? (
    <EmptyState icon={<History size={20} />} title="No reading history" description="Student borrowing history will appear here." />
  ) : (
    <div className="space-y-4">
      {entries.map(([id, history]) => {
        const student = STUDENT_LIBRARY_PROFILES.find((s) => s.id === id);
        return (
          <section key={id} className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">{student?.name ?? id}</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {history.map((h, i) => (
                <div key={i} className="p-3.5 flex items-center justify-between">
                  <p className="text-[12.5px] text-slate-700 dark:text-slate-100">{h.book}</p>
                  <span className="text-[11px] text-slate-400">{h.date}</span>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function ReservationsTab() {
  const [items, setItems] = useState(RESERVATIONS);
  const [msg, setMsg] = useState("");
  const act = (id: string, decision: string) => {
    setItems((prev) => prev.filter((r) => r.id !== id));
    setMsg(`Reservation ${decision}`);
  };
  return (
    <div>
      {msg && <div className="mb-3"><InlineBanner tone="success" message={msg} /></div>}
      {items.length === 0 ? (
        <EmptyState icon={<Bookmark size={20} />} title="No pending reservations" description="Book reservation requests will appear here for approval." />
      ) : (
        <section className="card divide-y divide-slate-100 dark:divide-navy-700">
          {items.map((r) => (
            <div key={r.id} className="p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{r.book}</p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">{r.student} · Requested {r.requestedOn}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => act(r.id, "approved")} className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 flex items-center justify-center hover:brightness-95"><Check size={14} /></button>
                <button onClick={() => act(r.id, "denied")} className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-500/10 text-rose-600 flex items-center justify-center hover:brightness-95"><X size={14} /></button>
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

export default function StudentLibraryServicesPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Librarian Portal · Student Library Services" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "search", label: "Student Search & Borrowings", icon: <BookMarked size={13} />, content: <StudentSearchTab /> },
            { id: "history", label: "Borrowing / Reading History", icon: <History size={13} />, content: <BorrowingHistoryTab /> },
            { id: "reservations", label: "Reservation Approval", icon: <Bookmark size={13} />, content: <ReservationsTab /> },
          ]}
        />
      )}
    </main>
  );
}
