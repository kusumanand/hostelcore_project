"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { FileText, ListOrdered, UserPlus, Plus } from "lucide-react";
import { APPLICATIONS, WAITING_LIST, type Application } from "@/lib/data/receptionist-data";

const STATUS_CLASS: Record<Application["status"], string> = {
  New: "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300",
  "Under Verification": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Approved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Waitlisted: "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400",
};

function ApplicationsTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {APPLICATIONS.map((a) => (
        <div key={a.id} className="p-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{a.name}</p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">{a.course} · Applied {a.appliedOn}</p>
          </div>
          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${STATUS_CLASS[a.status]}`}>{a.status}</span>
        </div>
      ))}
    </section>
  );
}

function RegistrationTab() {
  const [success, setSuccess] = useState(false);
  return (
    <section className="card p-5 max-w-lg">
      <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Register Student / Hostel Registration</h3>
      <div className="grid grid-cols-2 gap-3 mb-3">
        <input placeholder="Full name" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        <input placeholder="Course" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
      </div>
      {success && <div className="mb-3"><InlineBanner tone="success" message="Student registered for admission" /></div>}
      <button onClick={() => setSuccess(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
        <UserPlus size={14} /> Register
      </button>
    </section>
  );
}

function WaitingListTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {WAITING_LIST.map((w) => (
        <div key={w.id} className="p-4 flex items-center justify-between">
          <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{w.name} <span className="text-slate-400 font-normal">· {w.course}</span></p>
          <span className="text-[12px] text-slate-500 dark:text-slate-400">Position #{w.position}</span>
        </div>
      ))}
    </section>
  );
}

export default function AdmissionsPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Receptionist Portal · Admissions Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "applications", label: "Applications & Verification", icon: <FileText size={13} />, content: <ApplicationsTab /> },
            { id: "register", label: "Student Registration", icon: <UserPlus size={13} />, content: <RegistrationTab /> },
            { id: "waitlist", label: "Waiting List", icon: <ListOrdered size={13} />, content: <WaitingListTab /> },
          ]}
        />
      )}
    </main>
  );
}
