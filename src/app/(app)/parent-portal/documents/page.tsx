"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import { FileText, Download } from "lucide-react";
import { DOCUMENTS } from "@/lib/data/parent-portal-data";

export default function DocumentsPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Parent Portal · Documents" />

      {loading ? (
        <PageSkeleton />
      ) : DOCUMENTS.length === 0 ? (
        <EmptyState icon={<FileText size={20} />} title="No documents available" description="Admission forms, agreements, and receipts will appear here." />
      ) : (
        <section className="card">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700">
            <h2 className="font-semibold text-slate-800 dark:text-white">Documents</h2>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-navy-700">
            {DOCUMENTS.map((doc) => (
              <div key={doc.id} className="p-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-teal-50 dark:bg-teal-500/10 flex items-center justify-center shrink-0 text-teal-600">
                  <FileText size={16} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 truncate">{doc.name}</p>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">{doc.category} · Uploaded {doc.uploadedOn} · {doc.size}</p>
                </div>
                <button className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-gold hover:bg-gold/10 transition shrink-0">
                  <Download size={16} />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
