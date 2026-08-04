"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { IndianRupee, CalendarClock, Wallet, ArrowRight } from "lucide-react";
import { FEE_INVOICES, FEE_SUMMARY, type FeeInvoice } from "@/lib/data/parent-portal-data";

const STATUS_CLASS: Record<FeeInvoice["status"], string> = {
  Paid: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Due: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Overdue: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

export default function FeeStatusPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Parent Portal · Fee Status" />

      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard icon={<IndianRupee size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Total Outstanding" value={`₹${FEE_SUMMARY.totalDue.toLocaleString("en-IN")}`} deltaTone="down" delta="Across all invoices" />
            <StatCard icon={<CalendarClock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Next Due Date" value={FEE_SUMMARY.nextDueDate} deltaTone="neutral" delta="Upcoming" />
            <StatCard icon={<Wallet size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Paid This Year" value={`₹${FEE_SUMMARY.paidThisYear.toLocaleString("en-IN")}`} deltaTone="up" delta="2026" />
          </div>

          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
              <h2 className="font-semibold text-slate-800 dark:text-white">Invoices</h2>
              <Link href="/parent-portal/payments" className="text-[12px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1">
                Pay outstanding dues <ArrowRight size={12} />
              </Link>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {FEE_INVOICES.map((inv) => (
                <div key={inv.id} className="p-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{inv.title}</p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {inv.status === "Paid" ? `Paid on ${inv.paidOn} · ${inv.method}` : `Due on ${inv.dueDate}`}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1">{inv.id}</p>
                  </div>
                  <div className="flex items-center gap-3 self-start sm:self-center">
                    <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">
                      ₹{inv.amount.toLocaleString("en-IN")}
                    </span>
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${STATUS_CLASS[inv.status]}`}>
                      {inv.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
