"use client";

import { useState, useMemo } from "react";
import {
  ReceiptText,
  Search,
  RefreshCw,
  User,
  Book,
  CalendarDays,
  Clock,
  CheckCircle2,
  AlertTriangle,
  IndianRupee,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

interface FineEntry {
  id: string;
  borrowerName: string;
  borrowerId: string;
  bookTitle: string;
  bookId: string;
  fineAmount: number;
  daysOverdue: number;
  issuedDate: string;
  dueDate: string;
  returnedDate: string | null;
  status: "unpaid" | "paid" | "waived";
  paidDate: string | null;
}

const FINES: FineEntry[] = [
  { id: "FINE-001", borrowerName: "Priya Singh", borrowerId: "STU-002", bookTitle: "Clean Code", bookId: "BK-002", fineAmount: 50, daysOverdue: 12, issuedDate: "2026-03-10", dueDate: "2026-03-31", returnedDate: null, status: "unpaid", paidDate: null },
  { id: "FINE-002", borrowerName: "Vikram Joshi", borrowerId: "STU-005", bookTitle: "1984", bookId: "BK-009", fineAmount: 120, daysOverdue: 24, issuedDate: "2026-02-20", dueDate: "2026-03-12", returnedDate: null, status: "unpaid", paidDate: null },
  { id: "FINE-003", borrowerName: "Amit Kumar", borrowerId: "STU-003", bookTitle: "To Kill a Mockingbird", bookId: "BK-004", fineAmount: 20, daysOverdue: 2, issuedDate: "2026-03-05", dueDate: "2026-03-26", returnedDate: "2026-03-28", status: "paid", paidDate: "2026-03-28" },
  { id: "FINE-004", borrowerName: "Sneha Patel", borrowerId: "STU-004", bookTitle: "Engineering Mathematics", bookId: "BK-006", fineAmount: 35, daysOverdue: 7, issuedDate: "2026-03-01", dueDate: "2026-03-22", returnedDate: "2026-03-29", status: "paid", paidDate: "2026-03-29" },
  { id: "FINE-005", borrowerName: "Rahul Sharma", borrowerId: "STU-001", bookTitle: "Introduction to Algorithms", bookId: "BK-001", fineAmount: 15, daysOverdue: 3, issuedDate: "2026-02-15", dueDate: "2026-03-07", returnedDate: "2026-03-10", status: "waived", paidDate: null },
  { id: "FINE-006", borrowerName: "Neha Gupta", borrowerId: "STU-006", bookTitle: "A Brief History of Time", bookId: "BK-005", fineAmount: 80, daysOverdue: 16, issuedDate: "2026-03-01", dueDate: "2026-03-22", returnedDate: null, status: "unpaid", paidDate: null },
  { id: "FINE-007", borrowerName: "Rohit Singh", borrowerId: "STU-007", bookTitle: "The Art of Programming", bookId: "BK-007", fineAmount: 25, daysOverdue: 5, issuedDate: "2026-03-18", dueDate: "2026-04-08", returnedDate: "2026-04-03", status: "paid", paidDate: "2026-04-03" },
  { id: "FINE-008", borrowerName: "Priya Singh", borrowerId: "STU-002", bookTitle: "Database System Concepts", bookId: "BK-010", fineAmount: 60, daysOverdue: 12, issuedDate: "2026-03-12", dueDate: "2026-04-02", returnedDate: null, status: "unpaid", paidDate: null },
];

export default function FineManagementPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = useMemo(() => {
    return FINES.filter((f) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = f.borrowerName.toLowerCase().includes(q) || f.bookTitle.toLowerCase().includes(q) || f.id.toLowerCase().includes(q);
      const matchesStatus = statusFilter === "All" || f.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  const totalFineAmount = FINES.reduce((s, f) => s + f.fineAmount, 0);
  const unpaidCount = FINES.filter((f) => f.status === "unpaid").length;
  const unpaidAmount = FINES.filter((f) => f.status === "unpaid").reduce((s, f) => s + f.fineAmount, 0);
  const paidCount = FINES.filter((f) => f.status === "paid").length;

  const statusBadge = (status: string) => {
    const styles: Record<string, string> = {
      unpaid: "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-300",
      paid: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300",
      waived: "bg-slate-50 text-slate-500 border-slate-200 dark:bg-navy-700 dark:text-slate-400",
    };
    return styles[status] || styles.unpaid;
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Library · Fine Management" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<IndianRupee size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Fines" value={`₹${totalFineAmount}`} delta="All fines issued" deltaTone="neutral" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Unpaid" value={String(unpaidCount)} delta={`₹${unpaidAmount} outstanding`} deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Paid" value={String(paidCount)} delta="Settled fines" deltaTone="up" />
        <StatCard icon={<User size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Defaulters" value={String(new Set(FINES.filter((f) => f.status === "unpaid").map((f) => f.borrowerId)).size)} delta="Unique borrowers" deltaTone="neutral" />
      </div>

      <div className="card p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search by borrower, book, ID..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Status</option>
            <option value="unpaid">Unpaid</option>
            <option value="paid">Paid</option>
            <option value="waived">Waived</option>
          </select>
          <button onClick={() => { setSearchQuery(""); setStatusFilter("All"); }} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors">
            <RefreshCw size={14} /> Reset
          </button>
          <Link href="/issue-return" className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors ml-auto">
            ← Issue/Return
          </Link>
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">Fine ID</th>
                <th className="px-4 py-3 font-semibold">Borrower</th>
                <th className="px-4 py-3 font-semibold">Book</th>
                <th className="px-4 py-3 font-semibold">Days Overdue</th>
                <th className="px-4 py-3 font-semibold">Fine Amount</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Paid Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map((fine) => (
                <tr key={fine.id} className="text-[12px] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-800/50 transition-colors">
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{fine.id}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-700 dark:text-slate-200">{fine.borrowerName}</p>
                    <p className="text-[10px] text-slate-400 font-mono">{fine.borrowerId}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-slate-700 dark:text-slate-200">{fine.bookTitle}</p>
                    <p className="text-[10px] text-slate-400 font-mono">{fine.bookId}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className={fine.daysOverdue > 10 ? "text-red-500 font-medium" : "text-slate-500"}>{fine.daysOverdue} days</span>
                  </td>
                  <td className="px-4 py-3 font-medium">
                    <span className={fine.status === "unpaid" ? "text-red-500" : "text-slate-600 dark:text-slate-300"}>₹{fine.fineAmount}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusBadge(fine.status)}`}>
                      {fine.status.charAt(0).toUpperCase() + fine.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500">
                    {fine.paidDate || <span className="text-slate-400">—</span>}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="px-4 py-8 text-center text-[13px] text-slate-400">No fines found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Defaulter Summary */}
      <section className="card p-5">
        <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">Top Defaulters</h3>
        <div className="space-y-3">
          {Array.from(new Set(FINES.filter((f) => f.status === "unpaid").map((f) => f.borrowerId))).map((borrowerId) => {
            const borrowerFines = FINES.filter((f) => f.borrowerId === borrowerId && f.status === "unpaid");
            const total = borrowerFines.reduce((s, f) => s + f.fineAmount, 0);
            const name = borrowerFines[0].borrowerName;
            return (
              <div key={borrowerId} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700/60">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-red-50 dark:bg-red-500/10 flex items-center justify-center text-[12px] font-bold text-red-600">
                    {name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-[13px] font-medium text-slate-700 dark:text-slate-200">{name}</p>
                    <p className="text-[11px] text-slate-500">{borrowerFines.length} unpaid fines</p>
                  </div>
                </div>
                <span className="text-[14px] font-bold text-red-500">₹{total}</span>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}