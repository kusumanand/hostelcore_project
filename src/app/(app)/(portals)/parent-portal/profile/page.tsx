"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import ProfileField from "@/components/ui/ProfileField";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { WARD, HEALTH_PROFILE } from "@/lib/data/parent-portal-data";
import { RESIDENTS } from "@/lib/data/residents-data";

export default function StudentProfilePage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const resident = RESIDENTS.find((r) => r.id === WARD.id) ?? RESIDENTS[0];

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Parent Portal · Student Profile" />

      {loading ? (
        <PageSkeleton rows={6} />
      ) : (
        <section className="card p-6">
          <div className="flex items-center gap-4 border-b border-slate-100 dark:border-navy-700 pb-5">
            <div className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center text-navy-950 font-bold text-lg">
              {WARD.photoInitials}
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">{WARD.name}</h2>
              <p className="text-[13px] text-slate-500 dark:text-slate-400">{WARD.course}</p>
              <p className="text-[12px] text-slate-400 mt-0.5">Resident ID · {WARD.id}</p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <ProfileField label="Room" value={WARD.room} />
            <ProfileField label="Admitted On" value={WARD.admittedOn} />
            <ProfileField label="Blood Group" value={HEALTH_PROFILE.bloodGroup} />
            <ProfileField label="Contact Number" value={resident.phone} />
            <ProfileField label="Email" value={resident.email} />
            <ProfileField label="Fee Status" value={resident.feeStatus} />
            <ProfileField label="Guardian" value={resident.guardian} />
            <ProfileField label="Guardian Phone" value={resident.guardianPhone} />
            <ProfileField label="Emergency Contact" value={HEALTH_PROFILE.emergencyContact} />
          </div>
        </section>
      )}
    </main>
  );
}
