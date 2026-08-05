"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import {
  ScanFace,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Camera,
  CameraOff,
  Loader2,
  Search,
  UserPlus,
  Fingerprint,
  Clock,
  History,
  Users,
  ShieldCheck,
  Eye,
  RefreshCw,
  Zap,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import {
  SEC_RESIDENTS,
  initials,
  initialsColor,
  type SecResident,
} from "@/lib/data/security-attendance-data";

// ─── Types ───────────────────────────────────────────────────────────────────
interface FaceMatch {
  resident: SecResident;
  confidence: number;
}

interface FaceLogEntry {
  id: string;
  residentName: string;
  room: string;
  device: string;
  timestamp: string;
  confidence: number;
  status: "matched" | "unmatched";
  direction: "IN" | "OUT";
}

const FACE_DEVICES = ["Face Scanner #1", "Face Scanner #2", "Face ID Terminal A"];

const INITIAL_LOGS: FaceLogEntry[] = [
  { id: "FL-001", residentName: "Aarav Sharma", room: "A-101", device: "Face Scanner #1", timestamp: "07:42 AM", confidence: 98, status: "matched", direction: "IN" },
  { id: "FL-002", residentName: "Ananya Gupta", room: "F-601", device: "Face Scanner #2", timestamp: "07:48 AM", confidence: 99, status: "matched", direction: "IN" },
  { id: "FL-003", residentName: "Vivaan Singh", room: "A-102", device: "Face ID Terminal A", timestamp: "08:09 AM", confidence: 95, status: "matched", direction: "IN" },
  { id: "FL-004", residentName: "Arjun Reddy", room: "C-301", device: "Face Scanner #1", timestamp: "08:26 AM", confidence: 97, status: "matched", direction: "IN" },
  { id: "FL-005", residentName: "Reyansh Joshi", room: "D-401", device: "Face Scanner #2", timestamp: "09:05 AM", confidence: 91, status: "matched", direction: "OUT" },
  { id: "FL-006", residentName: "Krishna Nair", room: "E-501", device: "Face Scanner #1", timestamp: "09:22 AM", confidence: 96, status: "matched", direction: "IN" },
  { id: "FL-007", residentName: "Ishaan Mehta", room: "E-502", device: "Face Scanner #2", timestamp: "09:40 AM", confidence: 93, status: "matched", direction: "OUT" },
  { id: "FL-008", residentName: "Sneha Patel", room: "F-602", device: "Face Scanner #1", timestamp: "10:12 AM", confidence: 90, status: "matched", direction: "OUT" },
  { id: "FL-009", residentName: "Unknown Person", room: "-", device: "Face ID Terminal A", timestamp: "10:38 AM", confidence: 54, status: "unmatched", direction: "IN" },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
function confidenceTone(conf: number) {
  if (conf >= 95) return "text-emerald-600 dark:text-emerald-400";
  if (conf >= 85) return "text-amber-600 dark:text-amber-400";
  return "text-rose-600 dark:text-rose-400";
}

function progressColor(conf: number) {
  if (conf >= 95) return "bg-emerald-500";
  if (conf >= 85) return "bg-amber-500";
  return "bg-rose-500";
}

// ─── Main Component ──────────────────────────────────────────────────────────
export default function FaceAttendancePage() {
  const [logs, setLogs] = useState<FaceLogEntry[]>(INITIAL_LOGS);
  const [cameraOn, setCameraOn] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState<FaceMatch | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showRegister, setShowRegister] = useState(false);

  const enrolled = SEC_RESIDENTS.filter((r) => r.faceEnrolled);
  const notEnrolled = SEC_RESIDENTS.filter((r) => !r.faceEnrolled);

  const handleScan = useCallback(() => {
    if (scanning) return;
    setScanning(true);
    setScanResult(null);
    // Simulate face detection scanning
    setTimeout(() => {
      const pool = [...enrolled];
      // ~85% chance of a successful match
      const shouldMatch = Math.random() > 0.15;
      if (!shouldMatch || pool.length === 0) {
        setScanResult({ resident: pool[Math.floor(Math.random() * pool.length)] ?? enrolled[0], confidence: 45 + Math.floor(Math.random() * 15) });
        setScanning(false);
        setCameraOn(false);
        return;
      }
      const match = pool[Math.floor(Math.random() * pool.length)];
      const confidence = Math.min(99, match.faceConfidence - 2 + Math.floor(Math.random() * 8));
      setScanResult({ resident: match, confidence });
      const now = new Date();
      const entry: FaceLogEntry = {
        id: `FL-${Date.now()}`,
        residentName: match.name,
        room: match.room,
        device: FACE_DEVICES[Math.floor(Math.random() * FACE_DEVICES.length)],
        timestamp: now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
        confidence,
        status: "matched",
        direction: Math.random() > 0.4 ? "IN" : "OUT",
      };
      setLogs((prev) => [entry, ...prev]);
      setScanning(false);
      setCameraOn(false);
    }, 2200);
  }, [scanning, enrolled]);

  useEffect(() => {
    if (!scanning) return;
    // Reset camera when scanning completes
    return;
  }, [scanning]);

  const filteredLogs = useMemo(() => {
    return logs.filter((l) => {
      const matchesQ = !searchQuery || l.residentName.toLowerCase().includes(searchQuery.toLowerCase()) || l.room.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesS = statusFilter === "All" || l.status === statusFilter;
      return matchesQ && matchesS;
    });
  }, [logs, searchQuery, statusFilter]);

  const matchedCount = logs.filter((l) => l.status === "matched").length;
  const unmatchedCount = logs.filter((l) => l.status === "unmatched").length;
  const avgConf = matchedCount > 0 ? Math.round(logs.filter((l) => l.status === "matched").reduce((a, b) => a + b.confidence, 0) / matchedCount) : 0;

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security & Attendance · Face Attendance" />

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Users size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Face Enrolled" value={String(enrolled.length)} delta={`of ${SEC_RESIDENTS.length} residents`} deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Matched Today" value={String(matchedCount)} delta="Recognitions" deltaTone="up" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Unmatched" value={String(unmatchedCount)} delta={unmatchedCount > 0 ? "Needs review" : "All clear"} deltaTone={unmatchedCount > 0 ? "down" : "up"} />
        <StatCard icon={<ShieldCheck size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Avg Confidence" value={`${avgConf}%`} delta="Recognition" deltaTone="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left - Camera / Live recognition */}
        <div className="space-y-4">
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[15px] font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <ScanFace size={18} className="text-gold" /> Live Face Recognition
              </h3>
              <button
                onClick={() => {
                  if (!cameraOn) setCameraOn(true);
                  handleScan();
                }}
                disabled={scanning}
                className="flex items-center gap-2 px-4 py-2 rounded-xl gold-gradient text-navy-950 text-[13px] font-semibold hover:brightness-105 transition disabled:opacity-60"
              >
                {scanning ? <Loader2 size={15} className="animate-spin" /> : cameraOn ? <Camera size={15} /> : <CameraOff size={15} />}
                {scanning ? "Scanning..." : "Start Face Scan"}
              </button>
            </div>

            <div className={`relative rounded-xl border-2 border-dashed transition-all ${cameraOn ? "border-emerald-300 dark:border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-500/5" : "border-slate-300 dark:border-navy-600 bg-slate-50 dark:bg-navy-800/50"}`}>
              <div className="aspect-video flex flex-col items-center justify-center relative overflow-hidden">
                {scanning ? (
                  <>
                    {/* Scanning overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative w-40 h-40">
                        <div className="absolute inset-0 rounded-full border-2 border-emerald-400/60 animate-ping" />
                        <div className="absolute inset-3 rounded-full border-2 border-dashed border-emerald-500/60 animate-spin" />
                        <div className="absolute inset-8 rounded-full bg-emerald-100/70 dark:bg-emerald-500/20 flex items-center justify-center">
                          <ScanFace size={40} className="text-emerald-500 animate-pulse" />
                        </div>
                        {/* Corner brackets */}
                        <div className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-emerald-500 rounded-tl-lg" />
                        <div className="absolute -top-1 -right-1 w-6 h-6 border-t-2 border-r-2 border-emerald-500 rounded-tr-lg" />
                        <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-2 border-l-2 border-emerald-500 rounded-bl-lg" />
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-emerald-500 rounded-br-lg" />
                      </div>
                    </div>
                    <div className="absolute bottom-3 left-0 right-0 text-center">
                      <p className="text-[13px] font-medium text-emerald-600 dark:text-emerald-400 flex items-center justify-center gap-2">
                        <Loader2 size={14} className="animate-spin" /> Detecting face...
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-6">
                    <div className="w-24 h-24 mx-auto rounded-2xl bg-slate-100 dark:bg-navy-700 flex items-center justify-center mb-3">
                      {cameraOn ? <Camera size={40} className="text-emerald-500" /> : <ScanFace size={40} className="text-slate-400" />}
                    </div>
                    <p className="text-[13px] font-medium text-slate-600 dark:text-slate-400">
                      {cameraOn ? "Camera Ready" : "Camera Disabled"}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1">Click "Start Face Scan" to simulate recognition</p>
                  </div>
                )}
              </div>
            </div>

            {/* Recognition result */}
            {scanResult && !scanning && (
              <div className={`mt-4 rounded-xl border p-4 ${scanResult.confidence >= 85 ? "border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/60 dark:bg-emerald-500/5" : "border-rose-200 dark:border-rose-500/30 bg-rose-50/60 dark:bg-rose-500/5"}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${initialsColor(scanResult.resident.name)} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                    {initials(scanResult.resident.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">
                        {scanResult.confidence >= 85 ? scanResult.resident.name : "Unable to Match"}
                      </p>
                      <span className={`text-[13px] font-bold ${confidenceTone(scanResult.confidence)}`}>{scanResult.confidence}%</span>
                    </div>
                    <p className="text-[11px] text-slate-400">{scanResult.resident.room} · {scanResult.resident.course}</p>
                    <div className="mt-2 h-1.5 rounded-full bg-slate-100 dark:bg-navy-700 overflow-hidden">
                      <div className={`h-full rounded-full ${progressColor(scanResult.confidence)}`} style={{ width: `${scanResult.confidence}%` }} />
                    </div>
                    <p className={`mt-2 text-[11px] font-medium flex items-center gap-1 ${scanResult.confidence >= 85 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}>
                      {scanResult.confidence >= 85 ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                      {scanResult.confidence >= 85 ? "Identity verified · Attendance marked" : "Confidence below threshold · Manual verification needed"}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Enrolled faces */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[15px] font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <Users size={18} className="text-gold" /> Enrolled Faces
              </h3>
              <button
                onClick={() => setShowRegister(true)}
                className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-navy-700/60 text-[12px] font-medium text-slate-600 dark:text-slate-300 hover:border-gold/50 hover:text-gold transition"
              >
                <UserPlus size={14} /> Register Face
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {enrolled.map((r) => (
                <div key={r.id} className="rounded-xl border border-slate-200 dark:border-navy-700/60 p-3 flex flex-col items-center text-center gap-2 hover:border-gold/40 transition">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${initialsColor(r.name)} flex items-center justify-center text-white font-bold text-sm`}>
                    {initials(r.name)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold text-slate-700 dark:text-slate-200 truncate">{r.name}</p>
                    <p className="text-[10px] text-slate-400">{r.room}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                    <Fingerprint size={10} /> {r.faceConfidence}% match
                  </span>
                </div>
              ))}
              {notEnrolled.map((r) => (
                <div key={r.id} className="rounded-xl border border-dashed border-slate-200 dark:border-navy-700/60 p-3 flex flex-col items-center text-center gap-2 opacity-60">
                  <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-navy-700 flex items-center justify-center text-slate-400 text-sm font-bold">
                    {initials(r.name)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold text-slate-500 dark:text-slate-400 truncate">{r.name}</p>
                    <p className="text-[10px] text-slate-400">{r.room}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400">
                    Not Enrolled
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right - Logs */}
        <div className="space-y-4">
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[15px] font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <History size={18} className="text-gold" /> Recognition Log
              </h3>
              <div className="flex items-center gap-2">
                <button onClick={() => setLogs((prev) => [INITIAL_LOGS[0], ...prev])} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-navy-700/60 text-[11px] text-slate-500 hover:text-gold transition">
                  <RefreshCw size={12} /> Refresh
                </button>
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="text-[12px] px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-transparent text-slate-600 dark:text-slate-300 outline-none">
                  <option value="All">All</option>
                  <option value="matched">Matched</option>
                  <option value="unmatched">Unmatched</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900 mb-4">
              <Search size={15} className="text-slate-400 shrink-0" />
              <input type="text" placeholder="Search by name or room..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="text-[13px] text-slate-700 dark:text-slate-200 bg-transparent border-none outline-none w-full placeholder:text-slate-400" />
            </div>

            <div className="space-y-1.5 max-h-[500px] overflow-y-auto">
              {filteredLogs.length === 0 ? (
                <div className="text-center py-8 text-slate-400">
                  <Eye size={28} className="mx-auto mb-2 text-slate-300" />
                  <p className="text-[13px]">No recognition logs found.</p>
                </div>
              ) : (
                filteredLogs.map((log) => (
                  <div key={log.id} className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-navy-800/30 transition-colors">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${log.status === "matched" ? initialsColor(log.residentName) : "bg-rose-400"} flex items-center justify-center shrink-0 text-white text-[10px] font-bold`}>
                        {log.status === "matched" ? initials(log.residentName) : "?"}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13px] font-medium text-slate-700 dark:text-slate-200 truncate">{log.residentName}</p>
                        <p className="text-[11px] text-slate-400">{log.room} · {log.device}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] text-slate-400 flex items-center gap-1"><Clock size={11} />{log.timestamp}</span>
                      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${log.status === "matched" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"}`}>
                        {log.status === "matched" ? <CheckCircle2 size={10} /> : <XCircle size={10} />}
                        {log.confidence}%
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="card p-5">
            <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><Zap size={15} className="text-gold" /> Recognition Settings</h3>
            <div className="space-y-2 text-[12px]">
              <div className="flex justify-between"><span className="text-slate-500">Match Threshold</span><span className="font-medium text-slate-700 dark:text-slate-200">85%</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Liveness Detection</span><span className="font-medium text-emerald-600 dark:text-emerald-400">Enabled</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Spoof Prevention</span><span className="font-medium text-slate-700 dark:text-slate-200">Active</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Active Devices</span><span className="font-medium text-slate-700 dark:text-slate-200">{FACE_DEVICES.length}</span></div>
              <div className="border-t border-slate-200 dark:border-navy-700/60 pt-2 mt-2 flex justify-between">
                <span className="text-slate-500">Enrollment Status</span>
                <span className="font-semibold text-slate-800 dark:text-white">{enrolled.length}/{SEC_RESIDENTS.length} enrolled</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Register Face Modal */}
      {showRegister && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Register Face</h3>
              <button onClick={() => setShowRegister(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <XCircle size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase">Select Resident</label>
                <select className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  {notEnrolled.map((r) => <option key={r.id}>{r.name} ({r.room})</option>)}
                </select>
              </div>
              <div className="rounded-xl border-2 border-dashed border-slate-300 dark:border-navy-600 p-6 flex flex-col items-center text-center gap-2">
                <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-navy-700 flex items-center justify-center">
                  <Camera size={26} className="text-slate-400" />
                </div>
                <p className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Capture Face</p>
                <p className="text-[11px] text-slate-400">Place resident in frame and capture from multiple angles</p>
                <button className="mt-1 flex items-center gap-2 px-4 py-2 rounded-xl gold-gradient text-navy-950 text-[12px] font-semibold">
                  <Camera size={14} /> Start Capture
                </button>
              </div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={() => setShowRegister(false)} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                  Save Enrollment
                </button>
                <button onClick={() => setShowRegister(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

