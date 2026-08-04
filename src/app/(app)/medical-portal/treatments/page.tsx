"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { Stethoscope, ClipboardPlus, NotebookPen, Repeat2, Plus } from "lucide-react";
import { PRESCRIPTIONS, FOLLOW_UPS } from "@/lib/data/medical-officer-data";

function DiagnosisPrescriptionTab() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="space-y-4">
      <section className="card p-5 max-w-2xl">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">New Diagnosis & Prescription</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <input placeholder="Student name" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
          <input placeholder="Diagnosis" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
        <textarea placeholder="Medicines prescribed (name, dosage, duration)" rows={2} className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3" />
        {saved && <div className="mb-3"><InlineBanner tone="success" message="Prescription saved to student's record" /></div>}
        <button onClick={() => setSaved(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
          <Plus size={14} /> Save Prescription
        </button>
      </section>

      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Recent Prescriptions</h3></div>
        {PRESCRIPTIONS.length === 0 ? (
          <div className="p-6"><EmptyState icon={<ClipboardPlus size={20} />} title="No prescriptions" description="Prescriptions issued will appear here." /></div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-navy-700">
            {PRESCRIPTIONS.map((p) => (
              <div key={p.id} className="p-4">
                <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{p.student} — {p.diagnosis}</p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">{p.medicines}</p>
                <p className="text-[11px] text-slate-400 mt-1">{p.notes} · {p.date}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function NotesTab() {
  return (
    <section className="card p-5 max-w-2xl">
      <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><NotebookPen size={15} /> Medical Notes</h3>
      <textarea rows={6} placeholder="Add clinical observations, notes for the student's file…" className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
      <button className="mt-3 gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition">Save Note</button>
    </section>
  );
}

function FollowUpRecommendationsTab() {
  return FOLLOW_UPS.length === 0 ? (
    <EmptyState icon={<Repeat2 size={20} />} title="No follow-up recommendations" description="Recommendations you add will appear here." />
  ) : (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {FOLLOW_UPS.map((f) => (
        <div key={f.id} className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{f.student}</p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">{f.reason}</p>
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">Due {f.dueDate}</span>
        </div>
      ))}
    </section>
  );
}

export default function TreatmentsPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Medical Officer Portal · Treatments" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "diagnosis", label: "Diagnosis & Prescriptions", icon: <Stethoscope size={13} />, content: <DiagnosisPrescriptionTab /> },
            { id: "notes", label: "Medical Notes", icon: <NotebookPen size={13} />, content: <NotesTab /> },
            { id: "followup", label: "Follow-up Recommendations", icon: <Repeat2 size={13} />, content: <FollowUpRecommendationsTab /> },
          ]}
        />
      )}
    </main>
  );
}
