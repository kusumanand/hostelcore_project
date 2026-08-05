"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { LogIn, LogOut, Users, ListChecks } from "lucide-react";
import { MOVEMENT_LOGS, LIVE_OCCUPANCY } from "@/lib/data/security-guard-data";

function CheckInOutTab({ type }: { type: "Check-In" | "Check-Out" }) {
  const [success, setSuccess] = useState(false);
  return (
    <section className="card p-5 max-w-lg">
      <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Student {type}</h3>
      <input placeholder="Student name or room number" className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3" />
      {success && <div className="mb-3"><InlineBanner tone="success" message={`Student ${type.toLowerCase()} recorded`} /></div>}
      <button onClick={() => setSuccess(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition">
        Log {type}
      </button>
    </section>
  );
}

function OccupancyTab() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <StatCard icon={<Users size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Total Residents" value={String(LIVE_OCCUPANCY.totalResidents)} deltaTone="neutral" delta="Registered" />
      <StatCard icon={<LogIn size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Inside Hostel" value={String(LIVE_OCCUPANCY.insideHostel)} deltaTone="up" delta="Live" />
      <StatCard icon={<LogOut size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Outside" value={String(LIVE_OCCUPANCY.outside)} deltaTone="down" delta="Live" />
    </div>
  );
}

function LogsTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {MOVEMENT_LOGS.map((m) => (
        <div key={m.id} className="p-4 flex items-center gap-3">
          {m.type === "Check-In" ? <LogIn size={16} className="text-emerald-500" /> : <LogOut size={16} className="text-rose-500" />}
          <div className="flex-1">
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{m.student} · {m.room}</p>
            <p className="text-[11px] text-slate-400">{m.type} · {m.time}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

export default function StudentMovementPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Security Guard Portal · Student Movement" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "checkin", label: "Student Check-In", icon: <LogIn size={13} />, content: <CheckInOutTab type="Check-In" /> },
            { id: "checkout", label: "Student Check-Out", icon: <LogOut size={13} />, content: <CheckInOutTab type="Check-Out" /> },
            { id: "occupancy", label: "Live Occupancy", icon: <Users size={13} />, content: <OccupancyTab /> },
            { id: "logs", label: "Entry / Exit Logs", icon: <ListChecks size={13} />, content: <LogsTab /> },
          ]}
        />
      )}
    </main>
  );
}
