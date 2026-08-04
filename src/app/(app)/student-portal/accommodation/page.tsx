"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import ProfileField from "@/components/ui/ProfileField";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { DoorOpen, Repeat, Sparkles, Users } from "lucide-react";
import {
  HOSTEL_INFO, ROOMMATES, ROOM_TRANSFER_HISTORY, CLEANING_SCHEDULE, CLEANING_HISTORY,
} from "@/lib/data/student-portal-data";

function RoomDetailsTab() {
  return (
    <div className="space-y-4">
      <section className="card p-5">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Room Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <ProfileField label="Hostel" value={HOSTEL_INFO.hostel} />
          <ProfileField label="Building" value={HOSTEL_INFO.building} />
          <ProfileField label="Floor" value={HOSTEL_INFO.floor} />
          <ProfileField label="Room Number" value={HOSTEL_INFO.room} />
          <ProfileField label="Bed Number" value={HOSTEL_INFO.bed} />
          <ProfileField label="Room Type" value={HOSTEL_INFO.roomType} />
          <ProfileField label="Warden" value={HOSTEL_INFO.warden} />
          <ProfileField label="Warden Contact" value={HOSTEL_INFO.wardenPhone} />
        </div>
      </section>
      <section className="card p-5">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2">
          <Users size={14} /> Roommates
        </h3>
        {ROOMMATES.length === 0 ? (
          <EmptyState icon={<Users size={20} />} title="No roommates" description="You currently have a room to yourself." />
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-navy-700">
            {ROOMMATES.map((r) => (
              <div key={r.id} className="py-3 flex items-center justify-between">
                <div>
                  <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{r.name}</p>
                  <p className="text-[11px] text-slate-400">{r.course}</p>
                </div>
                <span className="text-[11px] font-medium text-slate-500">{r.bed}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function RoomTransferTab() {
  const [submitted, setSubmitted] = useState(false);
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!reason.trim()) return setError("Please provide a reason for the transfer request.");
    setError("");
    setSubmitted(true);
  };

  return (
    <div className="space-y-4">
      <section className="card p-5 max-w-lg">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Apply for Room Change</h3>
        <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Reason for transfer</label>
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          rows={3}
          className="w-full mt-1 mb-3 text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30"
          placeholder="e.g. Prefer a quieter block for exam preparation"
        />
        {error && <div className="mb-3"><InlineBanner tone="error" message={error} /></div>}
        {submitted && <div className="mb-3"><InlineBanner tone="success" message="Transfer request submitted for warden approval" /></div>}
        <button onClick={handleSubmit} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
          <Repeat size={14} /> Submit Request
        </button>
      </section>

      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700">
          <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Transfer History</h3>
        </div>
        {ROOM_TRANSFER_HISTORY.length === 0 ? (
          <div className="p-6"><EmptyState icon={<Repeat size={20} />} title="No transfer history" description="Your past room transfer requests will appear here." /></div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-navy-700">
            {ROOM_TRANSFER_HISTORY.map((t) => (
              <div key={t.id} className="p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{t.requestedRoom}</p>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400">{t.reason}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Applied {t.appliedOn}</p>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300 shrink-0">
                  {t.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function CleaningScheduleTab() {
  return (
    <div className="space-y-4">
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700">
          <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Upcoming Cleaning</h3>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {CLEANING_SCHEDULE.map((c) => (
            <div key={c.area} className="p-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-teal-50 dark:bg-teal-500/10 flex items-center justify-center text-teal-600 shrink-0">
                <Sparkles size={16} />
              </div>
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{c.area}</p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">{c.day} · {c.time}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700">
          <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Cleaning History</h3>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {CLEANING_HISTORY.map((c, i) => (
            <div key={i} className="p-4 flex items-center justify-between">
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{c.area}</p>
                <p className="text-[11px] text-slate-400">{c.date}</p>
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                {c.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function AccommodationPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Student Portal · Accommodation" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "room", label: "Room Details", icon: <DoorOpen size={13} />, content: <RoomDetailsTab /> },
            { id: "transfer", label: "Room Transfer", icon: <Repeat size={13} />, content: <RoomTransferTab /> },
            { id: "cleaning", label: "Cleaning Schedule", icon: <Sparkles size={13} />, content: <CleaningScheduleTab /> },
          ]}
        />
      )}
    </main>
  );
}
