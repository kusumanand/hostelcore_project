"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import InlineBanner from "@/components/ui/InlineBanner";
import { Boxes, PlusCircle, Send, X } from "lucide-react";
import { LIBRARY_ASSETS, type LibraryAsset } from "@/lib/data/librarian-data";

export default function LibraryInventoryPage() {
  const [loading, setLoading] = useState(true);
  const [assets, setAssets] = useState<LibraryAsset[]>(LIBRARY_ASSETS);
  const [showForm, setShowForm] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ name: "", category: "Furniture", quantity: "", status: "Operational" });

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const submit = () => {
    if (!form.name || !form.quantity) return;
    const newAsset: LibraryAsset = {
      id: `LA-${Date.now()}`,
      name: form.name,
      category: form.category,
      status: form.status,
      quantity: Number(form.quantity),
      purchaseDate: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    };
    setAssets((prev) => [newAsset, ...prev]);
    setForm({ name: "", category: "Furniture", quantity: "", status: "Operational" });
    setShowForm(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Librarian Portal · Inventory Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <section className="card">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
            <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Library Assets — Furniture, Computers & Printers</h3>
            <button onClick={() => setShowForm((v) => !v)} className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition">
              {showForm ? <X size={14} /> : <PlusCircle size={14} />} {showForm ? "Cancel" : "Add Asset"}
            </button>
          </div>

          {showForm && (
            <div className="p-4 border-b border-slate-100 dark:border-navy-700">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Asset name (e.g. Reading Tables)" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
                <select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30">
                  <option value="Furniture">Furniture</option>
                  <option value="Computers">Computers</option>
                  <option value="Printers">Printers</option>
                  <option value="Other">Other</option>
                </select>
                <input value={form.quantity} onChange={(e) => setForm((f) => ({ ...f, quantity: e.target.value }))} type="number" placeholder="Quantity" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
                <select value={form.status} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))} className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30">
                  <option value="Operational">Operational</option>
                  <option value="Needs Service">Needs Service</option>
                  <option value="Out of Order">Out of Order</option>
                </select>
              </div>
              {success && <div className="mt-3"><InlineBanner tone="success" message="Asset added successfully" /></div>}
              <button onClick={submit} className="mt-3 gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
                <Send size={14} /> Add Asset
              </button>
            </div>
          )}

          <div className="divide-y divide-slate-100 dark:divide-navy-700">
            {assets.map((a) => (
              <div key={a.id} className="p-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-navy-700 flex items-center justify-center text-slate-500 shrink-0"><Boxes size={16} /></div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{a.name} <span className="text-slate-400 font-normal">(x{a.quantity})</span></p>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400">{a.category}{a.purchaseDate ? ` · Added ${a.purchaseDate}` : ""}</p>
                </div>
                <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${a.status === "Operational" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"}`}>{a.status}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}