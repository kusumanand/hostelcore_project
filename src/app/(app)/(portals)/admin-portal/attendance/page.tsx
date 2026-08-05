"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Users, UserCheck, PlusCircle, X, CalendarClock, UserPlus } from "lucide-react";
import { STUDENT_ATTENDANCE_TREND, EMPLOYEE_ATTENDANCE } from "@/lib/data/admin-portal-data";

const inputClass =
  "w-full h-10 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 px-3 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition";
const labelClass = "text-[12.5px] font-medium text-slate-600 dark:text-slate-300 mb-1.5 block";

function StudentAttendanceTab() {
  return (
    <div className="card p-4">
      <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">Weekly Student Attendance</h3>
      <div className="min-h-[240px]">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={STUDENT_ATTENDANCE_TREND} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
            <Bar dataKey="pct" fill="#0D9488" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function EmployeeAttendanceTab() {
  const [showForm, setShowForm] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    staffName: "", date: "", checkIn: "", checkOut: "", status: "Present", shift: "Morning",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.staffName.trim()) return;
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
    setShowForm(false);
    setForm({ staffName: "", date: "", checkIn: "", checkOut: "", status: "Present", shift: "Morning" });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={<UserCheck size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Present" value={String(EMPLOYEE_ATTENDANCE.present)} deltaTone="up" delta="Today" />
        <StatCard icon={<Users size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Absent" value={String(EMPLOYEE_ATTENDANCE.absent)} deltaTone="down" delta="Today" />
        <StatCard icon={<Users size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Late" value={String(EMPLOYEE_ATTENDANCE.late)} deltaTone="down" delta="Today" />
      </div>

      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
          <h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><CalendarClock size={14} /> Mark Attendance & Assign Shift</h3>
          <button onClick={() => setShowForm(!showForm)} className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition">
            {showForm ? <X size={14} /> : <PlusCircle size={14} />} {showForm ? "Close" : "Mark Attendance"}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="p-5 border-b border-slate-100 dark:border-navy-700">
            <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2"><UserPlus size={15} className="text-gold" /> Record Attendance & Shift</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>Staff Name *</label>
                <input className={inputClass} value={form.staffName} onChange={(e) => setForm({...form, staffName: e.target.value})} placeholder="e.g. Vikram Sharma" required />
              </div>
              <div>
                <label className={labelClass}>Date</label>
                <input type="date" className={inputClass} value={form.date} onChange={(e) => setForm({...form, date: e.target.value})} />
              </div>
              <div>
                <label className={labelClass}>Status</label>
                <select className={inputClass} value={form.status} onChange={(e) => setForm({...form, status: e.target.value})}>
                  <option>Present</option>
                  <option>Absent</option>
                  <option>Half Day</option>
                  <option>Leave</option>
                  <option>Late</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Shift</label>
                <select className={inputClass} value={form.shift} onChange={(e) => setForm({...form, shift: e.target.value})}>
                  <option>Morning</option>
                  <option>Evening</option>
                  <option>Night</option>
                  <option>General</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Check In</label>
                <input type="time" className={inputClass} value={form.checkIn} onChange={(e) => setForm({...form, checkIn: e.target.value})} />
              </div>
              <div>
                <label className={labelClass}>Check Out</label>
                <input type="time" className={inputClass} value={form.checkOut} onChange={(e) => setForm({...form, checkOut: e.target.value})} />
              </div>
            </div>
            {success && <div className="mt-3"><InlineBanner tone="success" message="Attendance recorded successfully" /></div>}
            <div className="flex items-center justify-end gap-3 mt-4">
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">Cancel</button>
              <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition flex items-center gap-2">
                <CalendarClock size={14} /> Save Attendance
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}

export default function AdminAttendancePage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Admin Portal · Attendance Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "student", label: "Student Attendance", icon: <Users size={13} />, content: <StudentAttendanceTab /> },
            { id: "employee", label: "Employee Attendance", icon: <UserCheck size={13} />, content: <EmployeeAttendanceTab /> },
          ]}
        />
      )}
    </main>
  );
}