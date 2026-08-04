"use client";

import { useEffect, useMemo, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import { Search, Users, Activity, UserPlus2 } from "lucide-react";
import { STUDENTS, NEW_ADMISSIONS, type StudentRecord } from "@/lib/data/warden-data";

const STATUS_CLASS: Record<StudentRecord["status"], string> = {
  Active: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "On Leave": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Outside: "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300",
};

function DirectoryTab() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => STUDENTS.filter((s) => s.name.toLowerCase().includes(query.toLowerCase())), [query]);
  return (
    <section className="card overflow-x-auto">
      <div className="p-4 border-b border-slate-100 dark:border-navy-700">
        <div className="relative max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search student…" className="w-full pl-8 pr-3 py-2 text-[12.5px] rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
      </div>
      <table className="w-full text-[12px] min-w-[640px]">
        <thead>
          <tr className="text-left text-slate-400 border-b border-slate-100 dark:border-navy-700">
            <th className="p-3 font-medium">Name</th><th className="p-3 font-medium">Room</th><th className="p-3 font-medium">Course</th><th className="p-3 font-medium">Parent</th><th className="p-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-navy-700">
          {filtered.map((s) => (
            <tr key={s.id}>
              <td className="p-3 font-semibold text-slate-700 dark:text-slate-100">{s.name}</td>
              <td className="p-3 text-slate-500 dark:text-slate-400">{s.room}</td>
              <td className="p-3 text-slate-500 dark:text-slate-400">{s.course}</td>
              <td className="p-3 text-slate-500 dark:text-slate-400">{s.parent} · {s.parentPhone}</td>
              <td className="p-3"><span className={`text-[11px] font-semibold px-2 py-1 rounded-full ${STATUS_CLASS[s.status]}`}>{s.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function MonitoringTab() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {(["Active", "On Leave", "Outside"] as const).map((status) => (
        <div key={status} className="card p-3">
          <h3 className="text-[12.5px] font-semibold text-slate-700 dark:text-slate-100 mb-3 flex items-center gap-2"><Activity size={14} /> {status}</h3>
          <div className="space-y-2">
            {STUDENTS.filter((s) => s.status === status).map((s) => (
              <div key={s.id} className="p-3 rounded-lg border border-slate-100 dark:border-navy-700">
                <p className="text-[12px] font-medium text-slate-700 dark:text-slate-100">{s.name}</p>
                <p className="text-[11px] text-slate-400">{s.room}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function AdmissionsTab() {
  return NEW_ADMISSIONS.length === 0 ? (
    <EmptyState icon={<UserPlus2 size={20} />} title="No new admissions" description="Newly admitted students will appear here." />
  ) : (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {NEW_ADMISSIONS.map((a) => (
        <div key={a.id} className="p-4 flex items-center justify-between">
          <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{a.name}</p>
          <span className="text-[12px] text-slate-500 dark:text-slate-400">{a.room} · Applied {a.appliedOn}</span>
        </div>
      ))}
    </section>
  );
}

export default function StudentManagementPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Warden Portal · Student Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "directory", label: "Student Directory", icon: <Users size={13} />, content: <DirectoryTab /> },
            { id: "monitoring", label: "Student Monitoring", icon: <Activity size={13} />, content: <MonitoringTab /> },
            { id: "admissions", label: "New Admissions", icon: <UserPlus2 size={13} />, content: <AdmissionsTab /> },
          ]}
        />
      )}
    </main>
  );
}
