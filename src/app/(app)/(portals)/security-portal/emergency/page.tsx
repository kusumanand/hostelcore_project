"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import InlineBanner from "@/components/ui/InlineBanner";
import { Siren, Ambulance, Flame, ShieldAlert, Phone, Clock, CheckCircle2, Plus, X } from "lucide-react";
import { ACTIVE_EMERGENCIES, EMERGENCY_TIMELINE, EMERGENCY_CONTACTS } from "@/lib/data/security-guard-data";

const ALERT_TYPES = [
  { label: "SOS Alert", icon: <Siren size={16} /> },
  { label: "Medical Emergency", icon: <Ambulance size={16} /> },
  { label: "Fire Alert", icon: <Flame size={16} /> },
  { label: "Panic Alert", icon: <ShieldAlert size={16} /> },
];

const inputClass =
  "w-full h-10 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 px-3 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition";
const labelClass = "text-[12.5px] font-medium text-slate-600 dark:text-slate-300 mb-1.5 block";

interface TimelineEntry {
  label: string;
  time: string;
}

export default function EmergencyManagementPage() {
  const [loading, setLoading] = useState(true);
  const [triggered, setTriggered] = useState<string | null>(null);
  const [showTimelineForm, setShowTimelineForm] = useState(false);
  const [timeline, setTimeline] = useState<TimelineEntry[]>(EMERGENCY_TIMELINE);
  const [timelineLabel, setTimelineLabel] = useState("");
  const [timelineTime, setTimelineTime] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const handleAddTimeline = (e: React.FormEvent) => {
    e.preventDefault();
    if (!timelineLabel.trim() || !timelineTime) return;
    const timeStr = new Date(timelineTime).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
    setTimeline((prev) => [...prev, { label: timelineLabel.trim(), time: `Today, ${timeStr}` }]);
    setTimelineLabel("");
    setTimelineTime("");
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
    setShowTimelineForm(false);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Security Guard Portal · Emergency Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <section className="card p-5">
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Trigger Emergency Alert</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {ALERT_TYPES.map((a) => (
                <button
                  key={a.label}
                  onClick={() => setTriggered(a.label)}
                  className="flex flex-col items-center gap-2 p-4 rounded-lg border-2 border-rose-200 dark:border-rose-500/30 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition text-rose-600"
                >
                  {a.icon}
                  <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-100">{a.label}</span>
                </button>
              ))}
            </div>
            {triggered && <div className="mt-3"><InlineBanner tone="success" message={`${triggered} broadcast to Warden & Medical Officer (demo)`} /></div>}
          </section>

          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Active / Critical Cases</h3></div>
            {ACTIVE_EMERGENCIES.length === 0 ? (
              <div className="p-6"><EmptyState icon={<Siren size={20} />} title="No active emergencies" description="Active SOS and emergency alerts will appear here." /></div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {ACTIVE_EMERGENCIES.map((e) => (
                  <div key={e.id} className="p-4 flex items-center gap-3">
                    <Siren size={16} className="text-rose-500 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{e.student} · {e.room}</p>
                      <p className="text-[12px] text-slate-500 dark:text-slate-400">{e.type} · {e.time}</p>
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300 shrink-0">{e.status}</span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Emergency Timeline</h3>
                <button
                  onClick={() => setShowTimelineForm(!showTimelineForm)}
                  className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition"
                >
                  {showTimelineForm ? <X size={14} /> : <Plus size={14} />} {showTimelineForm ? "Close" : "Update Timeline"}
                </button>
              </div>

              {showTimelineForm && (
                <form onSubmit={handleAddTimeline} className="p-5 border-b border-slate-100 dark:border-navy-700">
                  <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4">Add Timeline Update</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className={labelClass}>Update Description</label>
                      <input className={inputClass} value={timelineLabel} onChange={(e) => setTimelineLabel(e.target.value)} placeholder="e.g. Ambulance arrived at location" required />
                    </div>
                    <div>
                      <label className={labelClass}>Time</label>
                      <input type="time" className={inputClass} value={timelineTime} onChange={(e) => setTimelineTime(e.target.value)} required />
                    </div>
                  </div>
                  {success && <div className="mt-3"><InlineBanner tone="success" message="Timeline updated" /></div>}
                  <div className="flex items-center justify-end gap-3 mt-4">
                    <button type="button" onClick={() => setShowTimelineForm(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">Cancel</button>
                    <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition">Add Update</button>
                  </div>
                </form>
              )}

              <ol className="p-4 space-y-3">
                {timeline.map((t, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[12px] font-medium text-slate-700 dark:text-slate-100">{t.label}</p>
                      <p className="text-[11px] text-slate-400 flex items-center gap-1"><Clock size={10} /> {t.time}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
            <section className="card p-5">
              <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Emergency Contacts</h3>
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
        </>
      )}
    </main>
  );
}