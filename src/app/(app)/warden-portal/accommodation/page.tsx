"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { DoorOpen, CheckCircle2, Repeat, ClipboardCheck, Check, X } from "lucide-react";
import { ROOM_OVERVIEW, ROOM_TRANSFERS, ROOM_INSPECTIONS, type RoomTransferRequest } from "@/lib/data/warden-data";

function OverviewTab() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <StatCard icon={<DoorOpen size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Occupied Rooms" value={String(ROOM_OVERVIEW.occupied)} deltaTone="neutral" delta="Current" />
      <StatCard icon={<DoorOpen size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Vacant Rooms" value={String(ROOM_OVERVIEW.vacant)} deltaTone="neutral" delta="Available" />
      <StatCard icon={<CheckCircle2 size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Rooms" value={String(ROOM_OVERVIEW.total)} deltaTone="neutral" delta="Block B" />
    </div>
  );
}

function TransfersTab() {
  const [items, setItems] = useState<RoomTransferRequest[]>(ROOM_TRANSFERS);
  const [msg, setMsg] = useState("");
  const act = (id: string, status: RoomTransferRequest["status"]) => {
    setItems((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    setMsg(`Transfer request ${status.toLowerCase()}`);
  };
  return (
    <div>
      {msg && <div className="mb-3"><InlineBanner tone="success" message={msg} /></div>}
      {items.length === 0 ? (
        <EmptyState icon={<Repeat size={20} />} title="No transfer requests" description="Room change requests will appear here." />
      ) : (
        <section className="card divide-y divide-slate-100 dark:divide-navy-700">
          {items.map((r) => (
            <div key={r.id} className="p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{r.student}</p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">{r.currentRoom} → {r.requestedRoom}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{r.reason}</p>
              </div>
              {r.status === "Pending" ? (
                <div className="flex items-center gap-2">
                  <button onClick={() => act(r.id, "Approved")} className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 flex items-center justify-center hover:brightness-95"><Check size={14} /></button>
                  <button onClick={() => act(r.id, "Rejected")} className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-500/10 text-rose-600 flex items-center justify-center hover:brightness-95"><X size={14} /></button>
                </div>
              ) : (
                <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${r.status === "Approved" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"}`}>{r.status}</span>
              )}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

function InspectionTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {ROOM_INSPECTIONS.map((i) => (
        <div key={i.id} className="p-4 flex items-center gap-3">
          <ClipboardCheck size={16} className="text-slate-400" />
          <p className="text-[13px] text-slate-700 dark:text-slate-100">Room {i.room} · {i.date}</p>
          <span className="ml-auto text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">{i.status}</span>
        </div>
      ))}
    </section>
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
      <WelcomeHeader subtitle="HostelCore · Warden Portal · Room & Accommodation Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "overview", label: "Room Overview", icon: <DoorOpen size={13} />, content: <OverviewTab /> },
            { id: "transfers", label: "Room Transfer Requests", icon: <Repeat size={13} />, content: <TransfersTab /> },
            { id: "inspection", label: "Room Inspection", icon: <ClipboardCheck size={13} />, content: <InspectionTab /> },
          ]}
        />
      )}
    </main>
  );
}
