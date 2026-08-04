"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { ClipboardList, DoorOpen, Check, X } from "lucide-react";
import { LEAVE_REQUESTS, GATE_PASS_REQUESTS } from "@/lib/data/admin-portal-data";

function LeaveTab() {
  const [items, setItems] = useState(LEAVE_REQUESTS);
  const [msg, setMsg] = useState("");
  const act = (id: string, decision: string) => {
    setItems((prev) => prev.filter((l) => l.id !== id));
    setMsg(`Leave request ${decision}`);
  };
  return (
    <div>
      {msg && <div className="mb-3"><InlineBanner tone="success" message={msg} /></div>}
      <section className="card divide-y divide-slate-100 dark:divide-navy-700">
        {items.map((l) => (
          <div key={l.id} className="p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{l.name}</p>
              <p className="text-[12px] text-slate-500 dark:text-slate-400">{l.type} · {l.from} – {l.to}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => act(l.id, "approved")} className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 flex items-center justify-center hover:brightness-95"><Check size={14} /></button>
              <button onClick={() => act(l.id, "rejected")} className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-500/10 text-rose-600 flex items-center justify-center hover:brightness-95"><X size={14} /></button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

function GatePassTab() {
  const [items, setItems] = useState(GATE_PASS_REQUESTS);
  const [msg, setMsg] = useState("");
  const act = (id: string, decision: string) => {
    setItems((prev) => prev.filter((g) => g.id !== id));
    setMsg(`Gate pass ${decision}`);
  };
  return (
    <div>
      {msg && <div className="mb-3"><InlineBanner tone="success" message={msg} /></div>}
      <section className="card divide-y divide-slate-100 dark:divide-navy-700">
        {items.map((g) => (
          <div key={g.id} className="p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{g.name}</p>
              <p className="text-[12px] text-slate-500 dark:text-slate-400">{g.purpose} · {g.date}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => act(g.id, "approved")} className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 flex items-center justify-center hover:brightness-95"><Check size={14} /></button>
              <button onClick={() => act(g.id, "denied")} className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-500/10 text-rose-600 flex items-center justify-center hover:brightness-95"><X size={14} /></button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default function AdminLeaveGatePassPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Admin Portal · Leave & Gate Pass Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "leave", label: "Student & Employee Leave", icon: <ClipboardList size={13} />, content: <LeaveTab /> },
            { id: "gatepass", label: "Gate Pass", icon: <DoorOpen size={13} />, content: <GatePassTab /> },
          ]}
        />
      )}
    </main>
  );
}
