"use client";

import { useMemo, useState } from "react";
import {
  MapPin,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Plus,
  Eye,
  RefreshCw,
  Bell,
  BellOff,
  CircleDot,
  ShieldCheck,
  Clock,
  Edit3,
  Crosshair,
  Route,
  Zap,
  Users,
  LogIn,
  LogOut,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import {
  GEO_ZONES,
  GEO_ALERTS,
  CAMPUS_CENTER,
  type GeoZone,
  type GeoAlert,
} from "@/lib/data/security-attendance-data";

const zoneTypeStyle: Record<GeoZone["type"], string> = {
  Campus: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Block: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Restricted: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Safe: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
};

const alertStatusStyle: Record<GeoAlert["status"], string> = {
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Actioned: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Cleared: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
};

export default function GeoFencingPage() {
  const [zones, setZones] = useState<GeoZone[]>(GEO_ZONES);
  const [alerts, setAlerts] = useState<GeoAlert[]>(GEO_ALERTS);
  const [showCreate, setShowCreate] = useState(false);
  const [selectedZone, setSelectedZone] = useState<GeoZone | null>(null);
  const [newForm, setNewForm] = useState({ name: "", type: "Block" as GeoZone["type"], radius: "80", centerLat: String(CAMPUS_CENTER.lat), centerLng: String(CAMPUS_CENTER.lng) });
  const [filterType, setFilterType] = useState("All");

  const activeZones = zones.filter((z) => z.enabled).length;
  const pendingAlerts = alerts.filter((a) => a.status === "Pending").length;
  const restrictedZones = zones.filter((z) => z.type === "Restricted").length;
  const totalResidents = zones.reduce((a, z) => a + z.residentsInside, 0);

  const filteredZones = useMemo(() => {
    return zones.filter((z) => filterType === "All" || z.type === filterType);
  }, [zones, filterType]);

  const toggleZone = (id: string) => {
    setZones((prev) => prev.map((z) => (z.id === id ? { ...z, enabled: !z.enabled } : z)));
  };

  const handleCreate = () => {
    if (!newForm.name) return;
    const zone: GeoZone = {
      id: `ZN-${String(zones.length + 1).padStart(3, "0")}`,
      name: newForm.name,
      type: newForm.type,
      centerLat: Number(newForm.centerLat),
      centerLng: Number(newForm.centerLng),
      radius: Number(newForm.radius),
      enabled: true,
      residentsInside: 0,
      alerts: 0,
      color: newForm.type === "Restricted" ? "#DC2626" : newForm.type === "Block" ? "#2563EB" : newForm.type === "Campus" ? "#059669" : "#D97706",
    };
    setZones((prev) => [zone, ...prev]);
    setShowCreate(false);
    setNewForm({ name: "", type: "Block", radius: "80", centerLat: String(CAMPUS_CENTER.lat), centerLng: String(CAMPUS_CENTER.lng) });
  };

  const updateAlertStatus = (id: string, status: GeoAlert["status"]) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security & Attendance · Geo Fencing" />

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Route size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Active Zones" value={String(activeZones)} delta={`of ${zones.length} zones`} deltaTone="neutral" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Pending Alerts" value={String(pendingAlerts)} delta={pendingAlerts > 0 ? "Needs action" : "All clear"} deltaTone={pendingAlerts > 0 ? "down" : "up"} />
        <StatCard icon={<ShieldCheck size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Restricted Zones" value={String(restrictedZones)} delta="Monitored" deltaTone="up" />
        <StatCard icon={<Users size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Residents Inside" value={String(totalResidents)} delta="In campus zones" deltaTone="neutral" />
      </div>

      {/* Campus Map Visualization */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-gold" />
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Campus Geo-Fence Map</h2>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-slate-400">
            <Crosshair size={13} className="text-gold" />
            Center: {CAMPUS_CENTER.lat.toFixed(4)}, {CAMPUS_CENTER.lng.toFixed(4)}
          </div>
        </div>
        <div className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-navy-900 dark:to-navy-950">
          <div className="relative h-[320px] rounded-2xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900 overflow-hidden">
            {/* Grid lines */}
            <div className="absolute inset-0 opacity-[0.06] dark:opacity-[0.08]" style={{ backgroundImage: "linear-gradient(to right, #0a1024 1px, transparent 1px), linear-gradient(to bottom, #0a1024 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
            {/* Campus center pin */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative flex flex-col items-center">
                <div className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center shadow-lg">
                  <MapPin size={15} className="text-navy-950" />
                </div>
                <span className="mt-1 text-[10px] font-semibold text-slate-600 dark:text-slate-300 bg-white dark:bg-navy-800 px-2 py-0.5 rounded-full border border-slate-200 dark:border-navy-600">Main Campus</span>
              </div>
            </div>
            {/* Zone overlays */}
            {zones.filter((z) => z.enabled).map((zone) => {
              const dx = (zone.centerLng - CAMPUS_CENTER.lng) * 9000;
              const dy = (CAMPUS_CENTER.lat - zone.centerLat) * 9000;
              const radiusPx = Math.max(24, zone.radius * 0.32);
              return (
                <button
                  key={zone.id}
                  onClick={() => setSelectedZone(zone)}
                  className="absolute group"
                  style={{ left: `calc(50% + ${dx}px)`, top: `calc(50% + ${dy}px)`, transform: "translate(-50%, -50%)" }}
                >
                  <div className="absolute rounded-full border-2 border-dashed transition-all group-hover:scale-105" style={{ width: radiusPx * 2, height: radiusPx * 2, left: -radiusPx, top: -radiusPx, borderColor: zone.color, opacity: 0.55 }} />
                  <div className="absolute rounded-full border transition-all group-hover:scale-105" style={{ width: radiusPx * 0.9, height: radiusPx * 0.9, left: -radiusPx * 0.45, top: -radiusPx * 0.45, borderColor: zone.color, opacity: 0.15, backgroundColor: `${zone.color}18` }} />
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: zone.color }} />
                </button>
              );
            })}
            <div className="absolute top-3 left-3 text-[10px] font-mono text-slate-400">Lat: {CAMPUS_CENTER.lat.toFixed(4)}</div>
            <div className="absolute bottom-3 right-3 text-[10px] font-mono text-slate-400">Lng: {CAMPUS_CENTER.lng.toFixed(4)}</div>
            <div className="absolute bottom-3 left-3 flex items-center gap-2 text-[10px] text-slate-400">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500" /> Campus
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-blue-500" /> Block
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-rose-500" /> Restricted
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-500" /> Safe
            </div>
          </div>
          <p className="mt-2 text-[11px] text-slate-400">Click a zone circle to view details. Zones are simulated positions on the campus map.</p>
        </div>
      </section>

      {/* Zones Grid */}
      <section className="card p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2">
            <CircleDot size={16} className="text-gold" /> Geo-Fence Zones
          </h2>
          <div className="flex flex-col sm:flex-row gap-2">
            <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition">
              <Plus size={16} /> Create Zone
            </button>
            <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Types</option>
              <option value="Campus">Campus</option>
              <option value="Block">Block</option>
              <option value="Restricted">Restricted</option>
              <option value="Safe">Safe</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {filteredZones.map((z) => (
            <div key={z.id} className={`rounded-xl border p-4 transition-all ${z.enabled ? "border-slate-200 dark:border-navy-700/60 hover:border-gold/40" : "border-dashed border-slate-200 dark:border-navy-700/60 opacity-60"}`}>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${z.color}1a`, color: z.color }}>
                    <MapPin size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 truncate">{z.name}</p>
                    <p className="text-[11px] text-slate-400">{z.id} · {z.radius}m radius</p>
                  </div>
                </div>
                <button onClick={() => toggleZone(z.id)} title={z.enabled ? "Disable zone" : "Enable zone"} className={`shrink-0 rounded-lg p-1.5 transition ${z.enabled ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-slate-100 text-slate-400 dark:bg-navy-700"}`}>
                  {z.enabled ? <Bell size={14} /> : <BellOff size={14} />}
                </button>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${zoneTypeStyle[z.type]}`}>{z.type}</span>
                <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold bg-slate-100 text-slate-600 dark:bg-navy-700 dark:text-slate-300">
                  <Users size={10} /> {z.residentsInside} inside
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className={`text-[11px] font-medium ${z.enabled ? "text-emerald-600 dark:text-emerald-400" : "text-slate-400"}`}>{z.enabled ? "● Active" : "○ Disabled"}</span>
                <div className="flex gap-1">
                  <button onClick={() => setSelectedZone(z)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="View">
                    <Eye size={13} className="text-slate-500" />
                  </button>
                  <button onClick={() => setSelectedZone(z)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="Edit">
                    <Edit3 size={13} className="text-slate-500" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Alerts Log */}
      <section className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2">
            <Bell size={16} className="text-gold" /> Entry / Exit Alerts
          </h2>
          <button onClick={() => setAlerts((prev) => [...prev])} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-navy-700/60 text-[11px] text-slate-500 hover:text-gold transition">
            <RefreshCw size={12} /> Refresh
          </button>
        </div>
        <div className="space-y-2">
          {alerts.map((a) => (
            <div key={a.id} className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-slate-100 dark:border-navy-700/60 hover:bg-slate-50 dark:hover:bg-navy-800/30 transition-colors">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${a.event === "Entry" ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10" : "bg-rose-50 text-rose-600 dark:bg-rose-500/10"}`}>
                  {a.event === "Entry" ? <LogIn size={14} /> : <LogOut size={14} />}
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-slate-700 dark:text-slate-200 truncate">{a.residentName} <span className="text-slate-400">({a.room})</span></p>
                  <p className="text-[11px] text-slate-400">{a.zone} · {a.event} · {a.timestamp}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${alertStatusStyle[a.status]}`}>
                  {a.status === "Pending" ? <AlertTriangle size={11} /> : a.status === "Actioned" ? <CheckCircle2 size={11} /> : <XCircle size={11} />}
                  {a.status}
                </span>
                <div className="flex gap-1">
                  {a.status === "Pending" && (
                    <>
                      <button onClick={() => updateAlertStatus(a.id, "Actioned")} className="rounded-lg border border-blue-200 p-1.5 hover:bg-blue-50 dark:border-blue-800 dark:hover:bg-blue-900/20 transition" title="Action">
                        <CheckCircle2 size={13} className="text-blue-600" />
                      </button>
                      <button onClick={() => updateAlertStatus(a.id, "Cleared")} className="rounded-lg border border-emerald-200 p-1.5 hover:bg-emerald-50 dark:border-emerald-800 dark:hover:bg-emerald-900/20 transition" title="Clear">
                        <XCircle size={13} className="text-emerald-600" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Zone Detail Modal */}
      {selectedZone && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">{selectedZone.name}</h3>
              <button onClick={() => setSelectedZone(null)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <XCircle size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-2">
                <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${zoneTypeStyle[selectedZone.type]}`}>{selectedZone.type}</span>
                <span className="text-[11px] font-mono text-slate-400">{selectedZone.id}</span>
                <span className={`ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${selectedZone.enabled ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400"}`}>
                  {selectedZone.enabled ? <Bell size={11} /> : <BellOff size={11} />}
                  {selectedZone.enabled ? "Enabled" : "Disabled"}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Center Lat</p><p className="text-[13px] font-mono text-slate-700 dark:text-slate-200 mt-1">{selectedZone.centerLat.toFixed(4)}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Center Lng</p><p className="text-[13px] font-mono text-slate-700 dark:text-slate-200 mt-1">{selectedZone.centerLng.toFixed(4)}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Radius</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedZone.radius} metres</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Residents Inside</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedZone.residentsInside}</p></div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-navy-800/50 p-4 space-y-2 text-[12px]">
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><Clock size={13} className="text-gold" /> Last Alert: {selectedZone.alerts > 0 ? "12 min ago" : "No recent alerts"}</div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><Route size={13} className="text-gold" /> Type: {selectedZone.type} perimeter</div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><Zap size={13} className="text-gold" /> Notifications: {selectedZone.enabled ? "On" : "Off"}</div>
              </div>
              <button onClick={() => toggleZone(selectedZone.id)} className="w-full flex items-center justify-center gap-2 border border-slate-200 text-slate-600 dark:border-navy-600 dark:text-slate-300 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-navy-700 transition">
                {selectedZone.enabled ? <BellOff size={14} /> : <Bell size={14} />}
                {selectedZone.enabled ? "Disable Zone" : "Enable Zone"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Zone Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Create Geo-Fence Zone</h3>
              <button onClick={() => setShowCreate(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <XCircle size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase">Zone Name</label>
                <input value={newForm.name} onChange={(e) => setNewForm({ ...newForm, name: e.target.value })} placeholder="e.g. New Block G Precinct" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase">Type</label>
                  <select value={newForm.type} onChange={(e) => setNewForm({ ...newForm, type: e.target.value as GeoZone["type"] })} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                    <option value="Campus">Campus</option>
                    <option value="Block">Block</option>
                    <option value="Restricted">Restricted</option>
                    <option value="Safe">Safe</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase">Radius (m)</label>
                  <input type="number" value={newForm.radius} onChange={(e) => setNewForm({ ...newForm, radius: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase">Center Lat</label>
                  <input value={newForm.centerLat} onChange={(e) => setNewForm({ ...newForm, centerLat: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase">Center Lng</label>
                  <input value={newForm.centerLng} onChange={(e) => setNewForm({ ...newForm, centerLng: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
              </div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleCreate} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">Create Zone</button>
                <button onClick={() => setShowCreate(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

