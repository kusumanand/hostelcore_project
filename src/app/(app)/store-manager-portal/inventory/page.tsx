"use client";

import { useEffect, useMemo, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { Search, Boxes, PlusCircle, ArrowLeftRight, AlertTriangle, PackageX } from "lucide-react";
import { PRODUCTS, CATEGORIES, UNITS, STOCK_MOVEMENTS, DAMAGED_ITEMS, type Product } from "@/lib/data/store-manager-data";

const STATUS_CLASS: Record<Product["status"], string> = {
  "In Stock": "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "Low Stock": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  "Out of Stock": "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Overstock: "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300",
};

function CatalogueTab() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => PRODUCTS.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())), [query]);
  return (
    <section className="card overflow-x-auto">
      <div className="p-4 border-b border-slate-100 dark:border-navy-700">
        <div className="relative max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search product…" className="w-full pl-8 pr-3 py-2 text-[12.5px] rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
      </div>
      <table className="w-full text-[12px] min-w-[600px]">
        <thead>
          <tr className="text-left text-slate-400 border-b border-slate-100 dark:border-navy-700">
            <th className="p-3 font-medium">Product</th><th className="p-3 font-medium">Category</th><th className="p-3 font-medium">Stock</th><th className="p-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-navy-700">
          {filtered.map((p) => (
            <tr key={p.id}>
              <td className="p-3 font-semibold text-slate-700 dark:text-slate-100">{p.name}</td>
              <td className="p-3 text-slate-500 dark:text-slate-400">{p.category}</td>
              <td className="p-3 text-slate-500 dark:text-slate-400">{p.stock} {p.unit}</td>
              <td className="p-3"><span className={`text-[11px] font-semibold px-2 py-1 rounded-full ${STATUS_CLASS[p.status]}`}>{p.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function AddProductTab() {
  const [success, setSuccess] = useState(false);
  return (
    <section className="card p-5 max-w-2xl">
      <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Add New Product</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
        <input placeholder="Product name" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        <select className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30">{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
        <select className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30">{UNITS.map((u) => <option key={u}>{u}</option>)}</select>
        <input type="number" placeholder="Opening stock" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
      </div>
      {success && <div className="mb-3"><InlineBanner tone="success" message="Product added to catalogue" /></div>}
      <button onClick={() => setSuccess(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
        <PlusCircle size={14} /> Add Product
      </button>
    </section>
  );
}

function StockControlTab() {
  const [success, setSuccess] = useState("");
  return (
    <div className="space-y-4">
      <section className="card p-5">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Stock In / Out / Adjustment / Transfer</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
          <input placeholder="Product" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
          <input type="number" placeholder="Quantity" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
          <select className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30">
            <option>Stock In</option><option>Stock Out</option><option>Adjustment</option><option>Transfer</option>
          </select>
        </div>
        {success && <div className="mb-3"><InlineBanner tone="success" message={success} /></div>}
        <button onClick={() => setSuccess("Stock movement recorded")} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
          <ArrowLeftRight size={14} /> Record Movement
        </button>
      </section>
      <section className="card divide-y divide-slate-100 dark:divide-navy-700">
        {STOCK_MOVEMENTS.map((m) => (
          <div key={m.id} className="p-4 flex items-center justify-between">
            <p className="text-[13px] text-slate-700 dark:text-slate-100">{m.product}</p>
            <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${m.type === "Stock In" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"}`}>{m.type} · {m.qty}</span>
          </div>
        ))}
      </section>
    </div>
  );
}

function AlertsTab() {
  const low = PRODUCTS.filter((p) => p.status === "Low Stock" || p.status === "Out of Stock" || p.status === "Overstock");
  return low.length === 0 ? (
    <EmptyState icon={<AlertTriangle size={20} />} title="No stock alerts" description="Low stock, overstock, and expiry alerts will appear here." />
  ) : (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {low.map((p) => (
        <div key={p.id} className="p-4 flex items-center justify-between">
          <p className="text-[13px] text-slate-700 dark:text-slate-100">{p.name}{p.expiry ? ` · Expires ${p.expiry}` : ""}</p>
          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${STATUS_CLASS[p.status]}`}>{p.status}</span>
        </div>
      ))}
    </section>
  );
}

function DamagedTab() {
  return DAMAGED_ITEMS.length === 0 ? (
    <EmptyState icon={<PackageX size={20} />} title="No damaged items" description="Reported damaged items will appear here." />
  ) : (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {DAMAGED_ITEMS.map((d) => (
        <div key={d.id} className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{d.product} · {d.qty} units</p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">{d.reason}</p>
          </div>
          <span className="text-[11px] text-slate-400">{d.reportedOn}</span>
        </div>
      ))}
    </section>
  );
}

export default function StoreInventoryPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Store Manager Portal · Inventory Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "catalogue", label: "Product Catalogue", icon: <Boxes size={13} />, content: <CatalogueTab /> },
            { id: "add", label: "Add Product", icon: <PlusCircle size={13} />, content: <AddProductTab /> },
            { id: "stock", label: "Stock Control", icon: <ArrowLeftRight size={13} />, content: <StockControlTab /> },
            { id: "alerts", label: "Alerts (Low / Over / Expiry)", icon: <AlertTriangle size={13} />, content: <AlertsTab /> },
            { id: "damaged", label: "Damaged Items", icon: <PackageX size={13} />, content: <DamagedTab /> },
          ]}
        />
      )}
    </main>
  );
}
