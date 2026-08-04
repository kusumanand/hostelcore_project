"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { ClipboardList, ShoppingCart, PackageCheck, Scale, PlusCircle, Check, X } from "lucide-react";
import { PURCHASE_REQUESTS, PURCHASE_ORDERS, GRN_RECORDS, VENDOR_QUOTATIONS } from "@/lib/data/store-manager-data";

function RequestsApprovalsTab() {
  const [requests, setRequests] = useState(PURCHASE_REQUESTS);
  const [msg, setMsg] = useState("");
  const act = (id: string, decision: string) => {
    setRequests((prev) => prev.filter((r) => r.id !== id));
    setMsg(`Request ${decision}`);
  };
  return (
    <div>
      {msg && <div className="mb-3"><InlineBanner tone="success" message={msg} /></div>}
      {requests.length === 0 ? (
        <EmptyState icon={<ClipboardList size={20} />} title="No pending requests" description="Purchase requests awaiting approval will appear here." />
      ) : (
        <section className="card divide-y divide-slate-100 dark:divide-navy-700">
          {requests.map((r) => (
            <div key={r.id} className="p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{r.item} · {r.qty}</p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">Requested by {r.requestedBy} · {r.date}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => act(r.id, "approved")} className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 flex items-center justify-center hover:brightness-95"><Check size={14} /></button>
                <button onClick={() => act(r.id, "rejected")} className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-500/10 text-rose-600 flex items-center justify-center hover:brightness-95"><X size={14} /></button>
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

function OrdersTab() {
  const [success, setSuccess] = useState(false);
  return (
    <div className="space-y-4">
      <section className="card p-5 max-w-lg">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Create Purchase Order</h3>
        <div className="grid grid-cols-2 gap-3 mb-3">
          <input placeholder="Vendor" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
          <input placeholder="Amount (₹)" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
        {success && <div className="mb-3"><InlineBanner tone="success" message="Purchase order created" /></div>}
        <button onClick={() => setSuccess(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
          <ShoppingCart size={14} /> Create PO
        </button>
      </section>
      <section className="card divide-y divide-slate-100 dark:divide-navy-700">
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
      </section>
    </div>
  );
}

function GrnTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {GRN_RECORDS.map((g) => (
        <div key={g.id} className="p-4 flex items-center gap-3">
          <PackageCheck size={16} className="text-emerald-500" />
          <div>
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{g.po} · {g.vendor}</p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">Received {g.receivedOn} · Verified by {g.verifiedBy}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

function QuotationsTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {VENDOR_QUOTATIONS.map((q) => (
        <div key={q.id} className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{q.vendor}</p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">{q.item}</p>
          </div>
          <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">₹{q.price.toLocaleString("en-IN")}</span>
        </div>
      ))}
    </section>
  );
}

export default function ProcurementPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Store Manager Portal · Procurement Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "requests", label: "Requests & Approvals", icon: <ClipboardList size={13} />, content: <RequestsApprovalsTab /> },
            { id: "orders", label: "Purchase Orders", icon: <ShoppingCart size={13} />, content: <OrdersTab /> },
            { id: "grn", label: "Goods Receipt (GRN)", icon: <PackageCheck size={13} />, content: <GrnTab /> },
            { id: "quotations", label: "Vendor Quotations & Comparison", icon: <Scale size={13} />, content: <QuotationsTab /> },
          ]}
        />
      )}
    </main>
  );
}
