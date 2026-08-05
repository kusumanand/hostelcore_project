"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { Pill, PlusCircle, AlertTriangle, History } from "lucide-react";
import { MEDICINES, PURCHASE_HISTORY } from "@/lib/data/medical-officer-data";

function StockTab() {
  return (
    <section className="card overflow-x-auto">
      <table className="w-full text-[12px] min-w-[560px]">
        <thead>
          <tr className="text-left text-slate-400 border-b border-slate-100 dark:border-navy-700">
            <th className="p-3 font-medium">Medicine</th>
            <th className="p-3 font-medium">Category</th>
            <th className="p-3 font-medium">Stock</th>
            <th className="p-3 font-medium">Expiry</th>
            <th className="p-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-navy-700">
          {MEDICINES.map((m) => (
            <tr key={m.id}>
              <td className="p-3 font-semibold text-slate-700 dark:text-slate-100">{m.name}</td>
              <td className="p-3 text-slate-500 dark:text-slate-400">{m.category}</td>
              <td className="p-3 text-slate-500 dark:text-slate-400">{m.stock} units</td>
              <td className="p-3 text-slate-500 dark:text-slate-400">{m.expiry}</td>
              <td className="p-3">
                <span className={`text-[11px] font-semibold px-2 py-1 rounded-full ${m.stock < m.threshold ? "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300" : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"}`}>
                  {m.stock < m.threshold ? "Low Stock" : "In Stock"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function AddMedicineTab() {
  const [success, setSuccess] = useState(false);
  return (
    <section className="card p-5 max-w-lg">
      <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Add Medicine</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
        <input placeholder="Medicine name" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        <input placeholder="Category" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        <input type="number" placeholder="Quantity" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        <input type="month" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
      </div>
      {success && <div className="mb-3"><InlineBanner tone="success" message="Medicine added to inventory" /></div>}
      <button onClick={() => setSuccess(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
        <PlusCircle size={14} /> Add to Inventory
      </button>
    </section>
  );
}

function ExpiryTrackingTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {MEDICINES.map((m) => (
        <div key={m.id} className="p-4 flex items-center justify-between">
          <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{m.name}</p>
          <span className="text-[12px] text-slate-500 dark:text-slate-400">Expires {m.expiry}</span>
        </div>
      ))}
    </section>
  );
}

function LowStockTab() {
  const low = MEDICINES.filter((m) => m.stock < m.threshold);
  return low.length === 0 ? (
    <EmptyState icon={<AlertTriangle size={20} />} title="No low stock alerts" description="All medicines are above their reorder threshold." />
  ) : (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {low.map((m) => (
        <div key={m.id} className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertTriangle size={16} className="text-rose-500" />
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{m.name}</p>
          </div>
          <span className="text-[12px] text-rose-600 dark:text-rose-300">{m.stock} left (threshold {m.threshold})</span>
        </div>
      ))}
    </section>
  );
}

function PurchaseHistoryTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {PURCHASE_HISTORY.map((p) => (
        <div key={p.id} className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{p.medicine} · {p.qty} units</p>
            <p className="text-[11px] text-slate-400">{p.vendor}</p>
          </div>
          <span className="text-[12px] text-slate-500 dark:text-slate-400">{p.date}</span>
        </div>
      ))}
    </section>
  );
}

export default function MedicineInventoryPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Medical Officer Portal · Medicine Inventory" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "stock", label: "Medicine Stock", icon: <Pill size={13} />, content: <StockTab /> },
            { id: "add", label: "Add Medicine", icon: <PlusCircle size={13} />, content: <AddMedicineTab /> },
            { id: "expiry", label: "Expiry Tracking", icon: <AlertTriangle size={13} />, content: <ExpiryTrackingTab /> },
            { id: "lowstock", label: "Low Stock Alerts", icon: <AlertTriangle size={13} />, content: <LowStockTab /> },
            { id: "purchases", label: "Purchase History", icon: <History size={13} />, content: <PurchaseHistoryTab /> },
          ]}
        />
      )}
    </main>
  );
}
