"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { CreditCard, Smartphone, Landmark, CheckCircle2, X } from "lucide-react";
import { FEE_INVOICES } from "@/lib/data/parent-portal-data";

const PAYMENT_METHODS = [
  { id: "upi", label: "UPI", icon: <Smartphone size={18} /> },
  { id: "card", label: "Credit / Debit Card", icon: <CreditCard size={18} /> },
  { id: "netbanking", label: "Net Banking", icon: <Landmark size={18} /> },
];

export default function PaymentsPage() {
  const [loading, setLoading] = useState(true);
  const [selectedInvoice, setSelectedInvoice] = useState<string | null>(null);
  const [method, setMethod] = useState("upi");
  const [status, setStatus] = useState<"idle" | "processing" | "success">("idle");

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const payable = FEE_INVOICES.filter((f) => f.status !== "Paid");
  const invoice = payable.find((f) => f.id === selectedInvoice);

  const handlePay = () => {
    setStatus("processing");
    setTimeout(() => setStatus("success"), 1200);
  };

  const closeModal = () => {
    setSelectedInvoice(null);
    setStatus("idle");
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Parent Portal · Online Payments (UI only, no live transactions)" />

      {loading ? (
        <PageSkeleton />
      ) : (
        <section className="card">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700">
            <h2 className="font-semibold text-slate-800 dark:text-white">Pending Payments</h2>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">This is a UI demo — no payment gateway is connected</p>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-navy-700">
            {payable.map((inv) => (
              <div key={inv.id} className="p-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{inv.title}</p>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">Due {inv.dueDate} · {inv.id}</p>
                </div>
                <div className="flex items-center gap-3 self-start sm:self-center">
                  <span className="text-[14px] font-bold text-slate-800 dark:text-white">₹{inv.amount.toLocaleString("en-IN")}</span>
                  <button
                    onClick={() => setSelectedInvoice(inv.id)}
                    className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition"
                  >
                    Pay Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {invoice && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="card w-full max-w-sm p-5">
            {status === "success" ? (
              <div className="flex flex-col items-center text-center gap-3 py-4">
                <div className="w-14 h-14 rounded-full bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="font-semibold text-slate-800 dark:text-white">Payment Successful (Demo)</h3>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">
                  ₹{invoice.amount.toLocaleString("en-IN")} for {invoice.title} — no real transaction occurred.
                </p>
                <button onClick={closeModal} className="mt-2 gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2 rounded-lg">
                  Close
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-slate-800 dark:text-white">Pay {invoice.title}</h3>
                  <button onClick={closeModal} className="text-slate-400 hover:text-slate-600">
                    <X size={18} />
                  </button>
                </div>
                <p className="text-2xl font-bold text-slate-800 dark:text-white mb-4">₹{invoice.amount.toLocaleString("en-IN")}</p>
                <div className="space-y-2 mb-5">
                  {PAYMENT_METHODS.map((m) => (
                    <label
                      key={m.id}
                      className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition ${
                        method === m.id ? "border-gold bg-gold/5" : "border-slate-200 dark:border-navy-700"
                      }`}
                    >
                      <input type="radio" name="method" checked={method === m.id} onChange={() => setMethod(m.id)} className="accent-gold" />
                      <span className="text-slate-500">{m.icon}</span>
                      <span className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{m.label}</span>
                    </label>
                  ))}
                </div>
                <button
                  onClick={handlePay}
                  disabled={status === "processing"}
                  className="w-full gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition disabled:opacity-60"
                >
                  {status === "processing" ? "Processing…" : `Pay ₹${invoice.amount.toLocaleString("en-IN")}`}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
