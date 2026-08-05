"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import InlineBanner from "@/components/ui/InlineBanner";
import { Warehouse, ArrowLeftRight, ClipboardCheck, PlusCircle, X, PackagePlus } from "lucide-react";
import { WAREHOUSE_OVERVIEW, STORAGE_LOCATIONS, WAREHOUSE_TRANSFERS } from "@/lib/data/store-manager-data";

const inputClass =
  "w-full h-10 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 px-3 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition";
const labelClass = "text-[12.5px] font-medium text-slate-600 dark:text-slate-300 mb-1.5 block";

interface TransferEntry {
  id: string;
  item: string;
  qty: number;
  from: string;
  to: string;
  date: string;
}

export default function WarehouseManagementPage() {
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [transfers, setTransfers] = useState<TransferEntry[]>(WAREHOUSE_TRANSFERS);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    item: "", qty: "", from: "Rack A", to: "Rack B", date: "",
  });

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.item.trim() || !form.qty) return;
    setTransfers(prev => [...prev, {
      id: `TRF-${prev.length + 1}`,
      item: form.item,
      qty: parseInt(form.qty) || 0,
      from: form.from,
      to: form.to,
      date: form.date ? new Date(form.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    }]);
    setForm({ item: "", qty: "", from: "Rack A", to: "Rack B", date: "" });
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
    setShowForm(false);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Store Manager Portal · Warehouse Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <section className="card p-5">
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><Warehouse size={15} /> Warehouse Capacity</h3>
            <div className="h-3 rounded-full bg-slate-100 dark:bg-navy-700 overflow-hidden mb-2 max-w-md">
              <div className="h-full gold-gradient" style={{ width: `${WAREHOUSE_OVERVIEW.capacityUsedPct}%` }} />
            </div>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">{WAREHOUSE_OVERVIEW.capacityUsedPct}% used · {WAREHOUSE_OVERVIEW.totalRacks} racks · {WAREHOUSE_OVERVIEW.totalBins} bins</p>
          </section>

          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Storage Locations — Racks & Bins</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {STORAGE_LOCATIONS.map((s, i) => (
                <div key={i} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">Rack {s.rack} · Bins {s.bin}</p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400">{s.category}</p>
                  </div>
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${s.occupancy === "High" ? "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300" : s.occupancy === "Medium" ? "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300" : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"}`}>{s.occupancy}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
              <h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><ArrowLeftRight size={14} /> Goods Movement / Transfers</h3>
              <button onClick={() => setShowForm(!showForm)} className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition">
                {showForm ? <X size={14} /> : <PlusCircle size={14} />} {showForm ? "Close" : "New Transfer"}
              </button>
            </div>

            {showForm && (
              <form onSubmit={handleSubmit} className="p-5 border-b border-slate-100 dark:border-navy-700">
                <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2"><PackagePlus size={15} className="text-gold" /> Create Warehouse Transfer</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  <div>
                    <label className={labelClass}>Item *</label>
                    <input className={inputClass} value={form.item} onChange={(e) => setForm({...form, item: e.target.value})} placeholder="e.g. Bedsheets" required />
                  </div>
                  <div>
                    <label className={labelClass}>Quantity *</label>
                    <input type="number" className={inputClass} value={form.qty} onChange={(e) => setForm({...form, qty: e.target.value})} placeholder="e.g. 50" required />
                  </div>
                  <div>
                    <label className={labelClass}>From</label>
                    <select className={inputClass} value={form.from} onChange={(e) => setForm({...form, from: e.target.value})}>
                      <option>Rack A</option>
                      <option>Rack B</option>
                      <option>Rack C</option>
                      <option>Rack D</option>
                      <option>Rack E</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>To</label>
                    <select className={inputClass} value={form.to} onChange={(e) => setForm({...form, to: e.target.value})}>
                      <option>Rack A</option>
                      <option>Rack B</option>
                      <option>Rack C</option>
                      <option>Rack D</option>
                      <option>Rack E</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Date</label>
                    <input type="date" className={inputClass} value={form.date} onChange={(e) => setForm({...form, date: e.target.value})} />
                  </div>
                </div>
                {success && <div className="mt-3"><InlineBanner tone="success" message="Transfer recorded successfully" /></div>}
                <div className="flex items-center justify-end gap-3 mt-4">
                  <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">Cancel</button>
                  <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition flex items-center gap-2">
                    <ArrowLeftRight size={14} /> Record Transfer
                  </button>
                </div>
              </form>
            )}

            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {transfers.map((t, i) => (
                <div key={i} className="p-4 flex items-center justify-between">
                  <p className="text-[13px] text-slate-700 dark:text-slate-100">{t.item} · {t.qty} units</p>
                  <span className="text-[12px] text-slate-500 dark:text-slate-400">{t.from} → {t.to} · {t.date}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="card p-5 flex items-center gap-3">
            <ClipboardCheck size={18} className="text-slate-400" />
            <div>
              <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">Warehouse Audit</p>
              <p className="text-[12px] text-slate-500 dark:text-slate-400">Last audit completed 15 Jul 2026 — no discrepancies found</p>
            </div>
          </section>
        </>
      )}
    </main>
  );
}