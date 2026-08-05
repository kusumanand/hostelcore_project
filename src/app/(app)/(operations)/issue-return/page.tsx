"use client";

import { useState, useMemo } from "react";
import {
  RefreshCcw,
  Search,
  RefreshCw,
  BookOpen,
  User,
  CalendarDays,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

interface Transaction {
  id: string;
  bookTitle: string;
  bookId: string;
  borrowerName: string;
  borrowerId: string;
  type: "issue" | "return";
  date: string;
  dueDate: string;
  returnDate: string | null;
  status: "active" | "returned" | "overdue";
  fine: number;
}

const TRANSACTIONS: Transaction[] = [
  { id: "TRX-001", bookTitle: "Introduction to Algorithms", bookId: "BK-001", borrowerName: "Rahul Sharma", borrowerId: "STU-001", type: "issue", date: "2026-03-15", dueDate: "2026-04-05", returnDate: null, status: "active", fine: 0 },
  { id: "TRX-002", bookTitle: "Clean Code", bookId: "BK-002", borrowerName: "Priya Singh", borrowerId: "STU-002", type: "issue", date: "2026-03-10", dueDate: "2026-03-31", returnDate: null, status: "overdue", fine: 50 },
  { id: "TRX-003", bookTitle: "The Great Gatsby", bookId: "BK-003", borrowerName: "Amit Kumar", borrowerId: "STU-003", type: "return", date: "2026-03-20", dueDate: "2026-04-10", returnDate: "2026-04-01", status: "returned", fine: 0 },
  { id: "TRX-004", bookTitle: "Engineering Mathematics", bookId: "BK-006", borrowerName: "Sneha Patel", borrowerId: "STU-004", type: "issue", date: "2026-03-25", dueDate: "2026-04-15", returnDate: null, status: "active", fine: 0 },
  { id: "TRX-005", bookTitle: "1984", bookId: "BK-009", borrowerName: "Vikram Joshi", borrowerId: "STU-005", type: "issue", date: "2026-02-20", dueDate: "2026-03-12", returnDate: null, status: "overdue", fine: 120 },
  { id: "TRX-006", bookTitle: "A Brief History of Time", bookId: "BK-005", borrowerName: "Neha Gupta", borrowerId: "STU-006", type: "return", date: "2026-03-28", dueDate: "2026-04-18", returnDate: "2026-04-02", status: "returned", fine: 0 },
  { id: "TRX-007", bookTitle: "Physics for Scientists", bookId: "BK-008", borrowerName: "Rohit Singh", borrowerId: "STU-007", type: "issue", date: "2026-04-01", dueDate: "2026-04-22", returnDate: null, status: "active", fine: 0 },
  { id: "TRX-008", bookTitle: "The Art of Programming", bookId: "BK-007", borrowerName: "Priya Singh", borrowerId: "STU-002", type: "issue", date: "2026-03-18", dueDate: "2026-04-08", returnDate: null, status: "active", fine: 0 },
  { id: "TRX-009", bookTitle: "To Kill a Mockingbird", bookId: "BK-004", borrowerName: "Amit Kumar", borrowerId: "STU-003", type: "return", date: "2026-03-05", dueDate: "2026-03-26", returnDate: "2026-03-28", status: "returned", fine: 20 },
  { id: "TRX-010", bookTitle: "Database System Concepts", bookId: "BK-010", borrowerName: "Rahul Sharma", borrowerId: "STU-001", type: "issue", date: "2026-04-02", dueDate: "2026-04-23", returnDate: null, status: "active", fine: 0 },
];

export default function IssueReturnPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");

  const filtered = useMemo(() => {
    return TRANSACTIONS.filter((t) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = t.bookTitle.toLowerCase().includes(q) || t.borrowerName.toLowerCase().includes(q) || t.id.toLowerCase().includes(q) || t.bookId.toLowerCase().includes(q);
      const matchesStatus = statusFilter === "All" || t.status === statusFilter;
      const matchesType = typeFilter === "All" || t.type === typeFilter;
      return matchesSearch && matchesStatus && matchesType;
    });
  }, [searchQuery, statusFilter, typeFilter]);

  const activeCount = TRANSACTIONS.filter((t) => t.status === "active").length;
  const overdueCount = TRANSACTIONS.filter((t) => t.status === "overdue").length;
  const returnedCount = TRANSACTIONS.filter((t) => t.status === "returned").length;
  const totalFine = TRANSACTIONS.reduce((s, t) => s + t.fine, 0);

  const statusBadge = (status: string) => {
    const styles: Record<string, string> = {
      active: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-300",
      overdue: "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-300",
      returned: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300",
    };
    return styles[status] || styles.active;
  };

  const getDaysOverdue = (dueDate: string) => {
    const due = new Date(dueDate);
    const now = new Date();
    const diff = Math.floor((now.getTime() - due.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Library · Issue & Return" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<BookOpen size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Active Issues" value={String(activeCount)} delta="Currently borrowed" deltaTone="neutral" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Overdue" value={String(overdueCount)} delta="Past due date" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Returned" value={String(returnedCount)} delta="This month" deltaTone="up" />
        <StatCard icon={<IndianRupee size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Total Fines" value={`₹${totalFine}`} delta="Outstanding" deltaTone="neutral" />
      </div>

      <div className="card p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search by book, borrower, ID..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Status</option>
            <option value="active">Active</option>
            <option value="overdue">Overdue</option>
            <option value="returned">Returned</option>
          </select>
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Types</option>
            <option value="issue">Issue</option>
            <option value="return">Return</option>
          </select>
          <button onClick={() => { setSearchQuery(""); setStatusFilter("All"); setTypeFilter("All"); }} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors">
            <RefreshCw size={14} /> Reset
          </button>
          <div className="flex items-center gap-2 ml-auto">
            <Link href="/books" className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors">
              ← Book Catalogue
            </Link>
            <Link href="/fine-management" className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors">
              Fine Management →
            </Link>
          </div>
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">TRX ID</th>
                <th className="px-4 py-3 font-semibold">Book</th>
                <th className="px-4 py-3 font-semibold">Borrower</th>
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">Issue Date</th>
                <th className="px-4 py-3 font-semibold">Due Date</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Fine</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map((trx) => (
                <tr key={trx.id} className="text-[12px] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-800/50 transition-colors">
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{trx.id}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-700 dark:text-slate-200">{trx.bookTitle}</p>
                    <p className="text-[10px] text-slate-400 font-mono">{trx.bookId}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-slate-700 dark:text-slate-200">{trx.borrowerName}</p>
                    <p className="text-[10px] text-slate-400 font-mono">{trx.borrowerId}</p>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      {trx.type === "issue" ? <ArrowUpRight size={12} className="text-blue-500" /> : <ArrowDownLeft size={12} className="text-emerald-500" />}
                      <span className={trx.type === "issue" ? "text-blue-600" : "text-emerald-600"}>{trx.type.charAt(0).toUpperCase() + trx.type.slice(1)}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{trx.date}</td>
                  <td className="px-4 py-3">
                    <span className={trx.status === "overdue" ? "text-red-500 font-medium" : "text-slate-500"}>{trx.dueDate}</span>
                    {trx.status === "overdue" && (
                      <p className="text-[10px] text-red-400">{getDaysOverdue(trx.dueDate)} days overdue</p>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusBadge(trx.status)}`}>
                      {trx.status.charAt(0).toUpperCase() + trx.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium">
                    {trx.fine > 0 ? <span className="text-red-500">₹{trx.fine}</span> : <span className="text-slate-400">—</span>}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={8} className="px-4 py-8 text-center text-[13px] text-slate-400">No transactions found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}

function IndianRupee({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="6" y1="3" x2="18" y2="3" />
      <path d="M6 3a6 6 0 0 0 0 12h2" />
      <path d="M10 15L6 21" />
      <path d="M18 3a6 6 0 0 1 0 12h-2" />
    </svg>
  );
}