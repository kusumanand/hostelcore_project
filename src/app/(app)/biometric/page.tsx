"use client";

import { useMemo, useState, useCallback } from "react";
import {
  ScanFace,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Search,
  Plus,
  Fingerprint,
  Clock,
  RefreshCw,
  Server,
  BatteryMedium,
  Wifi,
  Cpu,
  LogIn,
  LogOut,
  Eye,
  MonitorSmartphone,
  Zap,
  Loader2,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import {
  BIOMETRIC_DEVICES,
  BIOMETRIC_PUNCHES,
  initials,
  type BiometricDevice,
  type BiometricPunch,
} from "@/lib/data/security-attendance-data";

const deviceStatusStyle: Record<BiometricDevice["status"], string> = {
  Online: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Offline: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Calibrating: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
};

const protocolColor: Record<BiometricDevice["protocol"], string> = {
  Fingerprint: "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300",
  Face: "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300",
  Palm: "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300",
  Multi: "bg-slate-100 text-slate-700 dark:bg-navy-700 dark:text-slate-300",
};

export default function BiometricPage() {
  const [devices, setDevices] = useState<BiometricDevice[]>(BIOMETRIC_DEVICES);
  const [punches, setPunches] = useState<BiometricPunch[]>(BIOMETRIC_PUNCHES);
  const [showAdd, setShowAdd] = useState(false);
  const [showDetail, setShowDetail] = useState<BiometricDevice | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [syncing, setSyncing] = useState<string | null>(null);
  const [newForm, setNewForm] = useState({ name: "", location: "", model: "", protocol: "Multi" as BiometricDevice["protocol"], ip: "" });

  const online = devices.filter((d) => d.status === "Online").length;
  const offline = devices.filter((d) => d.status === "Offline").length;
  const totalEnrollments = devices.reduce((a, d) => a + d.enrollments, 0);
  const matchedPunches = punches.filter((p) => p.matched).length;

  const filteredDevices = useMemo(() => {
    return devices.filter((d) => {
      const matchesQ = !searchQuery || (d.name + " " + d.location + " " + d.model).toLowerCase().includes(searchQuery.toLowerCase());
      const matchesS = statusFilter === "All" || d.status === statusFilter;
      return matchesQ && matchesS;
    });
  }, [devices, searchQuery, statusFilter]);

  const handleSync = useCallback((id: string) => {
    setSyncing(id);
    setTimeout(() => {
      setDevices((prev) => prev.map((d) => (d.id === id ? { ...d, status: "Online", lastSync: "Just now" } : d)));
      setSyncing(null);
    }, 1500);
  }, []);

  const handleAdd = () => {
    if (!newForm.name || !newForm.location) return;
    const device: BiometricDevice = {
      id: `DEV-${String(devices.length + 1).padStart(3, "0")}`,
      name: newForm.name,
      location: newForm.location,
      model: newForm.model || "Generic Scanner",
      protocol: newForm.protocol,
      status: "Calibrating",
      lastSync: "Not synced",
      enrollments: 0,
      battery: 100,
      ip: newForm.ip || "192.168.1.25",
    };
    setDevices((prev) => [device, ...prev]);
    setShowAdd(false);
    setNewForm({ name: "", location: "", model: "", protocol: "Multi", ip: "" });
  };

  const addPunch = (direction: "IN" | "OUT") => {
    const now = new Date();
    const resident = { name: "Aarav Sharma", room: "A-101" };
    const entry: BiometricPunch = {
      id: `BP-${Date.now()}`,
      residentId: "RES-001",
      residentName: resident.name,
      device: "Main Gate Scanner",
      direction,
      timestamp: now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
      method: "Fingerprint",
      matched: true,
    };
    setPunches((prev) => [entry, ...prev]);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security & Attendance · Biometric Integration" />

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<MonitorSmartphone size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Devices" value={String(devices.length)} delta={`${online} online`} deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Online" value={String(online)} delta="Connected" deltaTone="up" />
        <StatCard icon={<XCircle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Offline" value={String(offline)} delta={offline > 0 ? "Needs attention" : "All good"} deltaTone={offline > 0 ? "down" : "up"} />
        <StatCard icon={<Fingerprint size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Total Enrollments" value={String(totalEnrollments)} delta="Fingerprints" deltaTone="up" />
      </div>

      {/* Quick Punch Simulator */}
      <section className="card p-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex items-center gap-2">
          <Fingerprint size={16} className="text-gold" />
          <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">Quick Punch Test</span>
        </div>
        <p className="text-[12px] text-slate-400 flex-1">Simulate a resident punch at the main gate scanner to test integration.</p>
        <div className="flex gap-2">
          <button onClick={() => addPunch("IN")} className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-emerald-200 text-emerald-600 text-[12px] font-semibold hover:bg-emerald-50 dark:border-emerald-800 dark:hover:bg-emerald-900/20 transition">
            <LogIn size={14} /> Punch IN
          </button>
          <button onClick={() => addPunch("OUT")} className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-rose-200 text-rose-600 text-[12px] font-semibold hover:bg-rose-50 dark:border-rose-800 dark:hover:bg-rose-900/20 transition">
            <LogOut size={14} /> Punch OUT
          </button>
        </div>
      </section>

      {/* Devices Table */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Biometric Devices</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filteredDevices.length} devices registered</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition">
              <Plus size={16} /> Add Device
            </button>
            <label className="relative">
              <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search devices..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option>
              <option value="Online">Online</option>
              <option value="Offline">Offline</option>
              <option value="Calibrating">Calibrating</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Device</th>
                <th className="px-4 py-3 font-semibold">Protocol</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Last Sync</th>
                <th className="px-4 py-3 font-semibold">Enrollments</th>
                <th className="px-4 py-3 font-semibold">Battery</th>
                <th className="px-4 py-3 font-semibold">IP Address</th>
                <th className="px-4 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filteredDevices.map((d) => (
                <tr key={d.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-navy-700">
                        <Server size={15} className="text-slate-500 dark:text-slate-300" />
                      </span>
                      <div>
                        <p className="font-semibold text-slate-700 dark:text-slate-100">{d.name}</p>
                        <p className="text-[11px] text-slate-400">{d.location} · {d.model}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${protocolColor[d.protocol]}`}>{d.protocol}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${deviceStatusStyle[d.status]}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${d.status === "Online" ? "bg-emerald-500" : d.status === "Offline" ? "bg-rose-500" : "bg-amber-500"}`} />
                      {d.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{d.lastSync}</td>
                  <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{d.enrollments}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <BatteryMedium size={14} className={d.battery < 20 ? "text-rose-500" : "text-slate-400"} />
                      <span className="text-slate-500">{d.battery}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{d.ip}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1 justify-end">
                      <button onClick={() => handleSync(d.id)} disabled={syncing === d.id} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="Sync">
                        {syncing === d.id ? <Loader2 size={14} className="animate-spin text-gold" /> : <RefreshCw size={14} className="text-slate-500" />}
                      </button>
                      <button onClick={() => setShowDetail(d)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="View Details">
                        <Eye size={14} className="text-slate-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!filteredDevices.length && <tr><td colSpan={8} className="px-4 py-10 text-center text-sm text-slate-400">No devices match.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {/* Punch Logs */}
      <section className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2">
            <Clock size={16} className="text-gold" /> Recent Punch Logs
          </h2>
          <div className="flex items-center gap-2 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300 font-semibold">
              <CheckCircle2 size={11} /> {matchedPunches} matched
            </span>
            <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300 font-semibold">
              <XCircle size={11} /> {punches.length - matchedPunches} unmatched
            </span>
          </div>
        </div>
        <div className="space-y-1.5 max-h-[380px] overflow-y-auto">
          {punches.slice(0, 15).map((p) => (
            <div key={p.id} className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-navy-800/30 transition-colors">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center shrink-0 text-navy-950 text-[10px] font-bold">
                  {initials(p.residentName)}
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-slate-700 dark:text-slate-200 truncate">{p.residentName}</p>
                  <p className="text-[11px] text-slate-400">{p.device} · {p.method}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${p.direction === "IN" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"}`}>
                  {p.direction === "IN" ? <LogIn size={10} /> : <LogOut size={10} />}
                  {p.direction}
                </span>
                <span className="text-[11px] text-slate-400 flex items-center gap-1"><Clock size={11} />{p.timestamp}</span>
                {p.matched ? <CheckCircle2 size={14} className="text-emerald-500" /> : <XCircle size={14} className="text-rose-500" />}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Add Device Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Add Biometric Device</h3>
              <button onClick={() => setShowAdd(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <XCircle size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase">Device Name</label>
                  <input value={newForm.name} onChange={(e) => setNewForm({ ...newForm, name: e.target.value })} placeholder="e.g. Hostel B Scanner" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase">Location</label>
                  <input value={newForm.location} onChange={(e) => setNewForm({ ...newForm, location: e.target.value })} placeholder="e.g. Block B Entrance" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase">Model</label>
                  <input value={newForm.model} onChange={(e) => setNewForm({ ...newForm, model: e.target.value })} placeholder="e.g. ZKTeco F18" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase">Protocol</label>
                  <select value={newForm.protocol} onChange={(e) => setNewForm({ ...newForm, protocol: e.target.value as BiometricDevice["protocol"] })} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                    <option value="Fingerprint">Fingerprint</option>
                    <option value="Face">Face</option>
                    <option value="Palm">Palm</option>
                    <option value="Multi">Multi</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase">IP Address</label>
                <input value={newForm.ip} onChange={(e) => setNewForm({ ...newForm, ip: e.target.value })} placeholder="192.168.1.x" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleAdd} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">Add Device</button>
                <button onClick={() => setShowAdd(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Device Detail Modal */}
      {showDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">{showDetail.name}</h3>
              <button onClick={() => setShowDetail(null)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <XCircle size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${deviceStatusStyle[showDetail.status]}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${showDetail.status === "Online" ? "bg-emerald-500" : showDetail.status === "Offline" ? "bg-rose-500" : "bg-amber-500"}`} />
                  {showDetail.status}
                </span>
                <span className="text-[11px] font-mono text-slate-400">{showDetail.id}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Location</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.location}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Model</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.model}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Protocol</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.protocol}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">IP Address</p><p className="text-[13px] font-mono text-slate-700 dark:text-slate-200 mt-1">{showDetail.ip}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Enrollments</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.enrollments}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Battery</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.battery}%</p></div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-navy-800/50 p-4 space-y-2 text-[12px]">
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><Wifi size={13} className="text-gold" /> Network: Connected · <span className="font-mono">{showDetail.ip}</span></div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><Cpu size={13} className="text-gold" /> Firmware: v3.2.1</div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><BatteryMedium size={13} className="text-gold" /> Last Sync: {showDetail.lastSync}</div>
              </div>
              <button onClick={() => { handleSync(showDetail.id); setShowDetail(null); }} className="w-full flex items-center justify-center gap-2 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                <RefreshCw size={14} /> Sync Now
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

