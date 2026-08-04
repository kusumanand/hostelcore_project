"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { Boxes, AlertTriangle, ShoppingCart, PlusCircle, Truck, Plus, X, Clock } from "lucide-react";
import { INVENTORY, PURCHASE_REQUESTS, PURCHASE_ORDERS, SUPPLIERS } from "@/lib/data/mess-manager-data";

const inputClass =
  "w-full h-10 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 px-3 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition";
const labelClass = "text-[12.5px] font-medium text-slate-600 dark:text-slate-300 mb-1.5 block";

interface Supplier {
  id: string;
  name: string;
  category: string;
  contact: string;
}

interface PurchaseRequest {
  id: string;
  item: string;
  qty: string;
  status: string;
  raisedOn: string;
}

function StockTab() {
  return (
    <section className="card overflow-x-auto">
      <table className="w-full text-[12px] min-w-[560px]">
        <thead>
          <tr className="text-left text-slate-400 border-b border-slate-100 dark:border-navy-700">
            <th className="p-3 font-medium">Item</th><th className="p-3 font-medium">Category</th><th className="p-3 font-medium">Stock</th><th className="p-3 font-medium">Expiry</th><th className="p-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-navy-700">
          {INVENTORY.map((i) => (
            <tr key={i.id}>
              <td className="p-3 font-semibold text-slate-700 dark:text-slate-100">{i.name}</td>
              <td className="p-3 text-slate-500 dark:text-slate-400">{i.category}</td>
              <td className="p-3 text-slate-500 dark:text-slate-400">{i.stock} {i.unit}</td>
              <td className="p-3 text-slate-500 dark:text-slate-400">{i.expiry ?? "—"}</td>
              <td className="p-3">
                <span className={`text-[11px] font-semibold px-2 py-1 rounded-full ${i.stock < i.threshold ? "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300" : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"}`}>
                  {i.stock < i.threshold ? "Low Stock" : "In Stock"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function LowStockTab() {
  const low = INVENTORY.filter((i) => i.stock < i.threshold);
  return low.length === 0 ? (
    <EmptyState icon={<AlertTriangle size={20} />} title="No low stock items" description="All ingredients are above their reorder threshold." />
  ) : (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {low.map((i) => (
        <div key={i.id} className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertTriangle size={16} className="text-rose-500" />
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{i.name}</p>
          </div>
          <span className="text-[12px] text-rose-600 dark:text-rose-300">{i.stock} {i.unit} left (threshold {i.threshold})</span>
        </div>
      ))}
    </section>
  );
}

function ProcurementTab() {
  const [success, setSuccess] = useState(false);
  const [showSupplierForm, setShowSupplierForm] = useState(false);
  const [suppliers, setSuppliers] = useState<Supplier[]>(SUPPLIERS);
  const [supplierName, setSupplierName] = useState("");
  const [supplierCategory, setSupplierCategory] = useState("");
  const [supplierContact, setSupplierContact] = useState("");
  const [supplierSuccess, setSupplierSuccess] = useState(false);

  const [purchaseRequests, setPurchaseRequests] = useState<PurchaseRequest[]>(PURCHASE_REQUESTS);
  const [item, setItem] = useState("");
  const [qty, setQty] = useState("");
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);

  const handleAddSupplier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supplierName.trim() || !supplierCategory.trim() || !supplierContact.trim()) return;
    setSuppliers((prev) => [...prev, { id: `SUP-${prev.length + 1}`, name: supplierName.trim(), category: supplierCategory.trim(), contact: supplierContact.trim() }]);
    setSupplierName("");
    setSupplierCategory("");
    setSupplierContact("");
    setSupplierSuccess(true);
    setTimeout(() => setSupplierSuccess(false), 2000);
    setShowSupplierForm(false);
  };

  const handleAddPurchaseRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!item.trim() || !qty.trim()) return;
    setPurchaseRequests((prev) => [...prev, {
      id: `PR-${prev.length + 1}`,
      item: item.trim(),
      qty: qty.trim(),
      status: "Pending",
      raisedOn: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    }]);
    setItem("");
    setQty("");
    setPurchaseSuccess(true);
    setTimeout(() => setPurchaseSuccess(false), 2000);
  };

  return (
    <div className="space-y-4">
      <section className="card p-5 max-w-lg">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Create Purchase Request</h3>
        <form onSubmit={handleAddPurchaseRequest} className="grid grid-cols-2 gap-3 mb-3">
          <input placeholder="Item" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" value={item} onChange={(e) => setItem(e.target.value)} required />
          <input placeholder="Quantity" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" value={qty} onChange={(e) => setQty(e.target.value)} required />
          <div className="col-span-2">
            {purchaseSuccess && <div className="mb-3"><InlineBanner tone="success" message="Purchase request created" /></div>}
            <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
              <PlusCircle size={14} /> Create Request
            </button>
          </div>
        </form>
      </section>

      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><Clock size={14} /> Pending Purchase Requests Timeline</h3></div>
        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {purchaseRequests.map((r) => (
            <div key={r.id} className="p-4 flex items-center justify-between">
              <div>
                <p className="text-[13px] text-slate-700 dark:text-slate-100">{r.item} · {r.qty}</p>
                <p className="text-[11px] text-slate-400">Raised on {r.raisedOn}</p>
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">{r.status}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Purchase Orders / Goods Received</h3></div>
        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {PURCHASE_ORDERS.map((o) => (
            <div key={o.id} className="p-4 flex items-center justify-between">
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{o.vendor}</p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">{o.items} · {o.date}</p>
              </div>
              <div className="text-right">
                <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">₹{o.amount.toLocaleString("en-IN")}</p>
                <span className="text-[11px] text-emerald-600 dark:text-emerald-400">{o.status}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
          <h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><Truck size={14} /> Suppliers</h3>
          <button
            onClick={() => setShowSupplierForm(!showSupplierForm)}
            className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition"
          >
            {showSupplierForm ? <X size={14} /> : <Plus size={14} />} {showSupplierForm ? "Close" : "Add Supplier"}
          </button>
        </div>

        {showSupplierForm && (
          <form onSubmit={handleAddSupplier} className="p-5 border-b border-slate-100 dark:border-navy-700">
            <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4">Add New Supplier</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>Supplier Name</label>
                <input className={inputClass} value={supplierName} onChange={(e) => setSupplierName(e.target.value)} placeholder="e.g. Fresh Farms Supplier" required />
              </div>
              <div>
                <label className={labelClass}>Category</label>
                <input className={inputClass} value={supplierCategory} onChange={(e) => setSupplierCategory(e.target.value)} placeholder="e.g. Vegetables & Fruits" required />
              </div>
              <div>
                <label className={labelClass}>Contact</label>
                <input className={inputClass} value={supplierContact} onChange={(e) => setSupplierContact(e.target.value)} placeholder="e.g. +91 98111 22334" required />
              </div>
            </div>
            {supplierSuccess && <div className="mt-3"><InlineBanner tone="success" message="Supplier added successfully" /></div>}
            <div className="flex items-center justify-end gap-3 mt-4">
              <button type="button" onClick={() => setShowSupplierForm(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">Cancel</button>
              <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition">Add Supplier</button>
            </div>
          </form>
        )}

        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {suppliers.map((s) => (
            <div key={s.id} className="p-4 flex items-center justify-between">
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{s.name}</p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">{s.category}</p>
              </div>
              <span className="text-[12px] text-slate-500 dark:text-slate-400">{s.contact}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function InventoryStockPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Mess Manager Portal · Inventory & Stock Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "stock", label: "Current Stock", icon: <Boxes size={13} />, content: <StockTab /> },
            { id: "lowstock", label: "Low Stock Alerts", icon: <AlertTriangle size={13} />, content: <LowStockTab /> },
            { id: "procurement", label: "Procurement", icon: <ShoppingCart size={13} />, content: <ProcurementTab /> },
          ]}
        />
      )}
    </main>
  );
}