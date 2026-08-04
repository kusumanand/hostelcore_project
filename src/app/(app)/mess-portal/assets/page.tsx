"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import InlineBanner from "@/components/ui/InlineBanner";
import { Wrench, PlusCircle, Plus, X } from "lucide-react";
import { MESS_ASSETS } from "@/lib/data/mess-manager-data";

const inputClass =
  "w-full h-10 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 px-3 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition";
const labelClass = "text-[12.5px] font-medium text-slate-600 dark:text-slate-300 mb-1.5 block";

interface Asset {
  id: string;
  name: string;
  category: string;
  status: string;
  lastService: string;
}

export default function AssetManagementPage() {
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [assets, setAssets] = useState<Asset[]>(MESS_ASSETS);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Equipment");
  const [status, setStatus] = useState("Operational");
  const [lastService, setLastService] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setAssets((prev) => [...prev, {
      id: `AST-${prev.length + 1}`,
      name: name.trim(),
      category,
      status,
      lastService: lastService ? new Date(lastService).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "N/A",
    }]);
    setName("");
    setLastService("");
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
    setShowForm(false);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Mess Manager Portal · Asset Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <section className="card">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
            <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Kitchen Equipment, Furniture & Utensils</h3>
            <button
              onClick={() => setShowForm(!showForm)}
              className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition"
            >
              {showForm ? <X size={14} /> : <PlusCircle size={14} />} {showForm ? "Close" : "Add Asset"}
            </button>
          </div>

          {showForm && (
            <form onSubmit={handleSubmit} className="p-5 border-b border-slate-100 dark:border-navy-700">
              <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4">Add New Asset</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className={labelClass}>Asset Name</label>
                  <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Commercial Mixer" required />
                </div>
                <div>
                  <label className={labelClass}>Category</label>
                  <select className={inputClass} value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option>Equipment</option>
                    <option>Furniture</option>
                    <option>Utensils</option>
                    <option>Appliances</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Status</label>
                  <select className={inputClass} value={status} onChange={(e) => setStatus(e.target.value)}>
                    <option>Operational</option>
                    <option>Needs Service</option>
                    <option>Out of Order</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Last Service Date</label>
                  <input type="date" className={inputClass} value={lastService} onChange={(e) => setLastService(e.target.value)} />
                </div>
              </div>
              {success && <div className="mt-3"><InlineBanner tone="success" message="Asset added successfully" /></div>}
              <div className="flex items-center justify-end gap-3 mt-4">
                <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">Cancel</button>
                <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition flex items-center gap-2">
                  <Plus size={14} /> Add Asset
                </button>
              </div>
            </form>
          )}

          <div className="divide-y divide-slate-100 dark:divide-navy-700">
            {assets.map((a) => (
              <div key={a.id} className="p-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-navy-700 flex items-center justify-center text-slate-500 shrink-0"><Wrench size={16} /></div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{a.name}</p>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400">{a.category} · Last service {a.lastService}</p>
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