"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { ClipboardList, DoorOpen, Check, X } from "lucide-react";
import { LEAVE_REQUESTS, GATE_PASS_REQUESTS, type LeaveRequest, type GatePassApproval } from "@/lib/data/warden-data";

function LeaveTab() {
  const [items, setItems] = useState<LeaveRequest[]>(LEAVE_REQUESTS);
  const [msg, setMsg] = useState("");
  const act = (id: string, status: LeaveRequest["status"]) => {
    setItems((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    setMsg(`Leave request ${status.toLowerCase()}`);
  };
  return (
    <div>
      {msg && <div className="mb-3"><InlineBanner tone="success" message={msg} /></div>}
      {items.length === 0 ? (
        <EmptyState icon={<ClipboardList size={20} />} title="No leave requests" description="Student leave requests will appear here." />
      ) : (
        <section className="card divide-y divide-slate-100 dark:divide-navy-700">
          {items.map((l) => (
            <div key={l.id} className="p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{l.student}</p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">{l.type} · {l.from} – {l.to}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{l.reason}</p>
              </div>
              {l.status === "Pending" ? (
                <div className="flex items-center gap-2">
                  <button onClick={() => act(l.id, "Approved")} className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 flex items-center justify-center hover:brightness-95"><Check size={14} /></button>
                  <button onClick={() => act(l.id, "Rejected")} className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-500/10 text-rose-600 flex items-center justify-center hover:brightness-95"><X size={14} /></button>
                </div>
              ) : (
                <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${l.status === "Approved" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"}`}>{l.status}</span>
              )}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

function GatePassTab() {
  const [items, setItems] = useState<GatePassApproval[]>(GATE_PASS_REQUESTS);
  const [msg, setMsg] = useState("");
  const act = (id: string, status: GatePassApproval["status"]) => {
    setItems((prev) => prev.map((g) => (g.id === id ? { ...g, status } : g)));
    setMsg(`Gate pass ${status.toLowerCase()}`);
  };
  return (
    <div>
      {msg && <div className="mb-3"><InlineBanner tone="success" message={msg} /></div>}
      {items.length === 0 ? (
        <EmptyState icon={<DoorOpen size={20} />} title="No gate pass requests" description="Student gate pass requests will appear here." />
      ) : (
        <section className="card divide-y divide-slate-100 dark:divide-navy-700">
          {items.map((g) => (
            <div key={g.id} className="p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{g.student}</p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">{g.purpose} · {g.date}</p>
              </div>
              {g.status === "Pending" ? (
                <div className="flex items-center gap-2">
                  <button onClick={() => act(g.id, "Approved")} className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 flex items-center justify-center hover:brightness-95"><Check size={14} /></button>
                  <button onClick={() => act(g.id, "Denied")} className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-500/10 text-rose-600 flex items-center justify-center hover:brightness-95"><X size={14} /></button>
                </div>
              ) : (
                <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${g.status === "Approved" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"}`}>{g.status}</span>
              )}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

export default function LeaveGatePassPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Warden Portal · Leave & Gate Pass Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "leave", label: "Leave Approval", icon: <ClipboardList size={13} />, content: <LeaveTab /> },
            { id: "gatepass", label: "Gate Pass Approval", icon: <DoorOpen size={13} />, content: <GatePassTab /> },
          ]}
        />
      )}
    </main>
  );
}
