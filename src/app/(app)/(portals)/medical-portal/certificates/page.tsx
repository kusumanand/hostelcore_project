"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { FileText, BedDouble, ShieldCheck, Download, Plus } from "lucide-react";
import { CERTIFICATES } from "@/lib/data/medical-officer-data";

function CertificateForm({ type }: { type: "Sick Leave" | "Fitness" }) {
  const [success, setSuccess] = useState(false);
  return (
    <section className="card p-5 max-w-lg">
      <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Generate {type} Certificate</h3>
      <input placeholder="Student name" className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3" />
      <div className="grid grid-cols-2 gap-3 mb-3">
        <input type="date" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        <input type="date" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
      </div>
      <textarea placeholder="Remarks" rows={2} className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3" />
      {success && <div className="mb-3"><InlineBanner tone="success" message={`${type} certificate generated`} /></div>}
      <button onClick={() => setSuccess(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
        <Plus size={14} /> Generate Certificate
      </button>
    </section>
  );
}

function CertificatesListTab() {
  return (
    <section className="card">
      <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Issued Certificates</h3></div>
      <div className="divide-y divide-slate-100 dark:divide-navy-700">
        {CERTIFICATES.map((c) => (
          <div key={c.id} className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileText size={16} className="text-slate-400" />
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{c.student} · {c.type}</p>
                <p className="text-[11px] text-slate-400">Issued {c.issuedOn} · Valid till {c.validTill}</p>
              </div>
            </div>
            <button className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-gold hover:bg-gold/10 transition">
              <Download size={14} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function MedicalCertificatesPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Medical Officer Portal · Medical Certificates" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "sick", label: "Sick Leave Recommendation", icon: <BedDouble size={13} />, content: <CertificateForm type="Sick Leave" /> },
            { id: "fitness", label: "Fitness Certificate", icon: <ShieldCheck size={13} />, content: <CertificateForm type="Fitness" /> },
            { id: "list", label: "Issued Certificates", icon: <FileText size={13} />, content: <CertificatesListTab /> },
          ]}
        />
      )}
    </main>
  );
}
