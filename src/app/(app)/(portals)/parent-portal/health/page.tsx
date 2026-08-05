"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import ProfileField from "@/components/ui/ProfileField";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import { HeartPulse, Syringe, Stethoscope, Ambulance } from "lucide-react";
import { HEALTH_RECORDS, HEALTH_PROFILE, type HealthRecord } from "@/lib/data/parent-portal-data";

const TYPE_ICON: Record<HealthRecord["type"], JSX.Element> = {
  "Clinic Visit": <Stethoscope size={16} />,
  Vaccination: <Syringe size={16} />,
  Emergency: <Ambulance size={16} />,
  Checkup: <HeartPulse size={16} />,
};

export default function HealthRecordsPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Parent Portal · Health Records" />

      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <section className="card p-5">
            <h2 className="font-semibold text-slate-800 dark:text-white mb-4">Health Profile</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <ProfileField label="Blood Group" value={HEALTH_PROFILE.bloodGroup} />
              <ProfileField label="Known Allergies" value={HEALTH_PROFILE.allergies} />
              <ProfileField label="Existing Conditions" value={HEALTH_PROFILE.conditions} />
              <ProfileField label="Emergency Contact" value={HEALTH_PROFILE.emergencyContact} />
            </div>
          </section>

          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700">
              <h2 className="font-semibold text-slate-800 dark:text-white">Medical History</h2>
            </div>
            {HEALTH_RECORDS.length === 0 ? (
              <div className="p-6">
                <EmptyState icon={<HeartPulse size={20} />} title="No medical records" description="Clinic visits, vaccinations and checkups will be listed here." />
              </div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {HEALTH_RECORDS.map((r) => (
                  <div key={r.id} className="p-4 flex gap-3">
                    <div className="w-9 h-9 rounded-lg bg-sky-50 dark:bg-sky-500/10 flex items-center justify-center shrink-0 text-sky-500">
                      {TYPE_ICON[r.type]}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{r.type} · {r.date}</p>
                      <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">{r.notes}</p>
                      {r.medicine && <p className="text-[11px] text-slate-400 mt-1">Prescribed: {r.medicine}</p>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}
