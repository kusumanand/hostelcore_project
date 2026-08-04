"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import ProfileField from "@/components/ui/ProfileField";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { HeartPulse, Siren, Stethoscope, Syringe, Ambulance, Phone, MapPin, ShieldAlert } from "lucide-react";
import { HEALTH_PROFILE, HEALTH_RECORDS, SOS_HISTORY, EMERGENCY_CONTACTS, type HealthRecord } from "@/lib/data/student-portal-data";

const TYPE_ICON: Record<HealthRecord["type"], JSX.Element> = {
  "Clinic Visit": <Stethoscope size={16} />,
  Vaccination: <Syringe size={16} />,
  Emergency: <Ambulance size={16} />,
  Checkup: <HeartPulse size={16} />,
};

function MedicalRecordsTab() {
  return (
    <div className="space-y-4">
      <section className="card p-5">
        <h3 className="font-semibold text-slate-800 dark:text-white text-[13px] mb-3">Medical History Overview</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <ProfileField label="Blood Group" value={HEALTH_PROFILE.bloodGroup} />
          <ProfileField label="Allergies" value={HEALTH_PROFILE.allergies} />
          <ProfileField label="Medications" value={HEALTH_PROFILE.medications} />
          <ProfileField label="Emergency Contact" value={HEALTH_PROFILE.emergencyContact} />
        </div>
      </section>
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Medical Visits</h3></div>
        {HEALTH_RECORDS.length === 0 ? (
          <div className="p-6"><EmptyState icon={<HeartPulse size={20} />} title="No medical records" description="Clinic visits and vaccinations will appear here." /></div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-navy-700">
            {HEALTH_RECORDS.map((r) => (
              <div key={r.id} className="p-4 flex gap-3">
                <div className="w-9 h-9 rounded-lg bg-sky-50 dark:bg-sky-500/10 flex items-center justify-center text-sky-500 shrink-0">{TYPE_ICON[r.type]}</div>
                <div>
                  <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{r.type} · {r.date}</p>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">{r.notes}</p>
                  {r.medicine && <p className="text-[11px] text-slate-400 mt-1">Prescribed: {r.medicine}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function EmergencyTab() {
  const [sosSent, setSosSent] = useState(false);

  return (
    <div className="space-y-4">
      <section className="card p-6 flex flex-col items-center text-center gap-3 border-2 border-rose-200 dark:border-rose-500/30">
        <button
          onClick={() => setSosSent(true)}
          className="w-24 h-24 rounded-full bg-rose-500 hover:bg-rose-600 active:scale-95 transition text-white flex flex-col items-center justify-center gap-1 shadow-lg shadow-rose-500/30"
        >
          <Siren size={28} />
          <span className="text-[11px] font-bold">SOS</span>
        </button>
        <p className="text-[12px] text-slate-500 dark:text-slate-400 max-w-xs">One-tap SOS alert notifies security, warden, and medical officer immediately with your live location</p>
        {sosSent && <InlineBanner tone="success" message="SOS alert sent to Security, Warden & Medical Officer (demo)" />}
        <div className="w-full max-w-xs h-24 rounded-lg border-2 border-dashed border-slate-300 dark:border-navy-700 flex items-center justify-center text-slate-400 gap-2 text-[11px] mt-2">
          <MapPin size={16} /> Live location placeholder
        </div>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <section className="card p-5">
          <h3 className="font-semibold text-slate-800 dark:text-white text-[13px] mb-3 flex items-center gap-2"><Ambulance size={15} /> Medical Emergency Request</h3>
          <div className="space-y-2">
            <button className="w-full text-left text-[12px] font-medium px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 hover:border-gold/50 transition flex items-center gap-2">
              <Ambulance size={14} /> Request Ambulance
            </button>
            <button className="w-full text-left text-[12px] font-medium px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 hover:border-gold/50 transition flex items-center gap-2">
              <ShieldAlert size={14} /> Notify Warden
            </button>
            <button className="w-full text-left text-[12px] font-medium px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 hover:border-gold/50 transition flex items-center gap-2">
              <Stethoscope size={14} /> Notify Medical Officer
            </button>
          </div>
        </section>
        <section className="card p-5">
          <h3 className="font-semibold text-slate-800 dark:text-white text-[13px] mb-3">Emergency Contacts</h3>
          <ul className="space-y-2">
            {EMERGENCY_CONTACTS.map((c) => (
              <li key={c.label} className="flex items-center justify-between text-[12px]">
                <span className="text-slate-500">{c.label}</span>
                <a href={`tel:${c.phone}`} className="font-medium text-slate-700 dark:text-slate-200 flex items-center gap-1 hover:text-gold"><Phone size={11} /> {c.phone}</a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">SOS History</h3></div>
        {SOS_HISTORY.length === 0 ? (
          <div className="p-6"><EmptyState icon={<Siren size={20} />} title="No SOS alerts" description="Past emergency alerts will be listed here." /></div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-navy-700">
            {SOS_HISTORY.map((s) => (
              <div key={s.id} className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{s.type} · {s.date}</p>
                  <p className="text-[11px] text-slate-400">{s.notes}</p>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">{s.status}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default function HealthPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Student Portal · Health & Emergency" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "records", label: "Medical Records", icon: <HeartPulse size={13} />, content: <MedicalRecordsTab /> },
            { id: "emergency", label: "Emergency / SOS", icon: <Siren size={13} />, content: <EmergencyTab /> },
          ]}
        />
      )}
    </main>
  );
}
