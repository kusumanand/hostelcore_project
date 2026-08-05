"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import InlineBanner from "@/components/ui/InlineBanner";
import { Users, Building2, PlusCircle, X, UserPlus } from "lucide-react";
import { EMPLOYEES, DEPARTMENT_COUNTS } from "@/lib/data/admin-portal-data";

const inputClass =
  "w-full h-10 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 px-3 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition";
const labelClass = "text-[12.5px] font-medium text-slate-600 dark:text-slate-300 mb-1.5 block";

interface Employee {
  id: string;
  name: string;
  designation: string;
  department: string;
  status: string;
}

export default function AdminEmployeesPage() {
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [employees, setEmployees] = useState<Employee[]>(EMPLOYEES);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "", designation: "", department: "Administration", email: "", phone: "", joinDate: "",
  });

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.designation.trim()) return;
    setEmployees(prev => [...prev, {
      id: `EMP-${prev.length + 1}`,
      name: form.name,
      designation: form.designation,
      department: form.department,
      status: "Active",
    }]);
    setForm({ name: "", designation: "", department: "Administration", email: "", phone: "", joinDate: "" });
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
    setShowForm(false);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Admin Portal · Employee Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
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
          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
              <h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><Users size={14} /> Employee Directory</h3>
              <button onClick={() => setShowForm(!showForm)} className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition">
                {showForm ? <X size={14} /> : <PlusCircle size={14} />} {showForm ? "Close" : "Add Staff"}
              </button>
            </div>

            {showForm && (
              <form onSubmit={handleSubmit} className="p-5 border-b border-slate-100 dark:border-navy-700">
                <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2"><UserPlus size={15} className="text-gold" /> Add New Staff Member</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className={labelClass}>Full Name *</label>
                    <input className={inputClass} value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} placeholder="e.g. Rahul Mehta" required />
                  </div>
                  <div>
                    <label className={labelClass}>Designation *</label>
                    <input className={inputClass} value={form.designation} onChange={(e) => setForm({...form, designation: e.target.value})} placeholder="e.g. Warden" required />
                  </div>
                  <div>
                    <label className={labelClass}>Department</label>
                    <select className={inputClass} value={form.department} onChange={(e) => setForm({...form, department: e.target.value})}>
                      <option>Administration</option>
                      <option>Security</option>
                      <option>Housekeeping</option>
                      <option>Maintenance</option>
                      <option>Mess Operations</option>
                      <option>Support Staff</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Email</label>
                    <input type="email" className={inputClass} value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} placeholder="employee@hostelcore.edu" />
                  </div>
                  <div>
                    <label className={labelClass}>Phone</label>
                    <input className={inputClass} value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} placeholder="+91 98XXXXXX00" />
                  </div>
                  <div>
                    <label className={labelClass}>Join Date</label>
                    <input type="date" className={inputClass} value={form.joinDate} onChange={(e) => setForm({...form, joinDate: e.target.value})} />
                  </div>
                </div>
                {success && <div className="mt-3"><InlineBanner tone="success" message="Staff member added successfully" /></div>}
                <div className="flex items-center justify-end gap-3 mt-4">
                  <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">Cancel</button>
                  <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition flex items-center gap-2">
                    <UserPlus size={14} /> Add Staff
                  </button>
                </div>
              </form>
            )}

            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {employees.map((e) => (
                <div key={e.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{e.name}</p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400">{e.designation} · {e.department}</p>
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">{e.status}</span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}