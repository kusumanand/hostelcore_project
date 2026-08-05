"use client";

import { useState, useMemo } from "react";
import { FileText, Download, Eye, Search, Filter, Upload, Clock, CheckCircle2, XCircle, FileSpreadsheet, FileImage } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import ProfileField from "@/components/ui/ProfileField";

interface EmployeeDocument {
  id: string;
  name: string;
  type: string;
  category: string;
  uploadedDate: string;
  size: string;
  status: "Verified" | "Pending" | "Expired";
  expiryDate?: string;
}

const DOCUMENTS: EmployeeDocument[] = [
  { id: "DOC-001", name: "Employment Contract", type: "PDF", category: "HR Documents", uploadedDate: "01 Mar 2021", size: "2.4 MB", status: "Verified" },
  { id: "DOC-002", name: "Appointment Letter", type: "PDF", category: "HR Documents", uploadedDate: "01 Mar 2021", size: "1.8 MB", status: "Verified" },
  { id: "DOC-003", name: "Aadhaar Card", type: "PDF", category: "Identification", uploadedDate: "05 Mar 2021", size: "1.2 MB", status: "Verified" },
  { id: "DOC-004", name: "PAN Card", type: "Image", category: "Identification", uploadedDate: "05 Mar 2021", size: "0.8 MB", status: "Verified" },
  { id: "DOC-005", name: "Latest Pay Slip - July 2026", type: "PDF", category: "Payroll", uploadedDate: "22 Jul 2026", size: "0.5 MB", status: "Verified" },
  { id: "DOC-006", name: "Experience Certificate", type: "PDF", category: "HR Documents", uploadedDate: "15 Jan 2026", size: "1.1 MB", status: "Verified" },
  { id: "DOC-007", name: "Medical Certificate", type: "Image", category: "Health", uploadedDate: "10 Jun 2026", size: "0.9 MB", status: "Expired", expiryDate: "10 Sep 2026" },
  { id: "DOC-008", name: "Vaccination Certificate", type: "PDF", category: "Health", uploadedDate: "15 Mar 2021", size: "1.5 MB", status: "Verified" },
  { id: "DOC-009", name: "Address Proof", type: "PDF", category: "Identification", uploadedDate: "05 Mar 2021", size: "1.0 MB", status: "Pending" },
  { id: "DOC-010", name: "Bank Account Details", type: "PDF", category: "Payroll", uploadedDate: "10 Mar 2021", size: "0.4 MB", status: "Verified" },
];

const statusColors: Record<string, string> = {
  Verified: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Expired: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

const statusIcons: Record<string, React.ReactNode> = {
  Verified: <CheckCircle2 size={14} />,
  Pending: <Clock size={14} />,
  Expired: <XCircle size={14} />,
};

const typeIcons: Record<string, React.ReactNode> = {
  PDF: <FileText size={16} className="text-rose-600" />,
  Image: <FileImage size={16} className="text-blue-600" />,
};

export default function EmployeeDocumentsPage() {
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [selectedDoc, setSelectedDoc] = useState<EmployeeDocument | null>(null);
  const [showDetail, setShowDetail] = useState(false);

  const categories = Array.from(new Set(DOCUMENTS.map((d) => d.category)));

  const filteredDocs = useMemo(() => {
    return DOCUMENTS.filter((doc) => {
      const matchesQuery = `${doc.name} ${doc.category}`.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = categoryFilter === "All" || doc.category === categoryFilter;
      return matchesQuery && matchesCategory;
    });
  }, [query, categoryFilter]);

  const openDetail = (doc: EmployeeDocument) => {
    setSelectedDoc(doc);
    setShowDetail(true);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="Employee Self Service · My Documents" />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="card p-4">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Total Documents</p>
          <p className="text-xl font-bold text-slate-800 dark:text-white mt-1">{DOCUMENTS.length}</p>
        </div>
        <div className="card p-4">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Verified</p>
          <p className="text-xl font-bold text-emerald-600 mt-1">{DOCUMENTS.filter((d) => d.status === "Verified").length}</p>
        </div>
        <div className="card p-4">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Pending</p>
          <p className="text-xl font-bold text-amber-600 mt-1">{DOCUMENTS.filter((d) => d.status === "Pending").length}</p>
        </div>
        <div className="card p-4">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Expired</p>
          <p className="text-xl font-bold text-rose-600 mt-1">{DOCUMENTS.filter((d) => d.status === "Expired").length}</p>
        </div>
      </div>

      {/* Document List */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">My Documents</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filteredDocs.length} document(s)</p>
          </div>
          <div className="flex gap-2">
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search documents..." className="rounded-lg border border-slate-200 bg-white px-3 py-2 pl-8 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Categories</option>
              {categories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            <button className="flex items-center gap-1.5 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition">
              <Upload size={14} /> Upload
            </button>
          </div>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-navy-700/60">
          {filteredDocs.map((doc) => (
            <div key={doc.id} className="p-4 flex items-center gap-4 hover:bg-gold/5 dark:hover:bg-navy-700/30 transition cursor-pointer" onClick={() => openDetail(doc)}>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 dark:bg-navy-800">
                {typeIcons[doc.type] || <FileText size={16} className="text-slate-500" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 truncate">{doc.name}</p>
                <p className="text-[11px] text-slate-400">{doc.category} · {doc.size}</p>
              </div>
              <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusColors[doc.status]}`}>
                {statusIcons[doc.status]}
                {doc.status}
              </span>
              <div className="flex gap-1">
                <button className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="View">
                  <Eye size={14} className="text-slate-500" />
                </button>
                <button className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="Download">
                  <Download size={14} className="text-slate-500" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Detail Modal */}
      {showDetail && selectedDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Document Details</h3>
              <button onClick={() => setShowDetail(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">✕</button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 dark:bg-navy-800">
                  {typeIcons[selectedDoc.type] || <FileText size={20} className="text-slate-500" />}
                </div>
                <div>
                  <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{selectedDoc.name}</h4>
                  <p className="text-[12px] text-slate-500">{selectedDoc.type} · {selectedDoc.size}</p>
                </div>
                <span className={`ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[selectedDoc.status]}`}>
                  {statusIcons[selectedDoc.status]}
                  {selectedDoc.status}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <ProfileField label="Document ID" value={selectedDoc.id} />
                <ProfileField label="Category" value={selectedDoc.category} />
                <ProfileField label="Uploaded Date" value={selectedDoc.uploadedDate} />
                <ProfileField label="File Size" value={selectedDoc.size} />
                {selectedDoc.expiryDate && <ProfileField label="Expiry Date" value={selectedDoc.expiryDate} />}
              </div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button className="flex-1 flex items-center justify-center gap-2 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                  <Eye size={16} /> View Document
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-800 transition">
                  <Download size={16} /> Download
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}