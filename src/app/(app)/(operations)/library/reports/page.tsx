"use client";

import { useState, useMemo } from "react";
import {
  BarChart3,
  Search,
  RefreshCw,
  Book,
  User,
  CalendarDays,
  TrendingUp,
  TrendingDown,
  BookOpen,
  BookOpenCheck,
  IndianRupee,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

interface MonthlyStat {
  month: string;
  issues: number;
  returns: number;
  finesCollected: number;
  newBooksAdded: number;
  activeBorrowers: number;
}

const MONTHLY_STATS: MonthlyStat[] = [
  { month: "Jan 2026", issues: 45, returns: 38, finesCollected: 320, newBooksAdded: 5, activeBorrowers: 42 },
  { month: "Feb 2026", issues: 52, returns: 47, finesCollected: 450, newBooksAdded: 3, activeBorrowers: 48 },
  { month: "Mar 2026", issues: 61, returns: 55, finesCollected: 520, newBooksAdded: 8, activeBorrowers: 55 },
  { month: "Apr 2026", issues: 38, returns: 42, finesCollected: 280, newBooksAdded: 2, activeBorrowers: 36 },
];

const topBorrowedBooks = [
  { rank: 1, title: "Introduction to Algorithms", author: "Thomas H. Cormen", timesBorrowed: 24, available: 3 },
  { rank: 2, title: "Clean Code", author: "Robert C. Martin", timesBorrowed: 18, available: 1 },
  { rank: 3, title: "Engineering Mathematics", author: "B.S. Grewal", timesBorrowed: 15, available: 2 },
  { rank: 4, title: "1984", author: "George Orwell", timesBorrowed: 12, available: 1 },
  { rank: 5, title: "Database System Concepts", author: "Silberschatz & Korth", timesBorrowed: 10, available: 4 },
];

const topBorrowers = [
  { rank: 1, name: "Rahul Sharma", id: "STU-001", booksBorrowed: 8, finesPaid: 15 },
  { rank: 2, name: "Priya Singh", id: "STU-002", booksBorrowed: 7, finesPaid: 110 },
  { rank: 3, name: "Amit Kumar", id: "STU-003", booksBorrowed: 6, finesPaid: 20 },
  { rank: 4, name: "Sneha Patel", id: "STU-004", booksBorrowed: 5, finesPaid: 35 },
  { rank: 5, name: "Vikram Joshi", id: "STU-005", booksBorrowed: 4, finesPaid: 120 },
];

export default function LibraryReportsPage() {
  const [selectedMonth, setSelectedMonth] = useState(MONTHLY_STATS.length - 1);

  const currentStats = MONTHLY_STATS[selectedMonth];
  const totalIssues = MONTHLY_STATS.reduce((s, m) => s + m.issues, 0);
  const totalReturns = MONTHLY_STATS.reduce((s, m) => s + m.returns, 0);
  const totalFines = MONTHLY_STATS.reduce((s, m) => s + m.finesCollected, 0);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Library · Reports & Analytics" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<BookOpen size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Issues" value={String(totalIssues)} delta="All time" deltaTone="neutral" />
        <StatCard icon={<BookOpenCheck size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Total Returns" value={String(totalReturns)} delta={`${Math.round((totalReturns / totalIssues) * 100)}% return rate`} deltaTone="up" />
        <StatCard icon={<IndianRupee size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Fines Collected" value={`₹${totalFines}`} delta="Total revenue" deltaTone="neutral" />
        <StatCard icon={<User size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Active Borrowers" value={String(Math.max(...MONTHLY_STATS.map((m) => m.activeBorrowers)))} delta="Peak month" deltaTone="neutral" />
      </div>

      {/* Month Selector */}
      <div className="card p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <CalendarDays size={14} className="text-gold" />
            <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">Monthly Overview</span>
          </div>
          <div className="flex gap-2 ml-auto">
            {MONTHLY_STATS.map((m, i) => (
              <button
                key={m.month}
                onClick={() => setSelectedMonth(i)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all ${
                  selectedMonth === i
                    ? "bg-gold text-navy-950 shadow-sm shadow-gold/20"
                    : "bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-navy-700"
                }`}
              >
                {m.month}
              </button>
            ))}
          </div>
          <Link href="/books" className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors">
            ← Book Catalogue
          </Link>
        </div>
      </div>

      {/* Selected Month Stats */}
      {currentStats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="card p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
              <ArrowUpRight size={18} className="text-blue-500" />
            </div>
            <div>
              <p className="text-[11px] text-slate-500">Issues</p>
              <p className="text-[18px] font-bold text-slate-800 dark:text-white">{currentStats.issues}</p>
            </div>
          </div>
          <div className="card p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center">
              <ArrowDownRight size={18} className="text-emerald-500" />
            </div>
            <div>
              <p className="text-[11px] text-slate-500">Returns</p>
              <p className="text-[18px] font-bold text-slate-800 dark:text-white">{currentStats.returns}</p>
            </div>
          </div>
          <div className="card p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center">
              <IndianRupee size={18} className="text-amber-500" />
            </div>
            <div>
              <p className="text-[11px] text-slate-500">Fines Collected</p>
              <p className="text-[18px] font-bold text-slate-800 dark:text-white">₹{currentStats.finesCollected}</p>
            </div>
          </div>
          <div className="card p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-50 dark:bg-purple-500/10 flex items-center justify-center">
              <User size={18} className="text-purple-500" />
            </div>
            <div>
              <p className="text-[11px] text-slate-500">Active Borrowers</p>
              <p className="text-[18px] font-bold text-slate-800 dark:text-white">{currentStats.activeBorrowers}</p>
            </div>
          </div>
        </div>
      )}

      {/* Monthly Trend Chart */}
      <section className="card p-5">
        <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">Monthly Trend</h3>
        <div className="space-y-3">
          {MONTHLY_STATS.map((m, i) => {
            const maxIssues = Math.max(...MONTHLY_STATS.map((x) => x.issues));
            const maxReturns = Math.max(...MONTHLY_STATS.map((x) => x.returns));
            return (
              <div key={m.month} className="space-y-2">
                <p className="text-[11px] font-medium text-slate-500">{m.month}</p>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-blue-500 w-10 shrink-0">Issues</span>
                  <div className="flex-1 h-4 rounded-full bg-slate-100 dark:bg-navy-800 overflow-hidden">
                    <div className="h-full rounded-full bg-blue-500 transition-all" style={{ width: `${(m.issues / maxIssues) * 100}%` }} />
                  </div>
                  <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 w-8 text-right">{m.issues}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-emerald-500 w-10 shrink-0">Returns</span>
                  <div className="flex-1 h-4 rounded-full bg-slate-100 dark:bg-navy-800 overflow-hidden">
                    <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${(m.returns / maxReturns) * 100}%` }} />
                  </div>
                  <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 w-8 text-right">{m.returns}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Top Borrowed Books */}
      <section className="card p-5">
        <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">Most Borrowed Books</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-3 py-3 font-semibold">#</th>
                <th className="px-3 py-3 font-semibold">Book Title</th>
                <th className="px-3 py-3 font-semibold">Author</th>
                <th className="px-3 py-3 font-semibold">Times Borrowed</th>
                <th className="px-3 py-3 font-semibold">Available</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {topBorrowedBooks.map((book) => (
                <tr key={book.rank} className="text-[12px] text-slate-600 dark:text-slate-300">
                  <td className="px-3 py-3">
                    <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-bold ${book.rank <= 3 ? "bg-gold/10 text-gold-dark" : "bg-slate-100 dark:bg-navy-800 text-slate-500"}`}>
                      {book.rank}
                    </span>
                  </td>
                  <td className="px-3 py-3 font-medium text-slate-700 dark:text-slate-200">{book.title}</td>
                  <td className="px-3 py-3 text-slate-500">{book.author}</td>
                  <td className="px-3 py-3 font-medium">{book.timesBorrowed}</td>
                  <td className="px-3 py-3">
                    <span className={book.available > 0 ? "text-emerald-600" : "text-red-500"}>{book.available} copies</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Top Borrowers */}
      <section className="card p-5">
        <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">Top Borrowers</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-3 py-3 font-semibold">#</th>
                <th className="px-3 py-3 font-semibold">Borrower</th>
                <th className="px-3 py-3 font-semibold">ID</th>
                <th className="px-3 py-3 font-semibold">Books Borrowed</th>
                <th className="px-3 py-3 font-semibold">Fines Paid</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {topBorrowers.map((b) => (
                <tr key={b.rank} className="text-[12px] text-slate-600 dark:text-slate-300">
                  <td className="px-3 py-3">
                    <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-bold ${b.rank <= 3 ? "bg-gold/10 text-gold-dark" : "bg-slate-100 dark:bg-navy-800 text-slate-500"}`}>
                      {b.rank}
                    </span>
                  </td>
                  <td className="px-3 py-3 font-medium text-slate-700 dark:text-slate-200">{b.name}</td>
                  <td className="px-3 py-3 font-mono text-[11px] text-slate-500">{b.id}</td>
                  <td className="px-3 py-3 font-medium">{b.booksBorrowed}</td>
                  <td className="px-3 py-3">₹{b.finesPaid}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}