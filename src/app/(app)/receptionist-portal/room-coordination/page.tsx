"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { DoorOpen, ClipboardList } from "lucide-react";
import { AVAILABLE_ROOMS, ROOM_ALLOCATION_REQUESTS } from "@/lib/data/receptionist-data";

export default function RoomCoordinationPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Receptionist Portal · Room Coordination" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><DoorOpen size={14} /> Available Rooms</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {AVAILABLE_ROOMS.map((r, i) => (
                <div key={i} className="p-4 flex items-center justify-between">
                  <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">Room {r.room}</p>
                  <span className="text-[12px] text-slate-500 dark:text-slate-400">{r.type} · {r.beds} bed(s) available</span>
                </div>
              ))}
            </div>
          </section>
          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><ClipboardList size={14} /> Room Allocation Requests (coordinate with Warden)</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {ROOM_ALLOCATION_REQUESTS.map((r) => (
                <div key={r.id} className="p-4 flex items-center justify-between">
                  <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{r.student}</p>
                  <span className="text-[12px] text-slate-500 dark:text-slate-400">Prefers {r.preferredType} · {r.status}</span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
