"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import InlineBanner from "@/components/ui/InlineBanner";
import { FileCheck2, Upload, Check } from "lucide-react";
import { DOCUMENTS, type DocRecord } from "@/lib/data/receptionist-data";

export default function DocumentManagementPage() {
  const [loading, setLoading] = useState(true);
  const [docs, setDocs] = useState<DocRecord[]>(DOCUMENTS);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const verify = (id: string) => {
    setDocs((prev) => prev.map((d) => (d.id === id ? { ...d, status: "Verified" } : d)));
    setMsg("Document verified");
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Receptionist Portal · Document Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          {msg && <InlineBanner tone="success" message={msg} />}
          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
              <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Student Documents — Admission, Identity, Agreements & Receipts</h3>
              <button className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition">
                <Upload size={14} /> Upload Document
              </button>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {docs.map((d) => (
                <div key={d.id} className="p-4 flex items-center gap-3">
                  <FileCheck2 size={16} className="text-slate-400" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{d.document}</p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400">{d.student}</p>
                  </div>
                  {d.status === "Pending" ? (
                    <button onClick={() => verify(d.id)} className="text-[11px] font-semibold px-3 py-1.5 rounded-lg border border-slate-200 dark:border-navy-700 hover:border-gold/50 transition flex items-center gap-1">
                      <Check size={12} /> Verify
                    </button>
                  ) : (
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">Verified</span>
                  )}
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
