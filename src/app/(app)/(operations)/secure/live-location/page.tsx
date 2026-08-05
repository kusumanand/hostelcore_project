"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import {
  MapPin,
  Search,
  RefreshCw,
  BatteryMedium,
  Crosshair,
  Wifi,
  Smartphone,
  Radio,
  Users,
  Navigation,
  Eye,
  Loader2,
  Satellite,
  Clock,
  CheckCircle2,
  AlertTriangle,
  XCircle,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import {
  SEC_RESIDENTS,
  CAMPUS_CENTER,
  initials,
  initialsColor,
  type SecResident,
} from "@/lib/data/security-attendance-data";

export default function LiveLocationPage() {
  const [residents, setResidents] = useState<SecResident[]>(SEC_RESIDENTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [refreshing, setRefreshing] = useState(false);
  const [selected, setSelected] = useState<SecResident | null>(null);
  const [autoRefresh, setAutoRefresh] = useState(false);

  const inCampus = residents.filter((r) => r.inCampus).length;
  const outCampus = residents.filter((r) => !r.inCampus).length;
  const avgBattery = Math.round(residents.reduce((a, r) => a + r.battery, 0) / residents.length);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setResidents((prev) =>
        prev.map((r) => ({
          ...r,
          lastUpdated: "Just now",
          battery: Math.max(5, Math.min(100, r.battery + Math.floor(Math.random() * 7) - 3)),
          accuracy: Math.max(5, Math.min(40, r.accuracy + Math.floor(Math.random() * 5) - 2)),
          lat: r.lat + (Math.random() - 0.5) * 0.0004,
          lng: r.lng + (Math.random() - 0.5) * 0.0004,
        }))
      );
      setRefreshing(false);
    }, 1200);
  }, []);

  useEffect(() => {
    if (!autoRefresh) return;
    const timer = setInterval(() => handleRefresh(), 15000);
    return () => clearInterval(timer);
  }, [autoRefresh, handleRefresh]);

  const filteredResidents = useMemo(() => {
    return residents.filter((r) => {
      const matchesQ = !searchQuery || (r.name + " " + r.room + " " + r.block).toLowerCase().includes(searchQuery.toLowerCase());
      const matchesS = filterStatus === "All" || (filterStatus === "In Campus" ? r.inCampus : filterStatus === "Out of Campus" ? !r.inCampus : true);
      return matchesQ && matchesS;
    });
  }, [residents, searchQuery, filterStatus]);

  // Map marker layout: use a deterministic grid offset per resident
  const markerPositions = useMemo(() => {
    const map: Record<string, { x: number; y: number }> = {};
    residents.forEach((r, idx) => {
      const angle = (idx / residents.length) * Math.PI * 2;
      const dist = 12 + (idx % 4) * 6;
      map[r.id] = {
        x: 50 + Math.cos(angle) * dist,
        y: 50 + Math.sin(angle) * dist * 0.6,
      };
    });
    return map;
  }, [residents]);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security & Attendance · Live Location" />

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Users size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Tracking" value={String(residents.length)} delta="Residents" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="In Campus" value={String(inCampus)} delta={`${Math.round((inCampus / residents.length) * 100)}%`} deltaTone="up" />
        <StatCard icon={<XCircle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Out of Campus" value={String(outCampus)} delta={outCampus > 0 ? "Monitored" : "All inside"} deltaTone={outCampus > 0 ? "down" : "up"} />
        <StatCard icon={<BatteryMedium size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Avg Battery" value={`${avgBattery}%`} delta="Devices" deltaTone="neutral" />
      </div>

      {/* Controls */}
      <section className="card p-4 flex flex-col lg:flex-row lg:items-center gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search by name, room, or block..." className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-[13px] text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold/40" />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="text-[12px] px-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-600 dark:text-slate-300 outline-none">
            <option value="All">All Locations</option>
            <option value="In Campus">In Campus</option>
            <option value="Out of Campus">Out of Campus</option>
          </select>
          <button
            onClick={() => setAutoRefresh((v) => !v)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-[12px] font-medium transition ${autoRefresh ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-slate-100 text-slate-600 dark:bg-navy-800 dark:text-slate-300"}`}
          >
            <Radio size={14} /> {autoRefresh ? "Live: On" : "Auto Refresh"}
          </button>
          <button onClick={handleRefresh} disabled={refreshing} className="flex items-center gap-1.5 px-3 py-2 rounded-lg gold-gradient text-navy-950 text-[12px] font-semibold disabled:opacity-60">
            {refreshing ? <Loader2 size={14} className="animate-spin" /> : <RefreshCw size={14} />} Refresh
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* Map */}
        <div className="lg:col-span-3 card overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-gold" />
              <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Campus Live Map</h2>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-slate-400">
              <Satellite size={13} className="text-gold" />
              GPS Updated {refreshing ? "..." : "just now"}
            </div>
          </div>
          <div className="p-4 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-navy-900 dark:to-navy-950">
            <div className="relative h-[460px] rounded-2xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900 overflow-hidden">
              {/* Grid */}
              <div className="absolute inset-0 opacity-[0.06] dark:opacity-[0.08]" style={{ backgroundImage: "linear-gradient(to right, #0a1024 1px, transparent 1px), linear-gradient(to bottom, #0a1024 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
              {/* Campus perimeter ring */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[280px] rounded-full border-2 border-dashed border-emerald-400/50" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[280px] rounded-full border border-emerald-400/20" />
              {/* Center marker */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  <div className="w-6 h-6 rounded-full gold-gradient flex items-center justify-center shadow-lg">
                    <MapPin size={13} className="text-navy-950" />
                  </div>
                  <div className="absolute inset-0 rounded-full bg-gold/30 animate-ping" />
                </div>
              </div>
              {/* Resident markers */}
              {residents.map((r) => {
                const pos = markerPositions[r.id];
                return (
                  <button
                    key={r.id}
                    onClick={() => setSelected(r)}
                    className="absolute group"
                    style={{ left: `${pos.x}%`, top: `${pos.y}%`, transform: "translate(-50%, -50%)" }}
                    title={`${r.name} · ${r.room}`}
                  >
                    <div className="relative flex flex-col items-center">
                      <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${initialsColor(r.name)} flex items-center justify-center text-white text-[9px] font-bold ring-2 ring-white dark:ring-navy-800 shadow-md transition-transform group-hover:scale-110`}>
                        {initials(r.name)}
                      </div>
                      {!r.inCampus && (
                        <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-rose-500 border-2 border-white dark:border-navy-800" />
                      )}
                      {r.inCampus && (
                        <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-navy-800" />
                      )}
                      <span className="mt-0.5 text-[9px] font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-navy-800 px-1.5 py-0.5 rounded-full border border-slate-200 dark:border-navy-600 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        {r.name.split(" ")[0]}
                      </span>
                    </div>
                  </button>
                );
              })}
              {/* Legend */}
              <div className="absolute bottom-3 left-3 flex items-center gap-3 text-[10px] text-slate-400 bg-white/80 dark:bg-navy-900/80 backdrop-blur px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-navy-600">
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> In Campus</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Out</span>
              </div>
              {/* Coords */}
              <div className="absolute top-3 right-3 text-[10px] font-mono text-slate-400 bg-white/80 dark:bg-navy-900/80 px-2 py-1 rounded-lg border border-slate-200 dark:border-navy-600">
                {CAMPUS_CENTER.lat.toFixed(4)}, {CAMPUS_CENTER.lng.toFixed(4)}
              </div>
            </div>
            <p className="mt-2 text-[11px] text-slate-400">Live GPS markers update automatically. Red dot indicates resident is outside campus perimeter.</p>
          </div>
        </div>

        {/* Resident list */}
        <div className="lg:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2">
              <Navigation size={16} className="text-gold" /> Live Tracking
            </h2>
            <span className="text-[11px] text-slate-400">{filteredResidents.length} shown</span>
          </div>
          <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
            {filteredResidents.map((r) => (
              <button
                key={r.id}
                onClick={() => setSelected(r)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl border border-slate-100 dark:border-navy-700/60 hover:border-gold/40 hover:bg-slate-50 dark:hover:bg-navy-800/40 transition-colors text-left"
              >
                <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${initialsColor(r.name)} flex items-center justify-center text-white text-[10px] font-bold shrink-0`}>
                  {initials(r.name)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 truncate">{r.name}</p>
                    <span className={`shrink-0 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${r.inCampus ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"}`}>
                      {r.inCampus ? <CheckCircle2 size={10} /> : <AlertTriangle size={10} />}
                      {r.inCampus ? "In Campus" : "Outside"}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">{r.room} · {r.block} · {r.course}</p>
                </div>
              </button>
            ))}
            {!filteredResidents.length && (
              <div className="text-center py-8 text-slate-400">
                <Search size={28} className="mx-auto mb-2 text-slate-300" />
                <p className="text-[13px]">No residents match your search.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Detail Drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={() => setSelected(null)}>
          <div onClick={(e) => e.stopPropagation()} className="h-full w-full max-w-md bg-white dark:bg-navy-900 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-navy-700/60">
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${initialsColor(selected.name)} flex items-center justify-center text-white font-bold text-sm`}>
                  {initials(selected.name)}
                </div>
                <div>
                  <p className="text-[15px] font-semibold text-slate-800 dark:text-white">{selected.name}</p>
                  <p className="text-[12px] text-slate-400">{selected.id} · {selected.room}</p>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-700">
                <XCircle size={16} />
              </button>
            </div>
            <div className="p-4 space-y-4">
              <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${selected.inCampus ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"}`}>
                {selected.inCampus ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />}
                {selected.inCampus ? "Inside Campus Perimeter" : "Outside Campus Perimeter"}
              </span>

              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-2">Location Details</h4>
                <div className="rounded-xl bg-slate-50 dark:bg-navy-800/50 p-4 space-y-2 text-[12px]">
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><MapPin size={13} className="text-gold" /> Coordinates: <span className="font-mono">{selected.lat.toFixed(5)}, {selected.lng.toFixed(5)}</span></div>
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><Crosshair size={13} className="text-gold" /> Accuracy: ±{selected.accuracy}m</div>
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><Clock size={13} className="text-gold" /> Last Updated: {selected.lastUpdated}</div>
                </div>
              </section>

              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-2">Device Status</h4>
                <div className="rounded-xl bg-slate-50 dark:bg-navy-800/50 p-4 space-y-2 text-[12px]">
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><Smartphone size={13} className="text-gold" /> Device: Resident Mobile App</div>
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><BatteryMedium size={13} className="text-gold" /> Battery: {selected.battery}%</div>
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><Wifi size={13} className="text-gold" /> Network: {selected.battery < 20 ? "Weak signal" : "Connected"}</div>
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><Radio size={13} className="text-gold" /> GPS: {selected.accuracy < 15 ? "High precision" : "Medium precision"}</div>
                </div>
              </section>

              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-2">Resident Info</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Room</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selected.room}</p></div>
                  <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Block</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selected.block}</p></div>
                  <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Course</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selected.course}</p></div>
                  <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Phone</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selected.phone}</p></div>
                </div>
              </section>

              <div className="pt-2">
                <button onClick={handleRefresh} disabled={refreshing} className="w-full flex items-center justify-center gap-2 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition disabled:opacity-60">
                  {refreshing ? <Loader2 size={14} className="animate-spin" /> : <RefreshCw size={14} />} Refresh Location
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

