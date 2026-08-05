"use client";

import { useState, useEffect, useRef } from "react";
import {
  Mic, Volume2, Clock, MessageSquare, Plus, X, Search, Play, Pause,
  Trash2, Loader2, FileAudio, AlertCircle, CheckCircle2, ListFilter,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import EmptyState from "@/components/ui/EmptyState";
import { OPS_VOICE_COMPLAINTS, OPS_TICKETS } from "@/lib/data/ops-complaint-data";

interface VoiceRecord {
  id: string;
  ticketId: string;
  title: string;
  category: string;
  recordedOn: string;
  duration: string;
  status: "Recorded" | "Transcribed" | "Attached";
}

const CATEGORIES = [
  "Room Maintenance", "Electrical Issues", "Plumbing Issues", "Water Supply",
  "Wi-Fi & Internet", "Mess/Food", "Housekeeping", "Laundry", "Security",
  "Medical", "Noise Complaint", "Pest Control", "General Complaint",
];

const STORAGE_KEY = "hostelcore-voice-complaints";

function loadRecords(): VoiceRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const d = localStorage.getItem(STORAGE_KEY);
    if (d) return JSON.parse(d);
  } catch { /* ignore */ }
  return OPS_VOICE_COMPLAINTS.map((v) => ({
    id: v.id,
    ticketId: v.ticketId,
    title: v.title,
    category: v.category,
    recordedOn: v.recordedOn,
    duration: v.duration,
    status: "Attached" as const,
  }));
}

function saveRecords(r: VoiceRecord[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(r));
}

