"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { Users, ClipboardList, Sparkles, Wrench, Plus, X } from "lucide-react";
import { KITCHEN_STAFF, PREP_LIST, CLEANING_CHECKLIST, EQUIPMENT_STATUS } from "@/lib/data/mess-manager-data";

const inputClass =
  "w-full h-10 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 px-3 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition";
const labelClass = "text-[12.5px] font-medium text-slate-600 dark:text-slate-300 mb-1.5 block";

interface StaffMember {
  id: string;
  name: string;
  role: string;
  shift: string;
  status: string;
}

interface CleaningItem {
  task: string;
  done: boolean;
}

function StaffTab() {
  const [showForm, setShowForm] = useState(false);
  const [staff, setStaff] = useState<StaffMember[]>(KITCHEN_STAFF);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [shift, setShift] = useState("");
  const [status, setStatus] = useState("On Duty");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !role.trim() || !shift.trim()) return;
    setStaff((prev) => [...prev, { id: `K-${prev.length + 1}`, name: name.trim(), role: role.trim(), shift: shift.trim(), status }]);
    setName("");
    setRole("");
    setShift("");
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
    setShowForm(false);
  };

  return (
    <div className="space-y-4">
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
          <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Kitchen Staff & Shifts</h3>
          <button
            onClick={() => setShowForm(!showForm)}
            className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition"
          >
            {showForm ? <X size={14} /> : <Plus size={14} />} {showForm ? "Close" : "Add Staff"}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="p-5 border-b border-slate-100 dark:border-navy-700">
            <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4">Add Kitchen Staff</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Full Name</label>
                <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ramesh Kumar" required />
              </div>
              <div>
                <label className={labelClass}>Role</label>
                <input className={inputClass} value={role} onChange={(e) => setRole(e.target.value)} placeholder="e.g. Head Cook" required />
              </div>
              <div>
                <label className={labelClass}>Shift</label>
                <input className={inputClass} value={shift} onChange={(e) => setShift(e.target.value)} placeholder="e.g. 6 AM – 3 PM" required />
              </div>
              <div>
                <label className={labelClass}>Status</label>
                <select className={inputClass} value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option>On Duty</option>
                  <option>Off Duty</option>
                  <option>On Leave</option>
                </select>
              </div>
            </div>
            {success && <div className="mt-3"><InlineBanner tone="success" message="Staff member added" /></div>}
            <div className="flex items-center justify-end gap-3 mt-4">
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">Cancel</button>
              <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition">Add Staff</button>
            </div>
          </form>
        )}

        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {staff.map((s) => (
            <div key={s.id} className="p-4 flex items-center justify-between">
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{s.name}</p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">{s.role} · {s.shift}</p>
              </div>
              <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${s.status === "On Duty" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400"}`}>{s.status}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function PrepScheduleTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {PREP_LIST.map((p, i) => (
        <div key={i} className="p-4 flex items-center justify-between">
          <p className="text-[13px] text-slate-700 dark:text-slate-100">{p.item}</p>
          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${p.status === "Completed" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : p.status === "In Progress" ? "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300" : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"}`}>{p.status}</span>
        </div>
      ))}
    </section>
  );
}

function ChecklistsTab() {
  const [checklist, setChecklist] = useState<CleaningItem[]>(CLEANING_CHECKLIST);
  const [showForm, setShowForm] = useState(false);
  const [newTask, setNewTask] = useState("");
  const [success, setSuccess] = useState(false);

  const toggle = (i: number) => setChecklist((prev) => prev.map((c, idx) => (idx === i ? { ...c, done: !c.done } : c)));

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setChecklist((prev) => [...prev, { task: newTask.trim(), done: false }]);
    setNewTask("");
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
    setShowForm(false);
  };

  return (
    <div className="space-y-4">
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
          <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Cleaning & Hygiene Checklist</h3>
          <button
            onClick={() => setShowForm(!showForm)}
            className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition"
          >
            {showForm ? <X size={14} /> : <Plus size={14} />} {showForm ? "Close" : "Add Task"}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleAddTask} className="p-5 border-b border-slate-100 dark:border-navy-700">
            <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4">Add Cleaning Task</h4>
            <div>
              <label className={labelClass}>Task Description</label>
              <input className={inputClass} value={newTask} onChange={(e) => setNewTask(e.target.value)} placeholder="e.g. Sanitize kitchen counters" required />
            </div>
            {success && <div className="mt-3"><InlineBanner tone="success" message="Cleaning task added" /></div>}
            <div className="flex items-center justify-end gap-3 mt-4">
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">Cancel</button>
              <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition">Add Task</button>
            </div>
          </form>
        )}

        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {checklist.map((c, i) => (
            <label key={i} className="p-4 flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={c.done} onChange={() => toggle(i)} className="accent-gold w-4 h-4" />
              <span className={`text-[13px] ${c.done ? "line-through text-slate-400" : "text-slate-700 dark:text-slate-100"}`}>{c.task}</span>
            </label>
          ))}
        </div>
      </section>
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Equipment Checklist</h3></div>
        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {EQUIPMENT_STATUS.map((e, i) => (
            <div key={i} className="p-4 flex items-center justify-between">
              <p className="text-[13px] text-slate-700 dark:text-slate-100">{e.name}</p>
              <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${e.status === "Operational" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"}`}>{e.status}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function KitchenOperationsPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Mess Manager Portal · Kitchen Operations" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "staff", label: "Kitchen Staff & Shifts", icon: <Users size={13} />, content: <StaffTab /> },
            { id: "prep", label: "Preparation & Cooking Schedule", icon: <ClipboardList size={13} />, content: <PrepScheduleTab /> },
            { id: "checklists", label: "Cleaning & Equipment", icon: <Sparkles size={13} />, content: <ChecklistsTab /> },
          ]}
        />
      )}
    </main>
  );
}