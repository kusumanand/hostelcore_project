"use client";

import { useState, useMemo } from "react";
import {
  BookOpenCheck,
  Search,
  RefreshCw,
  Book,
  User,
  CalendarDays,
  Library,
  Plus,
  Filter,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  shelf: string;
  totalCopies: number;
  availableCopies: number;
  publishedYear: number;
  publisher: string;
  status: "available" | "limited" | "unavailable";
}

const BOOKS: Book[] = [
  { id: "BK-001", title: "Introduction to Algorithms", author: "Thomas H. Cormen", isbn: "978-0262033848", category: "Computer Science", shelf: "CS-A1", totalCopies: 5, availableCopies: 3, publishedYear: 2009, publisher: "MIT Press", status: "available" },
  { id: "BK-002", title: "Clean Code", author: "Robert C. Martin", isbn: "978-0132350884", category: "Computer Science", shelf: "CS-B2", totalCopies: 3, availableCopies: 1, publishedYear: 2008, publisher: "Prentice Hall", status: "limited" },
  { id: "BK-003", title: "The Great Gatsby", author: "F. Scott Fitzgerald", isbn: "978-0743273565", category: "Literature", shelf: "LT-C1", totalCopies: 4, availableCopies: 4, publishedYear: 1925, publisher: "Scribner", status: "available" },
  { id: "BK-004", title: "To Kill a Mockingbird", author: "Harper Lee", isbn: "978-0061120084", category: "Literature", shelf: "LT-C2", totalCopies: 3, availableCopies: 0, publishedYear: 1960, publisher: "J.B. Lippincott & Co.", status: "unavailable" },
  { id: "BK-005", title: "A Brief History of Time", author: "Stephen Hawking", isbn: "978-0553380163", category: "Science", shelf: "SC-D1", totalCopies: 2, availableCopies: 2, publishedYear: 1988, publisher: "Bantam Books", status: "available" },
  { id: "BK-006", title: "Engineering Mathematics", author: "B.S. Grewal", isbn: "978-8174091956", category: "Mathematics", shelf: "MA-E1", totalCopies: 6, availableCopies: 2, publishedYear: 2017, publisher: "Khanna Publishers", status: "limited" },
  { id: "BK-007", title: "The Art of Programming", author: "Donald Knuth", isbn: "978-0201896831", category: "Computer Science", shelf: "CS-A3", totalCopies: 2, availableCopies: 1, publishedYear: 1997, publisher: "Addison-Wesley", status: "limited" },
  { id: "BK-008", title: "Physics for Scientists and Engineers", author: "Serway & Jewett", isbn: "978-8131520444", category: "Science", shelf: "SC-D2", totalCopies: 4, availableCopies: 3, publishedYear: 2013, publisher: "Cengage Learning", status: "available" },
  { id: "BK-009", title: "1984", author: "George Orwell", isbn: "978-0451524935", category: "Literature", shelf: "LT-C3", totalCopies: 3, availableCopies: 1, publishedYear: 1949, publisher: "Secker & Warburg", status: "limited" },
  { id: "BK-010", title: "Database System Concepts", author: "Silberschatz & Korth", isbn: "978-0078022159", category: "Computer Science", shelf: "CS-A4", totalCopies: 4, availableCopies: 4, publishedYear: 2010, publisher: "McGraw-Hill", status: "available" },
  { id: "BK-011", title: "Organic Chemistry", author: "Morrison & Boyd", isbn: "978-0136430218", category: "Science", shelf: "SC-D3", totalCopies: 3, availableCopies: 0, publishedYear: 1992, publisher: "Pearson", status: "unavailable" },
  { id: "BK-012", title: "The Catcher in the Rye", author: "J.D. Salinger", isbn: "978-0316769488", category: "Literature", shelf: "LT-C1", totalCopies: 2, availableCopies: 2, publishedYear: 1951, publisher: "Little, Brown and Company", status: "available" },
];

const categories = ["All", ...new Set(BOOKS.map((b) => b.category))];

export default function BooksPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const filtered = useMemo(() => {
    return BOOKS.filter((book) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = book.title.toLowerCase().includes(q) || book.author.toLowerCase().includes(q) || book.isbn.includes(q) || book.id.toLowerCase().includes(q);
      const matchesCategory = categoryFilter === "All" || book.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, categoryFilter]);

  const totalCopies = BOOKS.reduce((s, b) => s + b.totalCopies, 0);
  const availableCopies = BOOKS.reduce((s, b) => s + b.availableCopies, 0);
  const unavailableCount = BOOKS.filter((b) => b.status === "unavailable").length;

  const statusBadge = (status: string) => {
    const styles: Record<string, string> = {
      available: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300",
      limited: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300",
      unavailable: "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-300",
    };
    return styles[status] || styles.available;
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Library · Book Management" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Book size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Books" value={String(BOOKS.length)} delta="Unique titles" deltaTone="neutral" />
        <StatCard icon={<Library size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Total Copies" value={String(totalCopies)} delta="All copies" deltaTone="neutral" />
        <StatCard icon={<BookOpenCheck size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Available" value={String(availableCopies)} delta={`${Math.round((availableCopies / totalCopies) * 100)}% in stock`} deltaTone="up" />
        <StatCard icon={<CalendarDays size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Unavailable" value={String(unavailableCount)} delta="All checked out" deltaTone="neutral" />
      </div>

      <div className="card p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search by title, author, ISBN..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
          </div>
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <button onClick={() => { setSearchQuery(""); setCategoryFilter("All"); }} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors">
            <RefreshCw size={14} /> Reset
          </button>
          <div className="flex items-center gap-2 ml-auto">
            <Link href="/issue-return" className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors">
              Issue/Return →
            </Link>
            <Link href="/library/reports" className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors">
              Reports →
            </Link>
          </div>
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">ID</th>
                <th className="px-4 py-3 font-semibold">Title</th>
                <th className="px-4 py-3 font-semibold">Author</th>
                <th className="px-4 py-3 font-semibold">ISBN</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Shelf</th>
                <th className="px-4 py-3 font-semibold">Copies</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map((book) => (
                <tr key={book.id} className="text-[12px] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-800/50 transition-colors">
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{book.id}</td>
                  <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200 max-w-[200px] truncate">{book.title}</td>
                  <td className="px-4 py-3 text-slate-500">{book.author}</td>
                  <td className="px-4 py-3 font-mono text-[10px] text-slate-400">{book.isbn}</td>
                  <td className="px-4 py-3">{book.category}</td>
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{book.shelf}</td>
                  <td className="px-4 py-3">
                    <span className="font-medium">{book.availableCopies}</span>
                    <span className="text-slate-400"> / {book.totalCopies}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusBadge(book.status)}`}>
                      {book.status.charAt(0).toUpperCase() + book.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={8} className="px-4 py-8 text-center text-[13px] text-slate-400">No books found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Category Summary */}
      <section className="card p-5">
        <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">Collection by Category</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {categories.filter((c) => c !== "All").map((cat) => {
            const items = BOOKS.filter((b) => b.category === cat);
            const avail = items.reduce((s, b) => s + b.availableCopies, 0);
            const total = items.reduce((s, b) => s + b.totalCopies, 0);
            return (
              <div key={cat} className="p-3 rounded-xl bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700/60">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{cat}</p>
                <p className="text-[18px] font-bold text-slate-800 dark:text-white mt-1">{items.length}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">{avail}/{total} available</p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}