"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { UserCheck, Star, ShieldBan, Printer, Plus } from "lucide-react";
import { VISITORS, FREQUENT_VISITORS, VISITOR_BLACKLIST } from "@/lib/data/receptionist-data";

function RegistrationTab() {
  const [success, setSuccess] = useState(false);
  return (
    <div className="space-y-4">
      <section className="card p-5 max-w-lg">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Visitor Registration</h3>
        <div className="grid grid-cols-2 gap-3 mb-3">
          <input placeholder="Visitor name" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
          <input placeholder="Visiting student" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
        {success && <div className="mb-3"><InlineBanner tone="success" message="Visitor registered and pass printed" /></div>}
        <div className="flex gap-2">
          <button onClick={() => setSuccess(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
            <Plus size={14} /> Register
          </button>
          <button className="border border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-300 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:border-gold/50 transition flex items-center gap-2">
            <Printer size={14} /> Print Pass
          </button>
        </div>
      </section>
      <section className="card divide-y divide-slate-100 dark:divide-navy-700">
        {VISITORS.map((v) => (
          <div key={v.id} className="p-4 flex items-center justify-between">
            <div>
              <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{v.name} <span className="text-slate-400 font-normal">· {v.relation}</span></p>
              <p className="text-[12px] text-slate-500 dark:text-slate-400">Visiting {v.visiting} · {v.time}</p>
            </div>
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300">{v.status}</span>
          </div>
        ))}
      </section>
    </div>
  );
}

function FrequentTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {FREQUENT_VISITORS.map((f, i) => (
        <div key={i} className="p-4 flex items-center justify-between">
          <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100 flex items-center gap-1"><Star size={12} className="fill-gold text-gold" /> {f.name}</p>
          <span className="text-[12px] text-slate-500 dark:text-slate-400">{f.visits} visits</span>
        </div>
      ))}
    </section>
  );
}

function BlacklistTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {VISITOR_BLACKLIST.map((b, i) => (
        <div key={i} className="p-4 flex items-center gap-3">
          <ShieldBan size={16} className="text-rose-500" />
          <div>
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{b.name}</p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">{b.reason} · Added {b.addedOn}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

export default function ReceptionVisitorsPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Receptionist Portal · Visitor Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "registration", label: "Visitor Registration", icon: <UserCheck size={13} />, content: <RegistrationTab /> },
            { id: "frequent", label: "Frequent Visitors", icon: <Star size={13} />, content: <FrequentTab /> },
            { id: "blacklist", label: "Blacklisted Visitors", icon: <ShieldBan size={13} />, content: <BlacklistTab /> },
          ]}
        />
      )}
    </main>
  );
}
