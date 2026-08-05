"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import { IndianRupee, CalendarClock, Wallet, CreditCard, Smartphone, Landmark, CheckCircle2, X, Download, GraduationCap } from "lucide-react";
import { FEE_INVOICES, FEE_SUMMARY, SCHOLARSHIP, type FeeInvoice } from "@/lib/data/student-portal-data";

const STATUS_CLASS: Record<FeeInvoice["status"], string> = {
  Paid: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Due: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Overdue: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

function FeesTab() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={<IndianRupee size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Total Outstanding" value={`₹${FEE_SUMMARY.totalDue.toLocaleString("en-IN")}`} deltaTone="down" delta="Across all invoices" />
        <StatCard icon={<CalendarClock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Next Due Date" value={FEE_SUMMARY.nextDueDate} deltaTone="neutral" delta="Upcoming" />
        <StatCard icon={<Wallet size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Paid This Year" value={`₹${FEE_SUMMARY.paidThisYear.toLocaleString("en-IN")}`} deltaTone="up" delta="2026" />
      </div>
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Fee History</h3></div>
        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {FEE_INVOICES.map((inv) => (
            <div key={inv.id} className="p-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{inv.title}</p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {inv.status === "Paid" ? `Paid on ${inv.paidOn} · ${inv.method}` : `Due on ${inv.dueDate}`}
                </p>
              </div>
              <div className="flex items-center gap-3 self-start sm:self-center">
                <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">₹{inv.amount.toLocaleString("en-IN")}</span>
                <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${STATUS_CLASS[inv.status]}`}>{inv.status}</span>
                {inv.status === "Paid" && (
                  <button className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-gold hover:bg-gold/10 transition" title="Download receipt">
                    <Download size={14} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const PAYMENT_METHODS = [
  { id: "upi", label: "UPI", icon: <Smartphone size={18} /> },
  { id: "card", label: "Credit / Debit Card", icon: <CreditCard size={18} /> },
  { id: "netbanking", label: "Net Banking", icon: <Landmark size={18} /> },
];

function PaymentsTab() {
  const [selected, setSelected] = useState<string | null>(null);
  const [method, setMethod] = useState("upi");
  const [status, setStatus] = useState<"idle" | "processing" | "success">("idle");
  const payable = FEE_INVOICES.filter((f) => f.status !== "Paid");
  const invoice = payable.find((f) => f.id === selected);

  const pay = () => {
    setStatus("processing");
    setTimeout(() => setStatus("success"), 1200);
  };
  const close = () => {
    setSelected(null);
    setStatus("idle");
  };

  return (
    <>
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700">
          <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Pay Hostel & Mess Fees</h3>
          <p className="text-[11px] text-slate-400">Razorpay integration placeholder — UI only, no live transactions</p>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {payable.map((inv) => (
            <div key={inv.id} className="p-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{inv.title}</p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">Due {inv.dueDate}</p>
              </div>
              <div className="flex items-center gap-3 self-start sm:self-center">
                <span className="text-[14px] font-bold text-slate-800 dark:text-white">₹{inv.amount.toLocaleString("en-IN")}</span>
                <button onClick={() => setSelected(inv.id)} className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition">
                  Pay Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {invoice && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="card w-full max-w-sm p-5">
            {status === "success" ? (
              <div className="flex flex-col items-center text-center gap-3 py-4">
                <div className="w-14 h-14 rounded-full bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="font-semibold text-slate-800 dark:text-white">Payment Successful (Demo)</h3>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">₹{invoice.amount.toLocaleString("en-IN")} for {invoice.title}</p>
                <button onClick={close} className="mt-2 gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2 rounded-lg">Close</button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-slate-800 dark:text-white">Pay {invoice.title}</h3>
                  <button onClick={close} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
                </div>
                <p className="text-2xl font-bold text-slate-800 dark:text-white mb-4">₹{invoice.amount.toLocaleString("en-IN")}</p>
                <div className="space-y-2 mb-5">
                  {PAYMENT_METHODS.map((m) => (
                    <label key={m.id} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition ${method === m.id ? "border-gold bg-gold/5" : "border-slate-200 dark:border-navy-700"}`}>
                      <input type="radio" name="method" checked={method === m.id} onChange={() => setMethod(m.id)} className="accent-gold" />
                      <span className="text-slate-500">{m.icon}</span>
                      <span className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{m.label}</span>
                    </label>
                  ))}
                </div>
                <button onClick={pay} disabled={status === "processing"} className="w-full gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition disabled:opacity-60">
                  {status === "processing" ? "Processing…" : `Pay ₹${invoice.amount.toLocaleString("en-IN")}`}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function ScholarshipTab() {
  return (
    <div className="space-y-4">
      <section className="card p-5 flex items-start gap-4">
        <div className="w-11 h-11 rounded-lg bg-violet-50 dark:bg-violet-500/10 flex items-center justify-center text-violet-600 shrink-0">
          <GraduationCap size={20} />
        </div>
        <div className="flex-1">
          <p className="text-[14px] font-semibold text-slate-800 dark:text-white">{SCHOLARSHIP.name}</p>
          <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">Applied on {SCHOLARSHIP.appliedOn} · Amount ₹{SCHOLARSHIP.amount.toLocaleString("en-IN")}</p>
        </div>
        <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300 shrink-0">
          {SCHOLARSHIP.status}
        </span>
      </section>
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Scholarship History</h3></div>
        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {SCHOLARSHIP.history.map((h, i) => (
            <div key={i} className="p-4 flex items-center justify-between">
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{h.name}</p>
                <p className="text-[11px] text-slate-400">{h.year} · ₹{h.amount.toLocaleString("en-IN")}</p>
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">{h.status}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function FinancePage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Student Portal · Finance" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "fees", label: "Fees", icon: <IndianRupee size={13} />, content: <FeesTab /> },
            { id: "payments", label: "Online Payments", icon: <CreditCard size={13} />, content: <PaymentsTab /> },
            { id: "scholarship", label: "Scholarship", icon: <GraduationCap size={13} />, content: <ScholarshipTab /> },
          ]}
        />
      )}
    </main>
  );
}
