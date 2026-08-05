"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { DoorOpen, Building2 } from "lucide-react";
import { ROOM_OVERVIEW, BUILDINGS } from "@/lib/data/admin-portal-data";

export default function AdminHostelPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Admin Portal · Room & Hostel Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard icon={<DoorOpen size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Occupied Rooms" value={String(ROOM_OVERVIEW.occupied)} deltaTone="neutral" delta="Current" />
            <StatCard icon={<DoorOpen size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Vacant Rooms" value={String(ROOM_OVERVIEW.vacant)} deltaTone="neutral" delta="Available" />
            <StatCard icon={<Building2 size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Rooms" value={String(ROOM_OVERVIEW.total)} deltaTone="neutral" delta="All blocks" />
          </div>
          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Buildings, Floors, Rooms & Beds — Occupancy Dashboard</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {BUILDINGS.map((b, i) => (
                <div key={i} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{b.name}</p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400">{b.floors} floors · {b.rooms} rooms</p>
                  </div>
                  <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{b.occupancy}% occupied</span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