export default function VoiceComplaintPage() {
  const [records, setRecords] = useState<VoiceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("ALL");
  const [showModal, setShowModal] = useState(false);
  const [recording, setRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [formTitle, setFormTitle] = useState("");
  const [formTicketId, setFormTicketId] = useState("");
  const [formCategory, setFormCategory] = useState("General Complaint");
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setRecords(loadRecords());
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!loading) saveRecords(records);
  }, [records, loading]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startRecording = () => {
    setRecording(true);
    setRecordingTime(0);
    timerRef.current = setInterval(() => {
      setRecordingTime((prev) => prev + 1);
    }, 1000);
  };

  const stopRecording = () => {
    setRecording(false);
    if (timerRef.current) clearInterval(timerRef.current);
    setShowModal(true);
  };

  const formatDuration = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) return;
    const newRecord: VoiceRecord = {
      id: `VC-${Date.now().toString(36).toUpperCase()}`,
      ticketId: formTicketId || "Unassigned",
      title: formTitle.trim(),
      category: formCategory,
      recordedOn: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      duration: formatDuration(recordingTime || 15),
      status: "Recorded",
    };
    setRecords((prev) => [newRecord, ...prev]);
    setShowModal(false);
    setFormTitle("");
    setFormTicketId("");
    setFormCategory("General Complaint");
    setRecordingTime(0);
  };

  const handleDelete = (id: string) => {
    if (!confirm("Delete this voice recording?")) return;
    setRecords((prev) => prev.filter((r) => r.id !== id));
  };

  const filtered = records.filter((r) => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!r.title.toLowerCase().includes(q) && !r.ticketId.toLowerCase().includes(q)) return false;
    }
    if (filterCategory !== "ALL" && r.category !== filterCategory) return false;
    return true;
  });

  const totalDuration = records.reduce((sum, r) => {
    const [m, s] = r.duration.split(":").map(Number);
    return sum + m * 60 + s;
  }, 0);

  const attachedCount = records.filter((r) => r.status === "Attached").length;

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Operations · Voice Complaint" />

      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <Mic size={22} className="text-gold" />
            Voice Complaints
          </h1>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Capture spoken issue reports and attach audio evidence to tickets</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gold text-navy-950 text-sm font-semibold hover:bg-gold/90 shadow-lg shadow-gold/20 transition-all"
        >
          <Plus size={16} /> New Recording
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<FileAudio size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Total Recordings" value={String(records.length)} delta="Voice evidence" deltaTone="neutral" />
        <StatCard icon={<Volume2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Attached to Tickets" value={String(attachedCount)} delta="Linked records" deltaTone="up" />
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Total Duration" value={`${Math.floor(totalDuration / 60)}m ${totalDuration % 60}s`} delta="Recorded audio" deltaTone="neutral" />
        <StatCard icon={<MessageSquare size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="Tickets w/ Audio" value={String(OPS_TICKETS.filter((t) => t.voiceCount > 0).length)} delta="Better context" deltaTone="neutral" />
      </div>

      {/* Recording Panel */}
      <section className="card p-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Quick Voice Capture</h3>
            <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1">Record a complaint directly from the front desk or service team</p>
          </div>
          <div className="flex items-center gap-3">
            {recording ? (
              <>
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-sm font-mono text-red-600 dark:text-red-400">{formatDuration(recordingTime)}</span>
                </div>
                <button
                  onClick={stopRecording}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-all"
                >
                  <X size={16} /> Stop & Save
                </button>
              </>
            ) : (
              <button
                onClick={startRecording}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 shadow-lg shadow-red-500/20 transition-all"
              >
                <Mic size={16} /> Start Recording
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Filters */}
      <div className="card p-4 space-y-3">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search recordings..."
              className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
            />
          </div>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="h-9 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-xs focus:outline-none focus:ring-2 focus:ring-gold/50"
          >
            <option value="ALL">All Categories</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Loader2 size={24} className="animate-spin text-gold" /></div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Mic size={22} />}
          title="No voice recordings found"
          description="No recordings match the current filters. Start a new recording to capture a complaint."
          action={<button onClick={() => setShowModal(true)} className="mt-2 px-4 py-2 rounded-xl bg-gold text-navy-950 text-sm font-semibold hover:bg-gold/90 transition-all"><Plus size={14} className="inline mr-1" /> New Recording</button>}
        />
      ) : (
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Voice Recordings</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filtered.length} of {records.length} recordings</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left">
              <thead className="bg-slate-50 dark:bg-navy-800/70">
                <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <th className="px-4 py-3 font-semibold">Recording</th>
                  <th className="px-4 py-3 font-semibold">Ticket</th>
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">Duration</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Recorded On</th>
                  <th className="px-4 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                {filtered.map((r) => (
                  <tr key={r.id} className="text-[12px] text-slate-600 dark:text-slate-300 hover:bg-gold/5 dark:hover:bg-navy-700/30 transition">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-violet-50 dark:bg-violet-500/10 flex items-center justify-center shrink-0 text-violet-500">
                          <FileAudio size={14} />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-700 dark:text-slate-100 truncate max-w-[220px]">{r.title}</p>
                          <p className="text-[11px] font-mono text-slate-400">{r.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-[11px] text-slate-500 bg-slate-50 dark:bg-navy-700 px-2 py-0.5 rounded">{r.ticketId}</span>
                    </td>
                    <td className="px-4 py-3 text-slate-500">{r.category}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setPlayingId(playingId === r.id ? null : r.id)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center bg-slate-100 dark:bg-navy-700 text-slate-500 hover:text-gold hover:bg-gold/10 transition-all"
                        >
                          {playingId === r.id ? <Pause size={12} /> : <Play size={12} />}
                        </button>
                        <span className="font-mono text-[11px] text-slate-500">{r.duration}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${
                        r.status === "Attached"
                          ? "bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400"
                          : r.status === "Transcribed"
                          ? "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400"
                          : "bg-yellow-50 dark:bg-yellow-500/10 text-yellow-600 dark:text-yellow-400"
                      }`}>
                        {r.status === "Attached" ? <CheckCircle2 size={10} /> : r.status === "Transcribed" ? <MessageSquare size={10} /> : <AlertCircle size={10} />}
                        {r.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-500">{r.recordedOn}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1 justify-end">
                        <button
                          onClick={() => setPlayingId(playingId === r.id ? null : r.id)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all"
                        >
                          {playingId === r.id ? <Pause size={14} /> : <Play size={14} />}
                        </button>
                        <button
                          onClick={() => handleDelete(r.id)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Create Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-white dark:bg-navy-900 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-navy-700/60">
              <h3 className="text-[15px] font-bold text-slate-800 dark:text-white">Save Voice Recording</h3>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-700"><X size={16} /></button>
            </div>
            <form onSubmit={handleSave} className="p-5 space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20">
                <div className="w-10 h-10 rounded-full bg-violet-500 flex items-center justify-center text-white">
                  <Mic size={18} />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-violet-700 dark:text-violet-300">Recording captured</p>
                  <p className="text-[11px] text-violet-500">Duration: {formatDuration(recordingTime || 15)}</p>
                </div>
              </div>
              <div>
                <label className="block text-[12px] font-medium text-slate-600 mb-1.5">Title <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Brief title of the complaint"
                  required
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-medium text-slate-600 mb-1.5">Ticket ID</label>
                  <input
                    type="text"
                    value={formTicketId}
                    onChange={(e) => setFormTicketId(e.target.value)}
                    placeholder="e.g. TKT-101"
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-slate-600 mb-1.5">Category</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
                  >
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-navy-600 text-sm font-medium hover:bg-slate-50 dark:hover:bg-navy-700 transition-all">Cancel</button>
                <button type="submit" disabled={!formTitle.trim()} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold text-navy-950 text-sm font-semibold hover:bg-gold/90 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-gold/20">
                  <CheckCircle2 size={16} /> Save Recording
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}