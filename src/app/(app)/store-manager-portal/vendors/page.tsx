"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { Truck, FileText, Star, PlusCircle, MessageCircle, Send, X, UserPlus, Building2, Phone, Mail, MapPin, CreditCard, FileCheck, BadgeCheck } from "lucide-react";
import { VENDORS, VENDOR_CONTRACTS } from "@/lib/data/store-manager-data";

const inputClass =
  "w-full h-10 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 px-3 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition";
const labelClass = "text-[12.5px] font-medium text-slate-600 dark:text-slate-300 mb-1.5 block";

interface Vendor {
  id: string;
  name: string;
  category: string;
  contact: string;
  rating: number;
  status: string;
  email: string;
  phone: string;
  address: string;
  gst: string;
  paymentTerms: string;
  bankAccount: string;
  ifsc: string;
}

function DirectoryTab() {
  const [showForm, setShowForm] = useState(false);
  const [vendors, setVendors] = useState<Vendor[]>(VENDORS.map((v) => ({ ...v, email: "", phone: "", address: "", gst: "", paymentTerms: "Net 30", bankAccount: "", ifsc: "" })));
  const [success, setSuccess] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [form, setForm] = useState({
    name: "",
    category: "Food & Grocery",
    contact: "",
    email: "",
    phone: "",
    address: "",
    gst: "",
    paymentTerms: "Net 30",
    bankAccount: "",
    ifsc: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const newVendor: Vendor = {
      id: `VND-${vendors.length + 1}`,
      name: form.name,
      category: form.category,
      contact: form.contact || "N/A",
      rating: 4,
      status: "Active",
      email: form.email,
      phone: form.phone,
      address: form.address,
      gst: form.gst,
      paymentTerms: form.paymentTerms,
      bankAccount: form.bankAccount,
      ifsc: form.ifsc,
    };
    setVendors((prev) => [...prev, newVendor]);
    setForm({ name: "", category: "Food & Grocery", contact: "", email: "", phone: "", address: "", gst: "", paymentTerms: "Net 30", bankAccount: "", ifsc: "" });
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
    setShowForm(false);
  };

  return (
    <section className="card">
      <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Vendor Directory</h3>
        <button onClick={() => setShowForm(!showForm)} className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition">
          {showForm ? <X size={14} /> : <PlusCircle size={14} />} {showForm ? "Close" : "Add Vendor"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="p-5 border-b border-slate-100 dark:border-navy-700">
          <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2"><UserPlus size={15} className="text-gold" /> Add New Vendor</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>Vendor Name *</label>
              <input className={inputClass} value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} placeholder="e.g. Sharma Food Supplies" required />
            </div>
            <div>
              <label className={labelClass}>Category</label>
              <select className={inputClass} value={form.category} onChange={(e) => setForm({...form, category: e.target.value})}>
                <option>Food & Grocery</option>
                <option>Electrical</option>
                <option>Furniture</option>
                <option>Cleaning Supplies</option>
                <option>Stationery</option>
                <option>Medical Supplies</option>
                <option>Sports Equipment</option>
                <option>Services</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Contact Person</label>
              <input className={inputClass} value={form.contact} onChange={(e) => setForm({...form, contact: e.target.value})} placeholder="e.g. Ramesh Sharma" />
            </div>
            <div>
              <label className={labelClass}>Email</label>
              <input type="email" className={inputClass} value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} placeholder="vendor@email.com" />
            </div>
            <div>
              <label className={labelClass}>Phone</label>
              <input className={inputClass} value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} placeholder="+91 98XXXXXX00" />
            </div>
            <div>
              <label className={labelClass}>GST Number</label>
              <input className={inputClass} value={form.gst} onChange={(e) => setForm({...form, gst: e.target.value})} placeholder="GSTIN" />
            </div>
            <div className="sm:col-span-2 lg:col-span-3">
              <label className={labelClass}>Address</label>
              <input className={inputClass} value={form.address} onChange={(e) => setForm({...form, address: e.target.value})} placeholder="Full address" />
            </div>
            <div>
              <label className={labelClass}>Payment Terms</label>
              <select className={inputClass} value={form.paymentTerms} onChange={(e) => setForm({...form, paymentTerms: e.target.value})}>
                <option>Net 15</option>
                <option>Net 30</option>
                <option>Net 45</option>
                <option>Net 60</option>
                <option>Advance Payment</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Bank Account</label>
              <input className={inputClass} value={form.bankAccount} onChange={(e) => setForm({...form, bankAccount: e.target.value})} placeholder="Account number" />
            </div>
            <div>
              <label className={labelClass}>IFSC Code</label>
              <input className={inputClass} value={form.ifsc} onChange={(e) => setForm({...form, ifsc: e.target.value})} placeholder="IFSC" />
            </div>
          </div>
          {success && <div className="mt-3"><InlineBanner tone="success" message="Vendor added successfully" /></div>}
          <div className="flex items-center justify-end gap-3 mt-4">
            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">Cancel</button>
            <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition flex items-center gap-2">
              <UserPlus size={14} /> Add Vendor
            </button>
          </div>
        </form>
      )}

      <div className="divide-y divide-slate-100 dark:divide-navy-700">
        {vendors.map((v) => (
          <button key={v.id} type="button" onClick={() => setSelectedVendor(v)} className="w-full text-left p-4 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-navy-800 transition">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-navy-700 flex items-center justify-center text-slate-500"><Truck size={16} /></div>
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{v.name}</p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">{v.category} · {v.contact}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[12px] font-semibold text-slate-700 dark:text-slate-100 flex items-center gap-1 justify-end"><Star size={12} className="fill-gold text-gold" /> {v.rating}</p>
              <span className="text-[11px] text-emerald-600 dark:text-emerald-400">{v.status}</span>
            </div>
          </button>
        ))}
      </div>

      {selectedVendor && (
        <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-navy-700 dark:bg-navy-900">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h4 className="text-[15px] font-semibold text-slate-800 dark:text-white">{selectedVendor.name}</h4>
              <p className="text-[12px] text-slate-500 dark:text-slate-400">{selectedVendor.category} · {selectedVendor.status}</p>
            </div>
            <button onClick={() => setSelectedVendor(null)} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[12px] font-semibold text-slate-700 hover:bg-slate-100 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200 dark:hover:bg-navy-700 transition">Close</button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 mt-4">
            <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-navy-800">
              <p className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">Contact</p>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">{selectedVendor.contact || "N/A"}</p>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">{selectedVendor.email || "-"}</p>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">{selectedVendor.phone || "-"}</p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-navy-800">
              <p className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">Payment & Bank</p>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">Terms: {selectedVendor.paymentTerms}</p>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">Account: {selectedVendor.bankAccount || "-"}</p>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">IFSC: {selectedVendor.ifsc || "-"}</p>
            </div>
            <div className="sm:col-span-2 rounded-2xl bg-white p-4 shadow-sm dark:bg-navy-800">
              <p className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">Address</p>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">{selectedVendor.address || "Not provided"}</p>
              <p className="mt-3 text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">GST Number</p>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">{selectedVendor.gst || "Not provided"}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function ContractsTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {VENDOR_CONTRACTS.map((c) => (
        <div key={c.id} className="p-4 flex items-center gap-3">
          <FileText size={16} className="text-slate-400" />
          <div>
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{c.vendor}</p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">{c.terms} · Valid till {c.validTill}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

function CommunicationTab() {
  const [sent, setSent] = useState(false);
  return (
    <section className="card p-5 max-w-lg">
      <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><MessageCircle size={15} /> Vendor Communication (placeholder)</h3>
      <textarea rows={3} placeholder="Message to vendor…" className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3" />
      {sent && <div className="mb-3"><InlineBanner tone="success" message="Message sent" /></div>}
      <button onClick={() => setSent(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
        <Send size={14} /> Send
      </button>
    </section>
  );
}

export default function VendorManagementPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Store Manager Portal · Vendor Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "directory", label: "Vendor Directory", icon: <Truck size={13} />, content: <DirectoryTab /> },
            { id: "contracts", label: "Contracts & Payments", icon: <FileText size={13} />, content: <ContractsTab /> },
            { id: "communication", label: "Vendor Communication", icon: <MessageCircle size={13} />, content: <CommunicationTab /> },
          ]}
        />
      )}
    </main>
  );
}