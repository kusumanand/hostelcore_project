"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { Laptop, NotebookText, FileQuestion, GraduationCap, FlaskConical, Download, Upload } from "lucide-react";
import { DIGITAL_RESOURCES } from "@/lib/data/librarian-data";

const SECTIONS = [
  { key: "ebooks", label: "E-Books", icon: <Laptop size={16} /> },
  { key: "notes", label: "Notes", icon: <NotebookText size={16} /> },
  { key: "questionPapers", label: "Question Papers", icon: <FileQuestion size={16} /> },
  { key: "studyMaterials", label: "Study Materials", icon: <GraduationCap size={16} /> },
  { key: "research", label: "Research Resources", icon: <FlaskConical size={16} /> },
] as const;

export default function DigitalLibraryPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Librarian Portal · Digital Library" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {SECTIONS.map((s) => (
            <section key={s.key} className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2">{s.icon} {s.label}</h3>
                <button className="text-slate-400 hover:text-gold hover:bg-gold/10 w-8 h-8 rounded-lg flex items-center justify-center transition"><Upload size={14} /></button>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {DIGITAL_RESOURCES[s.key].map((r) => (
                  <div key={r.id} className="p-3.5 flex items-center justify-between">
                    <p className="text-[12.5px] text-slate-700 dark:text-slate-100">{r.title} <span className="text-slate-400 text-[11px]">· {r.format}</span></p>
                    <button className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-gold hover:bg-gold/10 transition"><Download size={13} /></button>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </main>
  );
}
