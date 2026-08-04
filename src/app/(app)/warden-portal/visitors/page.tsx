"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import InlineBanner from "@/components/ui/InlineBanner";
import Tabs from "@/components/ui/Tabs";
import { UserCheck, History, Check, X } from "lucide-react";
import { VISITOR_APPROVALS, VISITOR_HISTORY } from "@/lib/data/warden-data";

function ApprovalsTab() {
  const [items, setItems] = useState(VISITOR_APPROVALS);
  const [msg, setMsg] = useState("");
  const act = (id: string, decision: string) => {
    setItems((prev) => prev.filter((v) => v.id !== id));
    setMsg(`Visitor request ${decision}`);
  };
  return (
    <div>
      {msg && <div className="mb-3"><InlineBanner tone="success" message={msg} /></div>}
      <section className="card divide-y divide-slate-100 dark:divide-navy-700">
        {items.map((v) => (
          <div key={v.id} className="p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{v.visitor} <span className="text-slate-400 font-normal">· {v.relation}</span></p>
              <p className="text-[12px] text-slate-500 dark:text-slate-400">Visiting {v.visiting} · {v.date}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => act(v.id, "approved")} className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 flex items-center justify-center hover:brightness-95"><Check size={14} /></button>
              <button onClick={() => act(v.id, "denied")} className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-500/10 text-rose-600 flex items-center justify-center hover:brightness-95"><X size={14} /></button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

function HistoryTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {VISITOR_HISTORY.map((v) => (
        <div key={v.id} className="p-4 flex items-center justify-between">
          <p className="text-[13px] text-slate-700 dark:text-slate-100">{v.visitor} · {v.relation} → {v.visiting}</p>
          <span className="text-[12px] text-slate-500 dark:text-slate-400">{v.date} · {v.status}</span>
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
      <WelcomeHeader subtitle="HostelCore · Warden Portal · Visitor Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "approvals", label: "Visitor Approvals", icon: <UserCheck size={13} />, content: <ApprovalsTab /> },
            { id: "history", label: "Visitor History", icon: <History size={13} />, content: <HistoryTab /> },
          ]}
        />
      )}
    </main>
  );
}
