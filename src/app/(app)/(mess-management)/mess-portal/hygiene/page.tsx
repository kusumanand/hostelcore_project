"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import InlineBanner from "@/components/ui/InlineBanner";
import { ShieldCheck, Thermometer, Bug, FileCheck2, Plus, X } from "lucide-react";
import { HYGIENE_CHECKLIST, TEMPERATURE_LOGS, PEST_CONTROL_SCHEDULE, AUDIT_REPORTS } from "@/lib/data/mess-manager-data";

const inputClass =
  "w-full h-10 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 px-3 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition";
const labelClass = "text-[12.5px] font-medium text-slate-600 dark:text-slate-300 mb-1.5 block";

interface HygieneItem {
  task: string;
  done: boolean;
}

interface TempLog {
  time: string;
  fridge: string;
  freezer: string;
}

interface PestSchedule {
  area: string;
  frequency: string;
  nextDue: string;
}

interface AuditReport {
  id: string;
  date: string;
  score: string;
  inspector: string;
}

export default function HygienePage() {
  const [loading, setLoading] = useState(true);
  const [checklist, setChecklist] = useState<HygieneItem[]>(HYGIENE_CHECKLIST);
  const [showHygieneForm, setShowHygieneForm] = useState(false);
  const [newHygieneTask, setNewHygieneTask] = useState("");
  const [hygieneSuccess, setHygieneSuccess] = useState(false);

  const [tempLogs, setTempLogs] = useState<TempLog[]>(TEMPERATURE_LOGS);
  const [showTempForm, setShowTempForm] = useState(false);
  const [tempTime, setTempTime] = useState("");
  const [fridgeTemp, setFridgeTemp] = useState("");
  const [freezerTemp, setFreezerTemp] = useState("");
  const [tempSuccess, setTempSuccess] = useState(false);

  const [pestSchedules, setPestSchedules] = useState<PestSchedule[]>(PEST_CONTROL_SCHEDULE);
  const [showPestForm, setShowPestForm] = useState(false);
  const [pestArea, setPestArea] = useState("");
  const [pestFrequency, setPestFrequency] = useState("");
  const [pestNextDue, setPestNextDue] = useState("");
  const [pestSuccess, setPestSuccess] = useState(false);

  const [auditReports, setAuditReports] = useState<AuditReport[]>(AUDIT_REPORTS);
  const [showAuditForm, setShowAuditForm] = useState(false);
  const [auditDate, setAuditDate] = useState("");
  const [auditScore, setAuditScore] = useState("");
  const [auditInspector, setAuditInspector] = useState("");
  const [auditSuccess, setAuditSuccess] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const toggle = (i: number) => setChecklist((prev) => prev.map((c, idx) => (idx === i ? { ...c, done: !c.done } : c)));

  const handleAddHygiene = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHygieneTask.trim()) return;
    setChecklist((prev) => [...prev, { task: newHygieneTask.trim(), done: false }]);
    setNewHygieneTask("");
    setHygieneSuccess(true);
    setTimeout(() => setHygieneSuccess(false), 2000);
    setShowHygieneForm(false);
  };

  const handleAddTemp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tempTime || !fridgeTemp || !freezerTemp) return;
    const timeStr = new Date(tempTime).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
    setTempLogs((prev) => [...prev, { time: timeStr, fridge: `${fridgeTemp}°C`, freezer: `${freezerTemp}°C` }]);
    setTempTime("");
    setFridgeTemp("");
    setFreezerTemp("");
    setTempSuccess(true);
    setTimeout(() => setTempSuccess(false), 2000);
    setShowTempForm(false);
  };

  const handleAddPest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pestArea.trim() || !pestFrequency.trim() || !pestNextDue) return;
    setPestSchedules((prev) => [...prev, {
      area: pestArea.trim(),
      frequency: pestFrequency.trim(),
      nextDue: new Date(pestNextDue).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    }]);
    setPestArea("");
    setPestFrequency("");
    setPestNextDue("");
    setPestSuccess(true);
    setTimeout(() => setPestSuccess(false), 2000);
    setShowPestForm(false);
  };

  const handleAddAudit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!auditDate || !auditScore || !auditInspector.trim()) return;
    setAuditReports((prev) => [...prev, {
      id: `AUD-${prev.length + 1}`,
      date: new Date(auditDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      score: auditScore,
      inspector: auditInspector.trim(),
    }]);
    setAuditDate("");
    setAuditScore("");
    setAuditInspector("");
    setAuditSuccess(true);
    setTimeout(() => setAuditSuccess(false), 2000);
    setShowAuditForm(false);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Mess Manager Portal · Hygiene & Quality Control" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
              <h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><ShieldCheck size={14} /> Daily Hygiene & Food Safety Checklist</h3>
              <button
                onClick={() => setShowHygieneForm(!showHygieneForm)}
                className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition"
              >
                {showHygieneForm ? <X size={14} /> : <Plus size={14} />} {showHygieneForm ? "Close" : "Add Task"}
              </button>
            </div>

            {showHygieneForm && (
              <form onSubmit={handleAddHygiene} className="p-5 border-b border-slate-100 dark:border-navy-700">
                <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4">Add Daily Hygiene Task</h4>
                <div>
                  <label className={labelClass}>Task Description</label>
                  <input className={inputClass} value={newHygieneTask} onChange={(e) => setNewHygieneTask(e.target.value)} placeholder="e.g. Sanitize food prep surfaces" required />
                </div>
                {hygieneSuccess && <div className="mt-3"><InlineBanner tone="success" message="Hygiene task added" /></div>}
                <div className="flex items-center justify-end gap-3 mt-4">
                  <button type="button" onClick={() => setShowHygieneForm(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">Cancel</button>
                  <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition">Add Task</button>
                </div>
              </form>
            )}

            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {checklist.map((c, i) => (
                <label key={i} className="p-4 flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" checked={c.done} onChange={() => toggle(i)} className="accent-gold w-4 h-4" />
                  <span className={`text-[13px] ${c.done ? "line-through text-slate-400" : "text-slate-700 dark:text-slate-100"}`}>{c.task}</span>
                </label>
              ))}
            </div>
          </section>

          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
              <h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><Thermometer size={14} /> Temperature Logs</h3>
              <button
                onClick={() => setShowTempForm(!showTempForm)}
                className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition"
              >
                {showTempForm ? <X size={14} /> : <Plus size={14} />} {showTempForm ? "Close" : "Add Log"}
              </button>
            </div>

            {showTempForm && (
              <form onSubmit={handleAddTemp} className="p-5 border-b border-slate-100 dark:border-navy-700">
                <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4">Add Temperature Log</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className={labelClass}>Time</label>
                    <input type="time" className={inputClass} value={tempTime} onChange={(e) => setTempTime(e.target.value)} required />
                  </div>
                  <div>
                    <label className={labelClass}>Fridge (°C)</label>
                    <input type="number" className={inputClass} value={fridgeTemp} onChange={(e) => setFridgeTemp(e.target.value)} placeholder="e.g. 4" required />
                  </div>
                  <div>
                    <label className={labelClass}>Freezer (°C)</label>
                    <input type="number" className={inputClass} value={freezerTemp} onChange={(e) => setFreezerTemp(e.target.value)} placeholder="e.g. -18" required />
                  </div>
                </div>
                {tempSuccess && <div className="mt-3"><InlineBanner tone="success" message="Temperature log added" /></div>}
                <div className="flex items-center justify-end gap-3 mt-4">
                  <button type="button" onClick={() => setShowTempForm(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">Cancel</button>
                  <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition">Add Log</button>
                </div>
              </form>
            )}

            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {tempLogs.map((t, i) => (
                <div key={i} className="p-4 flex items-center justify-between">
                  <span className="text-[12px] text-slate-500 dark:text-slate-400">{t.time}</span>
                  <span className="text-[13px] text-slate-700 dark:text-slate-100">Fridge {t.fridge} · Freezer {t.freezer}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
              <h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><Bug size={14} /> Pest Control Schedule</h3>
              <button
                onClick={() => setShowPestForm(!showPestForm)}
                className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition"
              >
                {showPestForm ? <X size={14} /> : <Plus size={14} />} {showPestForm ? "Close" : "Add Schedule"}
              </button>
            </div>

            {showPestForm && (
              <form onSubmit={handleAddPest} className="p-5 border-b border-slate-100 dark:border-navy-700">
                <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4">Add Pest Control Schedule</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className={labelClass}>Area</label>
                    <input className={inputClass} value={pestArea} onChange={(e) => setPestArea(e.target.value)} placeholder="e.g. Dining Hall" required />
                  </div>
                  <div>
                    <label className={labelClass}>Frequency</label>
                    <input className={inputClass} value={pestFrequency} onChange={(e) => setPestFrequency(e.target.value)} placeholder="e.g. Monthly" required />
                  </div>
                  <div>
                    <label className={labelClass}>Next Due</label>
                    <input type="date" className={inputClass} value={pestNextDue} onChange={(e) => setPestNextDue(e.target.value)} required />
                  </div>
                </div>
                {pestSuccess && <div className="mt-3"><InlineBanner tone="success" message="Pest control schedule added" /></div>}
                <div className="flex items-center justify-end gap-3 mt-4">
                  <button type="button" onClick={() => setShowPestForm(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">Cancel</button>
                  <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition">Add Schedule</button>
                </div>
              </form>
            )}

            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {pestSchedules.map((p, i) => (
                <div key={i} className="p-4">
                  <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{p.area}</p>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400">{p.frequency} · next due {p.nextDue}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
              <h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><FileCheck2 size={14} /> Audit Reports</h3>
              <button
                onClick={() => setShowAuditForm(!showAuditForm)}
                className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition"
              >
                {showAuditForm ? <X size={14} /> : <Plus size={14} />} {showAuditForm ? "Close" : "Add Audit"}
              </button>
            </div>

            {showAuditForm && (
              <form onSubmit={handleAddAudit} className="p-5 border-b border-slate-100 dark:border-navy-700">
                <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4">Add Audit Report</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className={labelClass}>Date</label>
                    <input type="date" className={inputClass} value={auditDate} onChange={(e) => setAuditDate(e.target.value)} required />
                  </div>
                  <div>
                    <label className={labelClass}>Score</label>
                    <input className={inputClass} value={auditScore} onChange={(e) => setAuditScore(e.target.value)} placeholder="e.g. 95/100" required />
                  </div>
                  <div>
                    <label className={labelClass}>Inspector</label>
                    <input className={inputClass} value={auditInspector} onChange={(e) => setAuditInspector(e.target.value)} placeholder="e.g. Municipal Health Dept." required />
                  </div>
                </div>
                {auditSuccess && <div className="mt-3"><InlineBanner tone="success" message="Audit report added" /></div>}
                <div className="flex items-center justify-end gap-3 mt-4">
                  <button type="button" onClick={() => setShowAuditForm(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">Cancel</button>
                  <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition">Add Audit</button>
                </div>
              </form>
            )}

            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {auditReports.map((a) => (
                <div key={a.id} className="p-4">
                  <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{a.date} — Score {a.score}</p>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400">{a.inspector}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </main>
  );
}