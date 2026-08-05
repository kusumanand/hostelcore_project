"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import InlineBanner from "@/components/ui/InlineBanner";
import { ClipboardList, Check, X, Send } from "lucide-react";
import { SUPPLY_REQUESTS, type SupplyRequest } from "@/lib/data/store-manager-data";

const PRIORITY_CLASS: Record<SupplyRequest["priority"], string> = {
  Low: "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400",
  Medium: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  High: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};
const STATUS_CLASS: Record<SupplyRequest["status"], string> = {
  New: "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300",
  Approved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Issued: "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400",
  Rejected: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

export default function SupplyRequestsPage() {
  const [loading, setLoading] = useState(true);
  const [requests, setRequests] = useState(SUPPLY_REQUESTS);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const decide = (id: string, status: SupplyRequest["status"]) => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    setMsg(`Request marked ${status}`);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Store Manager Portal · Hostel Supply Requests" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <section className="card">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700">
            <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Requests from Warden, Reception, Kitchen, Housekeeping, Laundry, Security, Medical Room, Library & Maintenance</h3>
          </div>
          {msg && <div className="p-4"><InlineBanner tone="success" message={msg} /></div>}
          {requests.length === 0 ? (
            <div className="p-6"><EmptyState icon={<ClipboardList size={20} />} title="No supply requests" description="Requests from hostel departments will appear here." /></div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {requests.map((r) => (
                <div key={r.id} className="p-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{r.item} · {r.qty}</p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400">{r.department} · {r.date}</p>
                  </div>
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full self-start ${PRIORITY_CLASS[r.priority]}`}>{r.priority} Priority</span>
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full self-start ${STATUS_CLASS[r.status]}`}>{r.status}</span>
                  {r.status === "New" && (
                    <div className="flex items-center gap-2 self-start sm:self-center">
                      <button onClick={() => decide(r.id, "Approved")} className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 flex items-center justify-center hover:brightness-95"><Check size={14} /></button>
                      <button onClick={() => decide(r.id, "Rejected")} className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-500/10 text-rose-600 flex items-center justify-center hover:brightness-95"><X size={14} /></button>
                    </div>
                  )}
                  {r.status === "Approved" && (
                    <button onClick={() => decide(r.id, "Issued")} className="text-[11px] font-semibold px-3 py-1.5 rounded-lg border border-slate-200 dark:border-navy-700 hover:border-gold/50 transition flex items-center gap-1 self-start sm:self-center">
                      <Send size={12} /> Issue Items
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </main>
  );
}
