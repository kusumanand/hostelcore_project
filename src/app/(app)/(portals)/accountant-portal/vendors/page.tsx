"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import InlineBanner from "@/components/ui/InlineBanner";
import { Truck, Wallet } from "lucide-react";
import { VENDOR_LEDGER, VENDOR_PAYMENTS_DUE } from "@/lib/data/accountant-data";

export default function VendorPaymentPage() {
  const [loading, setLoading] = useState(true);
  const [paid, setPaid] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Accountant Portal · Vendor & Payment Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          {paid && <InlineBanner tone="success" message={`Payment made to ${paid}`} />}
          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><Wallet size={14} /> Outstanding Payments</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {VENDOR_PAYMENTS_DUE.map((v) => (
                <div key={v.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{v.vendor}</p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400">Due {v.dueDate}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">₹{v.amount.toLocaleString("en-IN")}</span>
                    <button onClick={() => setPaid(v.vendor)} className="text-[11px] font-semibold px-3 py-1.5 rounded-lg gold-gradient text-navy-950">Pay Now</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><Truck size={14} /> Vendor Ledger</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {VENDOR_LEDGER.map((v, i) => (
                <div key={i} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{v.vendor}</p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400">Last payment {v.lastPayment}</p>
                  </div>
                  <span className={`text-[13px] font-semibold ${v.outstanding > 0 ? "text-rose-500" : "text-emerald-600 dark:text-emerald-400"}`}>
                    {v.outstanding > 0 ? `₹${v.outstanding.toLocaleString("en-IN")} due` : "Settled"}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
