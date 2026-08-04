"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { Route, MapPin, History, ListChecks, Plus, X } from "lucide-react";
import { PATROL_SCHEDULE, PATROL_HISTORY, SHIFT_TASKS } from "@/lib/data/security-guard-data";

const inputClass =
  "w-full h-10 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 px-3 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition";
const labelClass = "text-[12.5px] font-medium text-slate-600 dark:text-slate-300 mb-1.5 block";

interface PatrolEntry {
  time: string;
  checkpoint: string;
  guard: string;
}

interface ShiftTask {
  id: string;
  task: string;
  done: boolean;
}

function ScheduleTab() {
  const [showForm, setShowForm] = useState(false);
  const [schedule, setSchedule] = useState<PatrolEntry[]>(PATROL_SCHEDULE);
  const [time, setTime] = useState("");
  const [checkpoint, setCheckpoint] = useState("");
  const [guard, setGuard] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!time || !checkpoint.trim() || !guard.trim()) return;
    setSchedule((prev) => [...prev, { time, checkpoint: checkpoint.trim(), guard: guard.trim() }]);
    setTime("");
    setCheckpoint("");
    setGuard("");
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
    setShowForm(false);
  };

  return (
    <div className="space-y-4">
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
          <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Patrol Checkpoints</h3>
          <button
            onClick={() => setShowForm(!showForm)}
            className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition"
          >
            {showForm ? <X size={14} /> : <Plus size={14} />} {showForm ? "Close" : "Add Checkpoint"}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="p-5 border-b border-slate-100 dark:border-navy-700">
            <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4">Add Patrol Checkpoint</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>Time</label>
                <input type="time" className={inputClass} value={time} onChange={(e) => setTime(e.target.value)} required />
              </div>
              <div>
                <label className={labelClass}>Checkpoint</label>
                <input className={inputClass} value={checkpoint} onChange={(e) => setCheckpoint(e.target.value)} placeholder="e.g. Block C – All Floors" required />
              </div>
              <div>
                <label className={labelClass}>Assigned Guard</label>
                <input className={inputClass} value={guard} onChange={(e) => setGuard(e.target.value)} placeholder="e.g. Vikram Singh" required />
              </div>
            </div>
            {success && <div className="mt-3"><InlineBanner tone="success" message="Checkpoint added to patrol schedule" /></div>}
            <div className="flex items-center justify-end gap-3 mt-4">
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">Cancel</button>
              <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition">Add Checkpoint</button>
            </div>
          </form>
        )}

        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {schedule.map((p, i) => (
            <div key={i} className="p-4 flex items-center gap-3">
              <MapPin size={16} className="text-slate-400 shrink-0" />
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{p.checkpoint}</p>
                <p className="text-[11px] text-slate-400">{p.time} · {p.guard}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function HistoryTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {PATROL_HISTORY.map((p, i) => (
        <div key={i} className="p-4 flex items-center justify-between">
          <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{p.checkpoint}</p>
          <div className="text-right">
            <p className="text-[11px] text-slate-400">{p.date}</p>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">{p.status}</span>
          </div>
        </div>
      ))}
    </section>
  );
}

function TasksTab() {
  const [tasks, setTasks] = useState<ShiftTask[]>(SHIFT_TASKS);
  const [showForm, setShowForm] = useState(false);
  const [newTask, setNewTask] = useState("");
  const [success, setSuccess] = useState(false);

  const toggle = (id: string) => setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks((prev) => [...prev, { id: `T-${prev.length + 1}`, task: newTask.trim(), done: false }]);
    setNewTask("");
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
    setShowForm(false);
  };

  return (
    <div className="space-y-4">
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
          <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Shift Tasks</h3>
          <button
            onClick={() => setShowForm(!showForm)}
            className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition"
          >
            {showForm ? <X size={14} /> : <Plus size={14} />} {showForm ? "Close" : "Add Task"}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleAddTask} className="p-5 border-b border-slate-100 dark:border-navy-700">
            <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4">Add Shift Task</h4>
            <div>
              <label className={labelClass}>Task Description</label>
              <input className={inputClass} value={newTask} onChange={(e) => setNewTask(e.target.value)} placeholder="e.g. Verify all gate passes before 8 PM curfew" required />
            </div>
            {success && <div className="mt-3"><InlineBanner tone="success" message="Shift task added" /></div>}
            <div className="flex items-center justify-end gap-3 mt-4">
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">Cancel</button>
              <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition">Add Task</button>
            </div>
          </form>
        )}

        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {tasks.map((t) => (
            <label key={t.id} className="p-4 flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} className="accent-gold w-4 h-4" />
              <span className={`text-[13px] ${t.done ? "line-through text-slate-400" : "text-slate-700 dark:text-slate-100"}`}>{t.task}</span>
            </label>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function PatrolManagementPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Security Guard Portal · Patrol Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "schedule", label: "Patrol Checkpoints", icon: <Route size={13} />, content: <ScheduleTab /> },
            { id: "history", label: "Patrol History", icon: <History size={13} />, content: <HistoryTab /> },
            { id: "tasks", label: "Shift Tasks", icon: <ListChecks size={13} />, content: <TasksTab /> },
          ]}
        />
      )}
    </main>
  );
}