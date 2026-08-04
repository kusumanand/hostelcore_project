"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import InlineBanner from "@/components/ui/InlineBanner";
import { PackageSearch, Plus } from "lucide-react";
import { LOST_FOUND, type LostFoundItem } from "@/lib/data/security-guard-data";

const STATUS_CLASS: Record<LostFoundItem["status"], string> = {
  Open: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Claimed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
};

export default function LostFoundPage() {
  const [loading, setLoading] = useState(true);
  const [item, setItem] = useState("");
  const [type, setType] = useState<"Lost" | "Found">("Found");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const submit = () => {
    if (!item.trim()) return;
    setSuccess(true);
    setItem("");
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Security Guard Portal · Lost & Found" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <section className="card p-5 max-w-lg">
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Register Lost / Found Item</h3>
            <div className="flex gap-2 mb-3">
              {(["Lost", "Found"] as const).map((t) => (
                <button key={t} onClick={() => setType(t)} className={`text-[12px] font-medium px-3.5 py-1.5 rounded-full transition ${type === t ? "bg-gold text-navy-950" : "bg-slate-100 dark:bg-navy-700 text-slate-500 dark:text-slate-400"}`}>{t} Item</button>
              ))}
            </div>
            <input value={item} onChange={(e) => setItem(e.target.value)} placeholder="Item description" className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3" />
            {success && <div className="mb-3"><InlineBanner tone="success" message={`${type} item registered`} /></div>}
            <button onClick={submit} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
              <Plus size={14} /> Register
            </button>
          </section>

          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Lost & Found History / Claim Requests</h3></div>
            {LOST_FOUND.length === 0 ? (
              <div className="p-6"><EmptyState icon={<PackageSearch size={20} />} title="No items registered" description="Lost and found items will be listed here." /></div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {LOST_FOUND.map((l) => (
                  <div key={l.id} className="p-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{l.item} <span className="text-slate-400 font-normal">· {l.type}</span></p>
                      <p className="text-[12px] text-slate-500 dark:text-slate-400">{l.reportedBy} · {l.date}</p>
                    </div>
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${STATUS_CLASS[l.status]}`}>{l.status}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}
