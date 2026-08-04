"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { UserCheck, LogOut, History, ShieldBan, Printer, Plus } from "lucide-react";
import { VISITORS, VISITOR_BLACKLIST, type VisitorStatus } from "@/lib/data/security-guard-data";

const STATUS_CLASS: Record<VisitorStatus, string> = {
  "Checked In": "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "Checked Out": "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400",
  "Pending Approval": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Denied: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

function EntryTab() {
  const [success, setSuccess] = useState(false);
  return (
    <div className="space-y-4">
      <section className="card p-5 max-w-lg">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Visitor Entry</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <input placeholder="Visitor name" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
          <input placeholder="Visiting (student name)" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
          <input placeholder="Relation" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
          <input placeholder="ID Proof number" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
        {success && <div className="mb-3"><InlineBanner tone="success" message="Visitor checked in and pass printed" /></div>}
        <div className="flex gap-2">
          <button onClick={() => setSuccess(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
            <Plus size={14} /> Check In
          </button>
          <button className="border border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-300 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:border-gold/50 transition flex items-center gap-2">
            <Printer size={14} /> Print Pass
          </button>
        </div>
      </section>

      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Today's Visitors</h3></div>
        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {VISITORS.map((v) => (
            <div key={v.id} className="p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{v.name} <span className="text-slate-400 font-normal">· {v.relation}</span></p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">Visiting {v.visiting} · {v.time}</p>
              </div>
              <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${STATUS_CLASS[v.status]}`}>{v.status}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function ExitTab() {
  const checkedIn = VISITORS.filter((v) => v.status === "Checked In");
  return checkedIn.length === 0 ? (
    <EmptyState icon={<LogOut size={20} />} title="No visitors currently inside" description="Visitors who check out will move here." />
  ) : (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {checkedIn.map((v) => (
        <div key={v.id} className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{v.name}</p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">Visiting {v.visiting}</p>
          </div>
          <button className="text-[12px] font-semibold px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-navy-700 hover:border-gold/50 transition">Check Out</button>
        </div>
      ))}
    </section>
  );
}

function ApprovalTab() {
  const pending = VISITORS.filter((v) => v.status === "Pending Approval");
  return pending.length === 0 ? (
    <EmptyState icon={<UserCheck size={20} />} title="No pending approvals" description="Visitor requests awaiting warden approval will appear here." />
  ) : (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {pending.map((v) => (
        <div key={v.id} className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{v.name} <span className="text-slate-400 font-normal">· {v.relation}</span></p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">Visiting {v.visiting} · {v.time}</p>
          </div>
          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${STATUS_CLASS[v.status]}`}>{v.status}</span>
        </div>
      ))}
    </section>
  );
}

function BlacklistTab() {
  return VISITOR_BLACKLIST.length === 0 ? (
    <EmptyState icon={<ShieldBan size={20} />} title="No blacklisted visitors" description="Blocked visitors will be listed here." />
  ) : (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {VISITOR_BLACKLIST.map((b) => (
        <div key={b.id} className="p-4 flex items-center gap-3">
          <ShieldBan size={16} className="text-rose-500 shrink-0" />
          <div>
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{b.name}</p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">{b.reason} · Added {b.addedOn}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

export default function VisitorManagementPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Security Guard Portal · Visitor Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "entry", label: "Visitor Entry", icon: <UserCheck size={13} />, content: <EntryTab /> },
            { id: "exit", label: "Visitor Exit", icon: <LogOut size={13} />, content: <ExitTab /> },
            { id: "approval", label: "Approval Status", icon: <UserCheck size={13} />, content: <ApprovalTab /> },
            { id: "blacklist", label: "Blacklist", icon: <ShieldBan size={13} />, content: <BlacklistTab /> },
          ]}
        />
      )}
    </main>
  );
}
