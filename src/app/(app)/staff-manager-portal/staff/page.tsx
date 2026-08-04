"use client";

import { useEffect, useMemo, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import { Search, Users, Building2 } from "lucide-react";
import { STAFF_DIRECTORY, DEPARTMENT_COUNTS, type StaffMember } from "@/lib/data/staff-manager-data";

const STATUS_CLASS: Record<StaffMember["status"], string> = {
  Available: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "On Duty": "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300",
  "Off Duty": "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400",
  "On Leave": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
};

function DirectoryTab() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => STAFF_DIRECTORY.filter((s) => s.name.toLowerCase().includes(query.toLowerCase())), [query]);
  return (
    <section className="card overflow-x-auto">
      <div className="p-4 border-b border-slate-100 dark:border-navy-700">
        <div className="relative max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search staff…" className="w-full pl-8 pr-3 py-2 text-[12.5px] rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
      </div>
      <table className="w-full text-[12px] min-w-[600px]">
        <thead>
          <tr className="text-left text-slate-400 border-b border-slate-100 dark:border-navy-700">
            <th className="p-3 font-medium">Name</th><th className="p-3 font-medium">Department</th><th className="p-3 font-medium">Designation</th><th className="p-3 font-medium">Phone</th><th className="p-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-navy-700">
          {filtered.map((s) => (
            <tr key={s.id}>
              <td className="p-3 font-semibold text-slate-700 dark:text-slate-100">{s.name}</td>
              <td className="p-3 text-slate-500 dark:text-slate-400">{s.department}</td>
              <td className="p-3 text-slate-500 dark:text-slate-400">{s.designation}</td>
              <td className="p-3 text-slate-500 dark:text-slate-400">{s.phone}</td>
              <td className="p-3"><span className={`text-[11px] font-semibold px-2 py-1 rounded-full ${STATUS_CLASS[s.status]}`}>{s.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function DepartmentsTab() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {DEPARTMENT_COUNTS.map((d) => (
        <div key={d.department} className="card p-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-navy-700 flex items-center justify-center text-slate-500"><Building2 size={16} /></div>
          <div>
            <p className="text-[12.5px] font-semibold text-slate-700 dark:text-slate-100">{d.department}</p>
            <p className="text-[11px] text-slate-400">{d.count} staff</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function StaffManagementPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Staff Manager Portal · Staff Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "directory", label: "Staff Directory", icon: <Users size={13} />, content: <DirectoryTab /> },
            { id: "departments", label: "Department Management", icon: <Building2 size={13} />, content: <DepartmentsTab /> },
          ]}
        />
      )}
    </main>
  );
}
