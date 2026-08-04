"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import { UserPlus2, UserMinus2 } from "lucide-react";
import { ONBOARDING_CHECKLIST, OFFBOARDING_REQUESTS } from "@/lib/data/hr-manager-data";

function OnboardingTab() {
  const [checklist, setChecklist] = useState(ONBOARDING_CHECKLIST);
  const toggle = (i: number) => setChecklist((prev) => prev.map((c, idx) => (idx === i ? { ...c, done: !c.done } : c)));
  return (
    <section className="card">
      <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Joining Checklist — Meena Kumari (Housekeeping Staff)</h3></div>
      <div className="divide-y divide-slate-100 dark:divide-navy-700">
        {checklist.map((c, i) => (
          <label key={i} className="p-4 flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={c.done} onChange={() => toggle(i)} className="accent-gold w-4 h-4" />
            <span className={`text-[13px] ${c.done ? "line-through text-slate-400" : "text-slate-700 dark:text-slate-100"}`}>{c.task}</span>
          </label>
        ))}
      </div>
    </section>
  );
}

function OffboardingTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {OFFBOARDING_REQUESTS.map((o) => (
        <div key={o.id} className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{o.employee}</p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">Last day {o.lastDay}</p>
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">{o.status}</span>
        </div>
      ))}
    </section>
  );
}

export default function OnboardingOffboardingPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · HR Manager Portal · Onboarding & Offboarding" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "onboarding", label: "Employee Onboarding", icon: <UserPlus2 size={13} />, content: <OnboardingTab /> },
            { id: "offboarding", label: "Employee Offboarding", icon: <UserMinus2 size={13} />, content: <OffboardingTab /> },
          ]}
        />
      )}
    </main>
  );
}
