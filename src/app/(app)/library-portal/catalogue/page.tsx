"use client";

import { useEffect, useMemo, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { Search, BookOpen, PlusCircle, QrCode, LayoutGrid, Plus, Send } from "lucide-react";
import { BOOKS, CATEGORIES, AUTHORS, PUBLISHERS, SHELVES, type ShelfRecord } from "@/lib/data/librarian-data";

function CatalogueTab() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => BOOKS.filter((b) => b.title.toLowerCase().includes(query.toLowerCase()) || b.author.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <section className="card overflow-x-auto">
      <div className="p-4 border-b border-slate-100 dark:border-navy-700">
        <div className="relative max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search title or author…" className="w-full pl-8 pr-3 py-2 text-[12.5px] rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
      </div>
      {filtered.length === 0 ? (
        <div className="p-6"><EmptyState icon={<BookOpen size={20} />} title="No books found" description="Try a different search term." /></div>
      ) : (
        <table className="w-full text-[12px] min-w-[640px]">
          <thead>
            <tr className="text-left text-slate-400 border-b border-slate-100 dark:border-navy-700">
              <th className="p-3 font-medium">Title</th><th className="p-3 font-medium">Author</th><th className="p-3 font-medium">Category</th><th className="p-3 font-medium">Shelf</th><th className="p-3 font-medium">Available</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-navy-700">
            {filtered.map((b) => (
              <tr key={b.id}>
                <td className="p-3 font-semibold text-slate-700 dark:text-slate-100">{b.title}</td>
                <td className="p-3 text-slate-500 dark:text-slate-400">{b.author}</td>
                <td className="p-3 text-slate-500 dark:text-slate-400">{b.category}</td>
                <td className="p-3 text-slate-500 dark:text-slate-400">{b.shelf}</td>
                <td className="p-3">
                  <span className={`text-[11px] font-semibold px-2 py-1 rounded-full ${b.available === 0 ? "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300" : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"}`}>
                    {b.available} / {b.copies}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

function AddBookTab() {
  const [success, setSuccess] = useState(false);
  return (
    <section className="card p-5 max-w-2xl">
      <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Add Book</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
        <input placeholder="Title" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        <input placeholder="Author" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        <select className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30">
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30">
          {PUBLISHERS.map((p) => <option key={p}>{p}</option>)}
        </select>
        <input placeholder="ISBN" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        <input placeholder="Shelf location (e.g. CS-12)" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        <input type="number" placeholder="Number of copies" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
      </div>
      {success && <div className="mb-3"><InlineBanner tone="success" message="Book added to catalogue" /></div>}
      <button onClick={() => setSuccess(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
        <PlusCircle size={14} /> Add Book
      </button>
    </section>
  );
}

function TaxonomyTab() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <section className="card p-4">
        <h3 className="text-[12.5px] font-semibold text-slate-700 dark:text-slate-100 mb-2">Categories</h3>
        <ul className="space-y-1.5 text-[12px] text-slate-500 dark:text-slate-400">{CATEGORIES.map((c) => <li key={c}>{c}</li>)}</ul>
      </section>
      <section className="card p-4">
        <h3 className="text-[12.5px] font-semibold text-slate-700 dark:text-slate-100 mb-2">Authors</h3>
        <ul className="space-y-1.5 text-[12px] text-slate-500 dark:text-slate-400">{AUTHORS.map((a) => <li key={a}>{a}</li>)}</ul>
      </section>
      <section className="card p-4">
        <h3 className="text-[12.5px] font-semibold text-slate-700 dark:text-slate-100 mb-2">Publishers</h3>
        <ul className="space-y-1.5 text-[12px] text-slate-500 dark:text-slate-400">{PUBLISHERS.map((p) => <li key={p}>{p}</li>)}</ul>
      </section>
    </div>
  );
}

function ShelfBarcodeTab() {
  const [shelves, setShelves] = useState<ShelfRecord[]>(SHELVES);
  const [showForm, setShowForm] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ code: "", location: "", capacity: "" });

  const submit = () => {
    if (!form.code || !form.location || !form.capacity) return;
    const newShelf: ShelfRecord = {
      id: `SH-${Date.now()}`,
      code: form.code,
      location: form.location,
      capacity: Number(form.capacity),
      occupied: 0,
    };
    setShelves((prev) => [...prev, newShelf]);
    setForm({ code: "", location: "", capacity: "" });
    setShowForm(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <section className="card p-5 flex flex-col items-center text-center">
          <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><QrCode size={15} /> Barcode / QR Management</h3>
          <div className="w-28 h-28 rounded-lg border-2 border-dashed border-slate-300 dark:border-navy-700 flex items-center justify-center text-slate-400">
            <QrCode size={44} />
          </div>
          <p className="text-[11px] text-slate-400 mt-2">Generate & print barcode/QR labels for new books</p>
        </section>
        <section className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white flex items-center gap-2"><LayoutGrid size={15} /> Shelf Management</h3>
            <button onClick={() => setShowForm((v) => !v)} className="gold-gradient text-navy-950 text-[11px] font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1 hover:brightness-105 transition">
              <Plus size={12} /> {showForm ? "Cancel" : "Add Shelf"}
            </button>
          </div>

          {showForm && (
            <div className="mb-4 p-3 rounded-lg border border-slate-200 dark:border-navy-700 space-y-2">
              <input value={form.code} onChange={(e) => setForm((f) => ({ ...f, code: e.target.value }))} placeholder="Shelf code (e.g. CS-16)" className="w-full text-[12px] px-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
              <input value={form.location} onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))} placeholder="Location (e.g. Fiction Section)" className="w-full text-[12px] px-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
              <input value={form.capacity} onChange={(e) => setForm((f) => ({ ...f, capacity: e.target.value }))} type="number" placeholder="Capacity (books)" className="w-full text-[12px] px-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
              {success && <InlineBanner tone="success" message="Shelf added successfully" />}
              <button onClick={submit} className="w-full gold-gradient text-navy-950 text-[12px] font-semibold px-3 py-2 rounded-lg hover:brightness-105 transition flex items-center justify-center gap-1">
                <Send size={12} /> Add Shelf
              </button>
            </div>
          )}

          <div className="space-y-2">
            {shelves.map((shelf) => (
              <div key={shelf.id} className="flex items-center justify-between text-[12px]">
                <div>
                  <span className="text-slate-500 dark:text-slate-400">Shelf {shelf.code}</span>
                  <p className="text-[10.5px] text-slate-400">{shelf.location}</p>
                </div>
                <span className="font-medium text-slate-700 dark:text-slate-200">{shelf.occupied} / {shelf.capacity}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default function BookManagementPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Librarian Portal · Book Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "catalogue", label: "Book Catalogue", icon: <BookOpen size={13} />, content: <CatalogueTab /> },
            { id: "add", label: "Add Book", icon: <PlusCircle size={13} />, content: <AddBookTab /> },
            { id: "taxonomy", label: "Categories, Authors & Publishers", icon: <LayoutGrid size={13} />, content: <TaxonomyTab /> },
            { id: "shelf", label: "Shelf & Barcode/QR", icon: <QrCode size={13} />, content: <ShelfBarcodeTab /> },
          ]}
        />
      )}
    </main>
  );
}