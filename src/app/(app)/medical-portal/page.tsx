"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import {
  Users, Siren, CalendarClock, Pill, AlertTriangle, Stethoscope,
  ClipboardPlus, FileText, Syringe, MessageCircle, ArrowRight,
} from "lucide-react";
import { MEDICAL_OVERVIEW, TODAYS_PATIENTS, EMERGENCY_CASES, MEDICAL_ALERTS } from "@/lib/data/medical-officer-data";

const QUICK_ACTIONS = [
  { label: "Schedule Appointment", href: "/medical-portal/appointments", icon: <CalendarClock size={16} /> },
  { label: "New Prescription", href: "/medical-portal/treatments", icon: <ClipboardPlus size={16} /> },
  { label: "Student Search", href: "/medical-portal/records", icon: <Users size={16} /> },
  { label: "Add Medicine", href: "/medical-portal/inventory", icon: <Pill size={16} /> },
  { label: "Issue Certificate", href: "/medical-portal/certificates", icon: <FileText size={16} /> },
  { label: "Vaccination Drive", href: "/medical-portal/campaigns", icon: <Syringe size={16} /> },
];

const STATUS_CLASS: Record<string, string> = {
  Waiting: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  "In Consultation": "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300",
  Done: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
};

export default function MedicalPortalDashboard() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Medical Officer Portal · Medical Overview" />
      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard icon={<Users size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Today's Patients" value={String(MEDICAL_OVERVIEW.todayPatients)} deltaTone="neutral" delta="Scheduled + walk-ins" />
            <StatCard icon={<Siren size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Emergency Cases" value={String(MEDICAL_OVERVIEW.emergencyCases)} deltaTone="down" delta="Active now" />
            <StatCard icon={<CalendarClock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending Appointments" value={String(MEDICAL_OVERVIEW.pendingAppointments)} deltaTone="neutral" delta="This week" />
            <StatCard icon={<Pill size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Low Stock Medicines" value={String(MEDICAL_OVERVIEW.lowStockMedicines)} deltaTone="down" delta="Below threshold" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Today's Patients</h3>
                <Link href="/medical-portal/appointments" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1">View all <ArrowRight size={11} /></Link>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {TODAYS_PATIENTS.map((p) => (
                  <div key={p.id} className="p-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100">{p.name} <span className="text-slate-400 font-normal">· {p.room}</span></p>
                      <p className="text-[11px] text-slate-400">{p.time} · {p.complaint}</p>
                    </div>
                    <span className={`text-[10.5px] font-semibold px-2 py-1 rounded-full shrink-0 ${STATUS_CLASS[p.status]}`}>{p.status}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Emergency Cases</h3>
                <Link href="/medical-portal/emergency" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1">View all <ArrowRight size={11} /></Link>
              </div>
              {EMERGENCY_CASES.length === 0 ? (
                <p className="p-4 text-[12px] text-slate-400">No active emergencies</p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-navy-700">
                  {EMERGENCY_CASES.map((e) => (
                    <div key={e.id} className="p-3.5 flex items-center gap-3">
                      <Siren size={16} className="text-rose-500 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100">{e.student} · {e.room}</p>
                        <p className="text-[11px] text-slate-400">{e.type} · {e.time}</p>
                      </div>
                      <span className="text-[10.5px] font-semibold px-2 py-1 rounded-full bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300 shrink-0">{e.status}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          <section className="card p-4">
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><AlertTriangle size={15} /> Medical Alerts</h3>
            <div className="space-y-2">
              {MEDICAL_ALERTS.map((a) => (
                <div key={a.id} className={`text-[12px] px-3 py-2.5 rounded-lg ${a.severity === "warning" ? "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300" : "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300"}`}>
                  {a.text}
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {QUICK_ACTIONS.map((a) => (
                <Link key={a.label} href={a.href} className="card flex flex-col items-center justify-center gap-1.5 p-3 text-center hover:border-gold/50 hover:shadow-sm transition-all">
                  <div className="w-8 h-8 rounded-lg bg-gold/10 text-gold-dark dark:text-gold flex items-center justify-center">{a.icon}</div>
                  <span className="text-[10.5px] font-medium text-slate-600 dark:text-slate-300 leading-tight">{a.label}</span>
                </Link>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
