"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { FileText, Receipt, PlusCircle, Download } from "lucide-react";
import { INVOICES, RECEIPTS } from "@/lib/data/accountant-data";

function InvoicesTab() {
  const [success, setSuccess] = useState(false);
  return (
    <div className="space-y-4">
      <section className="card p-5 max-w-lg">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Generate Invoice</h3>
        <div className="grid grid-cols-2 gap-3 mb-3">
          <input placeholder="Party name" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
          <input placeholder="Amount (₹)" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
        {success && <div className="mb-3"><InlineBanner tone="success" message="Invoice generated" /></div>}
        <button onClick={() => setSuccess(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
          <PlusCircle size={14} /> Generate Invoice
        </button>
      </section>
      <section className="card divide-y divide-slate-100 dark:divide-navy-700">
        {INVOICES.map((inv) => (
          <div key={inv.id} className="p-4 flex items-center justify-between">
            <div>
              <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{inv.party}</p>
              <p className="text-[12px] text-slate-500 dark:text-slate-400">{inv.type} · {inv.date}</p>
            </div>
            <div className="text-right">
              <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">₹{inv.amount.toLocaleString("en-IN")}</p>
              <span className="text-[11px] text-amber-600 dark:text-amber-400">{inv.status}</span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

function ReceiptsTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {RECEIPTS.map((r) => (
        <div key={r.id} className="p-4 flex items-center gap-3">
          <Receipt size={16} className="text-slate-400" />
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{r.party}</p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">₹{r.amount.toLocaleString("en-IN")} · {r.date}</p>
          </div>
          <button className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-gold hover:bg-gold/10 transition"><Download size={14} /></button>
        </div>
      ))}
    </section>
  );
}

export default function InvoicesPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Accountant Portal · Invoice & Receipt Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "invoices", label: "Invoices", icon: <FileText size={13} />, content: <InvoicesTab /> },
            { id: "receipts", label: "Payment Receipts", icon: <Receipt size={13} />, content: <ReceiptsTab /> },
          ]}
        />
      )}
    </main>
  );
}
