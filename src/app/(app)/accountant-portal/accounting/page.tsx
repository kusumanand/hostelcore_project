"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import StatCard from "@/components/ui/StatCard";
import Tabs from "@/components/ui/Tabs";
import { BookOpen, Wallet, Landmark } from "lucide-react";
import { JOURNAL_ENTRIES, CASH_BANK_BOOK } from "@/lib/data/accountant-data";

function LedgerTab() {
  return (
    <section className="card overflow-x-auto">
      <table className="w-full text-[12px] min-w-[480px]">
        <thead>
          <tr className="text-left text-slate-400 border-b border-slate-100 dark:border-navy-700">
            <th className="p-3 font-medium">Date</th><th className="p-3 font-medium">Description</th><th className="p-3 font-medium">Debit</th><th className="p-3 font-medium">Credit</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-navy-700">
          {JOURNAL_ENTRIES.map((j) => (
            <tr key={j.id}>
              <td className="p-3 text-slate-500 dark:text-slate-400">{j.date}</td>
              <td className="p-3 font-medium text-slate-700 dark:text-slate-100">{j.description}</td>
              <td className="p-3 text-rose-500">{j.debit > 0 ? `₹${j.debit.toLocaleString("en-IN")}` : "—"}</td>
              <td className="p-3 text-emerald-600 dark:text-emerald-400">{j.credit > 0 ? `₹${j.credit.toLocaleString("en-IN")}` : "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function CashBankTab() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <StatCard icon={<Wallet size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Cash in Hand" value={`₹${CASH_BANK_BOOK.cashInHand.toLocaleString("en-IN")}`} deltaTone="neutral" delta="Current" />
      <StatCard icon={<Landmark size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Bank Balance" value={`₹${CASH_BANK_BOOK.bankBalance.toLocaleString("en-IN")}`} deltaTone="neutral" delta="Current" />
      <StatCard icon={<Wallet size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Petty Cash" value={`₹${CASH_BANK_BOOK.pettyCash.toLocaleString("en-IN")}`} deltaTone="neutral" delta="Current" />
    </div>
  );
}

export default function AccountingLedgerPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Accountant Portal · Accounting & Ledger" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "ledger", label: "General Ledger / Journal Entries", icon: <BookOpen size={13} />, content: <LedgerTab /> },
            { id: "cashbank", label: "Cash Book, Bank Book & Petty Cash", icon: <Landmark size={13} />, content: <CashBankTab /> },
          ]}
        />
      )}
    </main>
  );
}
