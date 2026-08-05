"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import InlineBanner from "@/components/ui/InlineBanner";
import Tabs from "@/components/ui/Tabs";
import { Briefcase, GitBranch, CalendarClock, PlusCircle } from "lucide-react";
import { JOB_OPENINGS, CANDIDATE_PIPELINE, INTERVIEWS } from "@/lib/data/hr-manager-data";

function OpeningsTab() {
  const [success, setSuccess] = useState(false);
  return (
    <div className="space-y-4">
      <section className="card p-5 max-w-lg">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Create Job Opening</h3>
        <div className="grid grid-cols-2 gap-3 mb-3">
          <input placeholder="Job title" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
          <input type="number" placeholder="Number of openings" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
        {success && <div className="mb-3"><InlineBanner tone="success" message="Job opening created" /></div>}
        <button onClick={() => setSuccess(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
          <PlusCircle size={14} /> Create Opening
        </button>
      </section>
      <section className="card divide-y divide-slate-100 dark:divide-navy-700">
        {JOB_OPENINGS.map((j) => (
          <div key={j.id} className="p-4 flex items-center justify-between">
            <div>
              <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{j.title}</p>
              <p className="text-[12px] text-slate-500 dark:text-slate-400">{j.department} · {j.openings} opening(s) · {j.applicants} applicants</p>
            </div>
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">{j.status}</span>
          </div>
        ))}
      </section>
    </div>
  );
}

function PipelineTab() {
  const STAGES = ["Resume Screening", "Interview Scheduled", "Offer Sent"];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {STAGES.map((stage) => (
        <div key={stage} className="card p-3">
          <h3 className="text-[12.5px] font-semibold text-slate-700 dark:text-slate-100 mb-3">{stage}</h3>
          <div className="space-y-2">
            {CANDIDATE_PIPELINE.filter((c) => c.stage === stage).map((c) => (
              <div key={c.id} className="p-3 rounded-lg border border-slate-100 dark:border-navy-700">
                <p className="text-[12px] font-medium text-slate-700 dark:text-slate-100">{c.name}</p>
                <p className="text-[11px] text-slate-400">{c.position}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function InterviewsTab() {
  return INTERVIEWS.length === 0 ? (
    <EmptyState icon={<CalendarClock size={20} />} title="No interviews scheduled" description="Scheduled interviews will appear here." />
  ) : (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {INTERVIEWS.map((i) => (
        <div key={i.id} className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{i.candidate}</p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">{i.position} · Interviewer: {i.interviewer}</p>
          </div>
          <span className="text-[12px] text-slate-500 dark:text-slate-400">{i.date} · {i.time}</span>
        </div>
      ))}
    </section>
  );
}

export default function RecruitmentPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · HR Manager Portal · Recruitment & Hiring" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "openings", label: "Job Openings", icon: <Briefcase size={13} />, content: <OpeningsTab /> },
            { id: "pipeline", label: "Candidate Pipeline", icon: <GitBranch size={13} />, content: <PipelineTab /> },
            { id: "interviews", label: "Interview Scheduling", icon: <CalendarClock size={13} />, content: <InterviewsTab /> },
          ]}
        />
      )}
    </main>
  );
}
