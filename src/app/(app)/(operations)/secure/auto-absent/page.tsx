"use client";

import { useMemo, useState } from "react";
import {
  CalendarX,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  Zap,
  Settings2,
  Bell,
  BellOff,
  Search,
  Eye,
  ToggleLeft,
  ToggleRight,
  UserX,
  ShieldAlert,
  History,
  Timer,
  Moon,
  MessageSquare,
  Phone,
  FileWarning,
  Save,
  RotateCcw,
  MapPin,
  QrCode,
  ScanFace,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import {
  AUTO_ABSENT_RULES,
  AUTO_ABSENT_RECORDS,
  initials,
  initialsColor,
  type AutoAbsentRule,
  type AutoAbsentRecord,
} from "@/lib/data/security-attendance-data";

const logResultStyle: Record<AutoAbsentRecord["status"], string> = {
  Marked: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Overridden: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Pending: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
};

const logResultIcon: Record<AutoAbsentRecord["status"], React.ReactNode> = {
  Marked: <CalendarX size={11} />,
  Overridden: <AlertTriangle size={11} />,
  Pending: <Clock size={11} />,
};

export default function AutoAbsentPage() {
  const [rules, setRules] = useState<AutoAbsentRule[]>(AUTO_ABSENT_RULES);
  const [records, setRecords] = useState<AutoAbsentRecord[]>(AUTO_ABSENT_RECORDS);
  const [showRuleModal, setShowRuleModal] = useState(false);
  const [showRunModal, setShowRunModal] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<AutoAbsentRecord | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterResult, setFilterResult] = useState("All");

  const activeRules = rules.filter((r) => r.enabled).length;
  const totalMarked = records.filter((r) => r.status === "Marked").length;
  const totalOverridden = records.filter((r) => r.status === "Overridden").length;
  const todayMarked = records.filter((r) => r.status === "Marked" && r.date === "14 Jul 2026").length;

  const filteredRecords = useMemo(() => {
    return records.filter((r) => {
      const matchesQ = !searchQuery || (r.residentName + " " + r.room + " " + r.reason).toLowerCase().includes(searchQuery.toLowerCase());
      const matchesR = filterResult === "All" || r.status === filterResult;
      return matchesQ && matchesR;
    });
  }, [records, searchQuery, filterResult]);

  const toggleRule = (id: string) => {
    setRules((prev) => prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r)));
  };

  const runNow = () => {
    setShowRunModal(false);
    setTimeout(() => {
      setRecords((prev) => [
        {
          id: "AA-" + String(prev.length + 1).padStart(3, "0"),
          residentId: "RES-007",
          residentName: "Reyansh Joshi",
          room: "D-401",
          date: "14 Jul 2026",
          markedAt: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true }),
          reason: "No roll-call response by 11:00 PM",
          ruleId: "AR-001",
          status: "Marked",
        },
        ...prev,
      ]);
    }, 600);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security & Attendance · Auto Absent" />

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Zap size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Active Rules" value={String(activeRules)} delta={`of ${rules.length} rules`} deltaTone="neutral" />
        <StatCard icon={<CalendarX size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Marked Today" value={String(todayMarked)} delta="Auto absent" deltaTone="down" />
        <StatCard icon={<UserX size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Total Marked" value={String(totalMarked)} delta="Last 7 days" deltaTone="neutral" />
        <StatCard icon={<ShieldAlert size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Overridden" value={String(totalOverridden)} delta="Reversed by staff" deltaTone="up" />
      </div>

      {/* Automation Status Banner */}
      <section className="card p-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${activeRules > 0 ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-slate-100 text-slate-400 dark:bg-navy-700"}`}>
            <Timer size={22} />
          </div>
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Auto-Absent Automation</h2>
            <p className="text-[12px] text-slate-400 mt-0.5">
              {activeRules > 0
                ? `${activeRules} rules running · Residents without attendance by check-in cutoff are auto-marked absent`
                : "All rules paused — no residents will be auto-marked"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowRuleModal(true)} className="flex items-center gap-2 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">
            <Settings2 size={15} /> Manage Rules
          </button>
          <button onClick={() => setShowRunModal(true)} className="flex items-center gap-2 gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-xl hover:brightness-105 transition">
            <Zap size={15} /> Run Now
          </button>
        </div>
      </section>

      {/* Rules Grid */}
      <section className="card p-5">
        <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
          <Settings2 size={16} className="text-gold" /> Auto-Absent Rules
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {rules.map((rule) => (
            <div key={rule.id} className={`rounded-xl border p-4 transition-all ${rule.enabled ? "border-slate-200 dark:border-navy-700/60" : "border-dashed border-slate-200 dark:border-navy-700/60 opacity-60"}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${rule.enabled ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-slate-100 text-slate-400 dark:bg-navy-700"}`}>
                    <RuleIcon rule={rule} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 truncate">{rule.name}</p>
                    <p className="text-[11px] text-slate-400">{rule.id} · {rule.appliesTo}</p>
                  </div>
                </div>
                <button onClick={() => toggleRule(rule.id)} className={`shrink-0 transition ${rule.enabled ? "text-emerald-500" : "text-slate-400"}`} title={rule.enabled ? "Pause rule" : "Activate rule"}>
                  {rule.enabled ? <ToggleRight size={22} /> : <ToggleLeft size={22} />}
                </button>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${rule.enabled ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-slate-100 text-slate-600 dark:bg-navy-700 dark:text-slate-300"}`}>
                  {rule.enabled ? <Bell size={10} /> : <BellOff size={10} />}
                  {rule.enabled ? "Active" : "Paused"}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold bg-slate-100 text-slate-600 dark:bg-navy-700 dark:text-slate-300">
                  <Clock size={10} /> {rule.timeWindow}
                </span>
              </div>
              <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                <span className="text-slate-400 dark:text-slate-500 font-semibold">Condition:</span> {rule.condition}
              </p>
              <div className="mt-2 flex items-center justify-between text-[11px]">
                <span className="text-slate-400"><span className="font-semibold text-slate-500 dark:text-slate-400">Action:</span> {rule.action}</span>
                <span className="text-slate-400">Triggered ×{rule.triggeredCount}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Logs */}
      <section className="card p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2">
            <History size={16} className="text-gold" /> Auto-Absent Records
          </h2>
          <div className="flex flex-col sm:flex-row gap-2">
            <label className="relative">
              <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search records..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </label>
            <select value={filterResult} onChange={(e) => setFilterResult(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option>
              <option value="Marked">Marked</option>
              <option value="Overridden">Overridden</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>
        <div className="space-y-2">
          {filteredRecords.map((record) => (
            <div key={record.id} className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-slate-100 dark:border-navy-700/60 hover:bg-slate-50 dark:hover:bg-navy-800/30 transition-colors">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${initialsColor(record.residentName)} flex items-center justify-center text-white text-[10px] font-bold shrink-0`}>
                  {initials(record.residentName)}
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-slate-700 dark:text-slate-200 truncate">{record.residentName} <span className="text-slate-400">({record.room})</span></p>
                  <p className="text-[11px] text-slate-400 truncate">{record.reason} · {record.date} · {record.markedAt}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${logResultStyle[record.status]}`}>
                  {logResultIcon[record.status]}
                  {record.status}
                </span>
                <button onClick={() => setSelectedRecord(record)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                  <Eye size={13} className="text-slate-500" />
                </button>
              </div>
            </div>
          ))}
          {!filteredRecords.length && (
            <div className="text-center py-8 text-slate-400">
              <Search size={28} className="mx-auto mb-2 text-slate-300" />
              <p className="text-[13px]">No records match your filters.</p>
            </div>
          )}
        </div>
      </section>

      {/* Manage Rules Modal */}
      {showRuleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Manage Auto-Absent Rules</h3>
              <button onClick={() => setShowRuleModal(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <XCircle size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              {rules.map((rule) => (
                <div key={rule.id} className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-100 dark:border-navy-700/60">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${rule.enabled ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-slate-100 text-slate-400 dark:bg-navy-700"}`}>
                      <RuleIcon rule={rule} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 truncate">{rule.name}</p>
                      <p className="text-[11px] text-slate-400">{rule.timeWindow} · {rule.appliesTo}</p>
                    </div>
                  </div>
                  <button onClick={() => toggleRule(rule.id)} className={`shrink-0 transition ${rule.enabled ? "text-emerald-500" : "text-slate-400"}`}>
                    {rule.enabled ? <ToggleRight size={22} /> : <ToggleLeft size={22} />}
                  </button>
                </div>
              ))}
              <div className="rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 p-3 flex items-center gap-2 text-[12px] text-amber-700 dark:text-amber-300">
                <FileWarning size={14} /> Pausing a rule stops auto-marking but keeps saved configuration.
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setShowRuleModal(false)} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                  <Save size={14} className="inline mr-1" /> Save Changes
                </button>
                <button onClick={() => { setRules(AUTO_ABSENT_RULES); setShowRuleModal(false); }} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                  <RotateCcw size={14} className="inline mr-1" /> Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Run Now Modal */}
      {showRunModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Run Auto-Absent Now</h3>
              <button onClick={() => setShowRunModal(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <XCircle size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <p className="text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                This will immediately evaluate all {rules.filter((r) => r.enabled).length} active rules against current attendance data and mark residents without valid check-in as <strong className="text-rose-600">Absent</strong>.
              </p>
              <div className="rounded-xl bg-slate-50 dark:bg-navy-800/50 p-4 space-y-2 text-[12px] text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-2"><Timer size={13} className="text-gold" /> Rules evaluated: {rules.filter((r) => r.enabled).length}</div>
                <div className="flex items-center gap-2"><MessageSquare size={13} className="text-gold" /> Parent notification: Enabled</div>
                <div className="flex items-center gap-2"><Phone size={13} className="text-gold" /> Warden alert: Enabled</div>
                <div className="flex items-center gap-2"><Moon size={13} className="text-gold" /> Manual override available after run</div>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={runNow} className="flex-1 flex items-center justify-center gap-2 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                  <Zap size={14} /> Run Now
                </button>
                <button onClick={() => setShowRunModal(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Record Detail Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Auto-Absent Record</h3>
              <button onClick={() => setSelectedRecord(null)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <XCircle size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${initialsColor(selectedRecord.residentName)} flex items-center justify-center text-white font-bold text-sm`}>
                  {initials(selectedRecord.residentName)}
                </div>
                <div>
                  <p className="text-[15px] font-semibold text-slate-800 dark:text-white">{selectedRecord.residentName}</p>
                  <p className="text-[12px] text-slate-400">{selectedRecord.id} · {selectedRecord.residentId} · {selectedRecord.room}</p>
                </div>
                <span className={`ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${logResultStyle[selectedRecord.status]}`}>
                  {logResultIcon[selectedRecord.status]}
                  {selectedRecord.status}
                </span>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-navy-800/50 p-4 space-y-2 text-[12px]">
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><Clock size={13} className="text-gold" /> Date: {selectedRecord.date}</div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><Timer size={13} className="text-gold" /> Marked At: {selectedRecord.markedAt}</div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><XCircle size={13} className="text-rose-500" /> Rule ID: {selectedRecord.ruleId}</div>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase">Reason</p>
                <p className="text-[13px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3 mt-1">{selectedRecord.reason}</p>
              </div>
              {selectedRecord.status === "Overridden" && (
                <div className="rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 p-3 flex items-center gap-2 text-[12px] text-amber-700 dark:text-amber-300">
                  <CheckCircle2 size={14} /> This absence was overridden by hostel staff.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function RuleIcon({ rule }: { rule: AutoAbsentRule }) {
  const name = rule.name.toLowerCase();
  if (name.includes("geo")) return <MapPin size={16} />;
  if (name.includes("biometric")) return <ScanFace size={16} />;
  if (name.includes("roll") || name.includes("curfew")) return <Moon size={16} />;
  return <QrCode size={16} />;
}

