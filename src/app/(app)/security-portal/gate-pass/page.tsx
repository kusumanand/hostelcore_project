"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { QrCode, DoorOpen, History, CheckCircle2 } from "lucide-react";
import { GATE_PASSES, type GatePassRecord } from "@/lib/data/security-guard-data";

const STATUS_CLASS: Record<GatePassRecord["status"], string> = {
  Active: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Expired: "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400",
  Used: "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300",
};

function VerifyTab() {
  const [passId, setPassId] = useState("");
  const [result, setResult] = useState<GatePassRecord | null | "not-found">(null);

  const verify = () => {
    const found = GATE_PASSES.find((g) => g.id.toLowerCase() === passId.trim().toLowerCase());
    setResult(found ?? "not-found");
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="card p-5">
          <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Verify Gate Pass</h3>
          <div className="flex gap-2 mb-3">
            <input value={passId} onChange={(e) => setPassId(e.target.value)} placeholder="Enter Pass ID (e.g. GP-7701)" className="flex-1 text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
            <button onClick={verify} className="gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">Verify</button>
          </div>
          {result === "not-found" && <InlineBanner tone="error" message="No gate pass found with that ID" />}
          {result && result !== "not-found" && (
            <div className="mt-2">
              <InlineBanner tone={result.status === "Active" ? "success" : "info"} message={`${result.student} (${result.room}) — ${result.purpose} — Status: ${result.status}`} />
            </div>
          )}
        </section>

        <section className="card p-5 flex flex-col items-center justify-center text-center">
          <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">QR Code Scanner</h3>
          <div className="w-28 h-28 rounded-lg border-2 border-dashed border-slate-300 dark:border-navy-700 flex items-center justify-center text-slate-400 mb-2">
            <QrCode size={44} />
          </div>
          <p className="text-[11px] text-slate-400">Camera scanner placeholder — point at student's QR gate pass</p>
        </section>
      </div>

      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Active Passes</h3></div>
        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {GATE_PASSES.filter((g) => g.status === "Active").map((g) => (
            <div key={g.id} className="p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{g.student} · {g.room}</p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">{g.purpose} · Out {g.outTime}, expected in {g.expectedIn}</p>
              </div>
              <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${STATUS_CLASS[g.status]}`}>{g.status}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function ExpiredTab() {
  const expired = GATE_PASSES.filter((g) => g.status === "Expired");
  return expired.length === 0 ? (
    <EmptyState icon={<DoorOpen size={20} />} title="No expired passes" description="Expired gate passes will be listed here." />
  ) : (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {expired.map((g) => (
        <div key={g.id} className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{g.student} · {g.room}</p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">{g.purpose}</p>
          </div>
          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${STATUS_CLASS[g.status]}`}>{g.status}</span>
        </div>
      ))}
    </section>
  );
}

function HistoryTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {GATE_PASSES.map((g) => (
        <div key={g.id} className="p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <CheckCircle2 size={16} className="text-slate-400" />
            <div>
              <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{g.student} · {g.room}</p>
              <p className="text-[12px] text-slate-500 dark:text-slate-400">{g.purpose} · {g.outTime} – {g.expectedIn}</p>
            </div>
          </div>
          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${STATUS_CLASS[g.status]}`}>{g.status}</span>
        </div>
      ))}
    </section>
  );
}

export default function GatePassManagementPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Security Guard Portal · Gate Pass Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "verify", label: "Verify Gate Pass", icon: <QrCode size={13} />, content: <VerifyTab /> },
            { id: "expired", label: "Expired Passes", icon: <DoorOpen size={13} />, content: <ExpiredTab /> },
            { id: "history", label: "Pass History", icon: <History size={13} />, content: <HistoryTab /> },
          ]}
        />
      )}
    </main>
  );
}
