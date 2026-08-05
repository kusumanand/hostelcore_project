"use client";

import { useEffect, useMemo, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import ProfileField from "@/components/ui/ProfileField";
import Tabs from "@/components/ui/Tabs";
import { Search, Users, IdCard, PlusCircle, CheckCircle2 } from "lucide-react";
import { EMPLOYEES, type Employee } from "@/lib/data/hr-manager-data";

const STATUS_CLASS: Record<Employee["status"], string> = {
  Active: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "On Leave": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Inactive: "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400",
};

function DirectoryTab({ employees, setEmployees }: { employees: Employee[]; setEmployees: React.Dispatch<React.SetStateAction<Employee[]>> }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Employee | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [success, setSuccess] = useState(false);
  const [employeeForm, setEmployeeForm] = useState<Employee>({ id: "", name: "", department: "", designation: "", status: "Active", joinedOn: "", email: "", phone: "" });

  const filtered = useMemo(() => employees.filter((e) => e.name.toLowerCase().includes(query.toLowerCase())), [employees, query]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!employeeForm.name.trim() || !employeeForm.department.trim()) return;
    setEmployees((prev) => [
      { ...employeeForm, id: `EMP-${prev.length + 1}` },
      ...prev,
    ]);
    setEmployeeForm({ id: "", name: "", department: "", designation: "", status: "Active", joinedOn: "", email: "", phone: "" });
    setShowForm(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
  };

  return (
    <div className="space-y-4">
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-sm flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search employee…" className="w-full pl-8 pr-3 py-2 text-[12.5px] rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
          </div>
          <button onClick={() => setShowForm((prev) => !prev)} className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition shrink-0">
            <PlusCircle size={14} /> {showForm ? "Close Form" : "Add Employee"}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="p-4 border-b border-slate-100 dark:border-navy-700 space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">Full Name</span>
                <input value={employeeForm.name} onChange={(e) => setEmployeeForm({ ...employeeForm, name: e.target.value })} placeholder="e.g. Priya Sharma" className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200" />
              </label>
              <label className="block">
                <span className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">Designation</span>
                <input value={employeeForm.designation} onChange={(e) => setEmployeeForm({ ...employeeForm, designation: e.target.value })} placeholder="e.g. Housekeeping Staff" className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200" />
              </label>
              <label className="block">
                <span className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">Department</span>
                <input value={employeeForm.department} onChange={(e) => setEmployeeForm({ ...employeeForm, department: e.target.value })} placeholder="e.g. Kitchen" className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200" />
              </label>
              <label className="block">
                <span className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">Status</span>
                <select value={employeeForm.status} onChange={(e) => setEmployeeForm({ ...employeeForm, status: e.target.value as Employee["status"] })} className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200">
                  <option>Active</option>
                  <option>On Leave</option>
                  <option>Inactive</option>
                </select>
              </label>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">Joined On</span>
                <input type="date" value={employeeForm.joinedOn} onChange={(e) => setEmployeeForm({ ...employeeForm, joinedOn: e.target.value })} className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200" />
              </label>
              <label className="block">
                <span className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">Phone</span>
                <input value={employeeForm.phone} onChange={(e) => setEmployeeForm({ ...employeeForm, phone: e.target.value })} placeholder="+91 98XXXXXX00" className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200" />
              </label>
            </div>
            <label className="block">
              <span className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">Email</span>
              <input type="email" value={employeeForm.email} onChange={(e) => setEmployeeForm({ ...employeeForm, email: e.target.value })} placeholder="employee@hostelcore.edu" className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200" />
            </label>
            <div className="flex items-center justify-end gap-3">
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition">Cancel</button>
              <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
                <CheckCircle2 size={14} /> Save Employee
              </button>
            </div>
            {success && <p className="text-[12px] text-emerald-600">Employee record added successfully.</p>}
          </form>
        )}

        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {filtered.map((e) => (
            <button key={e.id} onClick={() => setSelected(e)} className="w-full text-left p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-navy-700/40 transition">
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{e.name}</p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">{e.designation} · {e.department}</p>
              </div>
              <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${STATUS_CLASS[e.status]}`}>{e.status}</span>
            </button>
          ))}
        </div>
      </section>

      {selected && (
        <section className="card p-5">
          <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">{selected.name}'s Record</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <ProfileField label="Department" value={selected.department} />
            <ProfileField label="Designation" value={selected.designation} />
            <ProfileField label="Joined On" value={selected.joinedOn} />
            <ProfileField label="Email" value={selected.email} />
            <ProfileField label="Phone" value={selected.phone} />
            <ProfileField label="Status" value={selected.status} />
          </div>
        </section>
      )}
    </div>
  );
}

function EmployeeRecordsTab() {
  return (
    <section className="card p-5">
      <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><IdCard size={15} /> Full Employee Records</h3>
      <p className="text-[12px] text-slate-500 dark:text-slate-400">Select an employee in the Employee Directory tab to view their education, experience, skills, certifications, bank details, emergency contacts, and documents.</p>
    </section>
  );
}

export default function EmployeeManagementPage() {
  const [loading, setLoading] = useState(true);
  const [employees, setEmployees] = useState<Employee[]>(EMPLOYEES);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · HR Manager Portal · Employee Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "directory", label: "Employee Directory", icon: <Users size={13} />, content: <DirectoryTab employees={employees} setEmployees={setEmployees} /> },
            { id: "records", label: "Employee Records", icon: <IdCard size={13} />, content: <EmployeeRecordsTab /> },
          ]}
        />
      )}
    </main>
  );
}
