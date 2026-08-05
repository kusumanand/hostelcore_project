"use client";

import { useState } from "react";
import {
  Video, Plus, Search, Camera, Wifi, WifiOff, Settings,
  CheckCircle2, XCircle, Clock, RefreshCw, Trash2, Eye, X,
  MapPin, Server, HardDrive, Play, Pause, Maximize2,
} from "lucide-react";

type CamStatus = "ONLINE" | "OFFLINE" | "MAINTENANCE";

interface Cam {
  id: string; name: string; location: string; ipAddress: string; rtspUrl: string;
  status: CamStatus; resolution: string; fps: number; connectedTo: string; lastSeen: string;
}

interface Rec {
  id: string; name: string; type: string; ipAddress: string; port: number;
  channels: number; usedChannels: number; storageUsed: string; storageTotal: string;
  connectionStatus: string; lastSync: string;
}

const CAMS: Cam[] = [
  { id: "CAM-001", name: "Main Gate Camera 1", location: "Main Gate - Entrance", ipAddress: "192.168.1.101", rtspUrl: "rtsp://192.168.1.101:554/stream1", status: "ONLINE", resolution: "4MP", fps: 30, connectedTo: "NVR-001", lastSeen: "Just now" },
  { id: "CAM-002", name: "Main Gate Camera 2", location: "Main Gate - Exit", ipAddress: "192.168.1.102", rtspUrl: "rtsp://192.168.1.102:554/stream1", status: "ONLINE", resolution: "4MP", fps: 30, connectedTo: "NVR-001", lastSeen: "Just now" },
  { id: "CAM-003", name: "Lobby Camera", location: "Ground Floor Lobby", ipAddress: "192.168.1.103", rtspUrl: "rtsp://192.168.1.103:554/stream1", status: "ONLINE", resolution: "2MP", fps: 25, connectedTo: "NVR-001", lastSeen: "1 min ago" },
  { id: "CAM-004", name: "Corridor A Camera", location: "Block A - 1st Floor Corridor", ipAddress: "192.168.1.104", rtspUrl: "rtsp://192.168.1.104:554/stream1", status: "ONLINE", resolution: "2MP", fps: 25, connectedTo: "NVR-001", lastSeen: "2 min ago" },
  { id: "CAM-005", name: "Corridor B Camera", location: "Block B - 1st Floor Corridor", ipAddress: "192.168.1.105", rtspUrl: "rtsp://192.168.1.105:554/stream1", status: "OFFLINE", resolution: "2MP", fps: 25, connectedTo: "NVR-001", lastSeen: "3 hours ago" },
  { id: "CAM-006", name: "Dining Hall Camera", location: "Mess / Dining Hall", ipAddress: "192.168.1.106", rtspUrl: "rtsp://192.168.1.106:554/stream1", status: "ONLINE", resolution: "2MP", fps: 25, connectedTo: "NVR-001", lastSeen: "Just now" },
  { id: "CAM-007", name: "Parking Lot Camera", location: "Vehicle Parking Area", ipAddress: "192.168.1.107", rtspUrl: "rtsp://192.168.1.107:554/stream1", status: "MAINTENANCE", resolution: "4MP", fps: 30, connectedTo: "NVR-002", lastSeen: "30 min ago" },
  { id: "CAM-008", name: "Reception Camera", location: "Front Office Reception", ipAddress: "192.168.1.108", rtspUrl: "rtsp://192.168.1.108:554/stream1", status: "ONLINE", resolution: "2MP", fps: 25, connectedTo: "NVR-002", lastSeen: "Just now" },
];

const RECS: Rec[] = [
  { id: "NVR-001", name: "Main Building NVR", type: "NVR", ipAddress: "192.168.1.10", port: 8000, channels: 16, usedChannels: 6, storageUsed: "1.2 TB", storageTotal: "4 TB", connectionStatus: "CONNECTED", lastSync: "Just now" },
  { id: "NVR-002", name: "Annex Building NVR", type: "NVR", ipAddress: "192.168.1.11", port: 8000, channels: 16, usedChannels: 2, storageUsed: "850 GB", storageTotal: "4 TB", connectionStatus: "CONNECTED", lastSync: "5 min ago" },
];

const STATUS_BG: Record<CamStatus, string> = {
  ONLINE: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300",
  OFFLINE: "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-300",
  MAINTENANCE: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300",
};

export default function CctvIntegrationPage() {
  const [cameras, setCameras] = useState(CAMS);
  const [recorders] = useState(RECS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [view, setView] = useState<"cameras" | "live" | "recorders" | "settings">("cameras");
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState<Cam | null>(null);
  const [toast, setToast] = useState<{ show: boolean; msg: string }>({ show: false, msg: "" });

  const showToast = (msg: string) => {
    setToast({ show: true, msg });
    setTimeout(() => setToast({ show: false, msg: "" }), 3000);
  };

  const toggleStatus = (id: string) => {
    setCameras((prev) => prev.map((c) => c.id === id ? { ...c, status: c.status === "ONLINE" ? "OFFLINE" : "ONLINE", lastSeen: c.status === "ONLINE" ? new Date().toLocaleString() : "Just now" } : c));
    showToast("Camera status updated");
  };

  const deleteCam = (id: string) => {
    if (!confirm("Delete this camera?")) return;
    setCameras((prev) => prev.filter((c) => c.id !== id));
    showToast("Camera deleted");
  };

  const filtered = cameras.filter((c) => {
    const q = search.toLowerCase();
    return (c.name.toLowerCase().includes(q) || c.location.toLowerCase().includes(q) || c.ipAddress.includes(q) || c.id.toLowerCase().includes(q)) &&
      (statusFilter === "ALL" || c.status === statusFilter);
  });

  const online = cameras.filter((c) => c.status === "ONLINE").length;
  const offline = cameras.filter((c) => c.status === "OFFLINE").length;
  const connected = recorders.filter((r) => r.connectionStatus === "CONNECTED").length;

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      {toast.show && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium bg-emerald-50 border-emerald-200 text-emerald-700">
          <CheckCircle2 size={18} /> {toast.msg}
        </div>
      )}

      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <Video size={22} className="text-gold" /> CCTV Integration
          </h1>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Manage cameras, recorders, and surveillance infrastructure</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setView("settings")} className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-600 text-xs font-semibold hover:bg-slate-50 transition-all">
            <Settings size={14} /> Settings
          </button>
          <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gold text-navy-950 text-sm font-semibold hover:bg-gold/90 shadow-lg shadow-gold/20 transition-all">
            <Plus size={16} /> Add Camera
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Stat label="Total Cameras" value={cameras.length} icon={<Camera size={16} />} color="text-slate-700 dark:text-white" bg="bg-slate-50 dark:bg-navy-800/60" />
        <Stat label="Online" value={online} icon={<Wifi size={16} />} color="text-emerald-600" bg="bg-emerald-50 dark:bg-emerald-500/10" />
        <Stat label="Offline" value={offline} icon={<WifiOff size={16} />} color="text-red-600" bg="bg-red-50 dark:bg-red-500/10" />
        <Stat label="Recorders" value={connected} icon={<Server size={16} />} color="text-blue-600" bg="bg-blue-50 dark:bg-blue-500/10" />
      </div>

      <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-navy-800 w-fit">
        {(["cameras", "live", "recorders", "settings"] as const).map((v) => (
          <button key={v} onClick={() => setView(v)} className={`px-4 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${view === v ? "bg-white dark:bg-navy-700 text-slate-800 dark:text-white shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
            {v === "cameras" && <Camera size={14} className="inline mr-1" />}
            {v === "live" && <Play size={14} className="inline mr-1" />}
            {v === "recorders" && <Server size={14} className="inline mr-1" />}
            {v === "settings" && <Settings size={14} className="inline mr-1" />}
            {v}
          </button>
        ))}
      </div>

      {view === "cameras" && (
        <>
          <div className="card p-4">
            <div className="flex items-center gap-3 flex-wrap">
              <div className="relative flex-1 min-w-[200px]">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search cameras..." className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50" />
              </div>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="h-9 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-xs font-medium">
                <option value="ALL">All Status</option>
                <option value="ONLINE">Online</option>
                <option value="OFFLINE">Offline</option>
                <option value="MAINTENANCE">Maintenance</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((cam) => (
              <div key={cam.id} className="card overflow-hidden">
                <div className="relative bg-slate-900 aspect-video flex items-center justify-center">
                  <div className="w-16 h-16 rounded-2xl bg-slate-800/80 flex items-center justify-center border border-slate-700/60">
                    <Camera size={28} className={cam.status === "ONLINE" ? "text-emerald-400" : cam.status === "OFFLINE" ? "text-red-400" : "text-amber-400"} />
                  </div>
                  <span className="absolute top-2 left-2 text-[10px] font-mono bg-black/60 text-white px-2 py-0.5 rounded">{cam.id}</span>
                  <span className={`absolute top-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border ${STATUS_BG[cam.status]}`}>
                    {cam.status}
                  </span>
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
                    <span className="text-[10px] text-white/80 bg-black/50 px-1.5 py-0.5 rounded flex items-center gap-1"><Clock size={10} /> {cam.lastSeen}</span>
                    <button className="w-6 h-6 rounded bg-black/50 flex items-center justify-center text-white/80"><Maximize2 size={12} /></button>
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white truncate">{cam.name}</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1"><MapPin size={11} /> {cam.location}</p>
                  <div className="flex items-center gap-2 mt-2 text-[10px] text-slate-400">
                    <span className="font-mono">{cam.ipAddress}</span><span>·</span><span>{cam.resolution}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-2 pt-2 border-t border-slate-100 dark:border-navy-700/60">
                    <button onClick={() => toggleStatus(cam.id)} className="flex-1 flex items-center justify-center gap-1 px-2 py-1 rounded-lg bg-slate-50 dark:bg-navy-700 text-[10px] font-medium text-slate-600 hover:bg-slate-100 transition-all">
                      {cam.status === "ONLINE" ? <Pause size={11} /> : <Play size={11} />} {cam.status === "ONLINE" ? "Disable" : "Enable"}
                    </button>
                    <button onClick={() => setSelected(cam)} className="w-7 h-7 rounded-lg bg-slate-50 dark:bg-navy-700 flex items-center justify-center text-slate-500 hover:text-blue-500"><Eye size={12} /></button>
                    <button onClick={() => deleteCam(cam.id)} className="w-7 h-7 rounded-lg bg-slate-50 dark:bg-navy-700 flex items-center justify-center text-slate-500 hover:text-red-500"><Trash2 size={12} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {view === "recorders" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {recorders.map((rec) => (
            <div key={rec.id} className="card p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
                    <Server size={24} className="text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white">{rec.name}</h3>
                    <p className="text-[11px] text-slate-500">{rec.type} · {rec.id}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-medium border bg-emerald-50 text-emerald-700 border-emerald-200">
                  <Wifi size={10} /> {rec.connectionStatus}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-4">
                <Info label="IP" value={`${rec.ipAddress}:${rec.port}`} />
                <Info label="Channels" value={`${rec.usedChannels} / ${rec.channels} used`} />
                <Info label="Storage" value={`${rec.storageUsed} / ${rec.storageTotal}`} />
                <Info label="Last Sync" value={rec.lastSync} />
              </div>
            </div>
          ))}
        </div>
      )}

      {view === "live" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cameras.filter((c) => c.status === "ONLINE").map((cam) => (
            <div key={cam.id} className="card overflow-hidden">
              <div className="relative bg-slate-900 aspect-video flex items-center justify-center">
                <div className="text-center">
                  <div className="w-14 h-14 mx-auto rounded-xl bg-slate-800/80 flex items-center justify-center border border-slate-700/60">
                    <Camera size={24} className="text-emerald-400" />
                  </div>
                  <p className="text-[10px] text-white/60 mt-2 font-mono">{cam.id}</p>
                </div>
                <span className="absolute top-2 left-2 flex items-center gap-1 text-[10px] font-medium bg-red-500/20 text-red-300 px-2 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" /> LIVE
                </span>
              </div>
              <div className="p-3">
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">{cam.name}</h3>
                <p className="text-[11px] text-slate-500 mt-0.5">{cam.location}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {view === "settings" && (
        <div className="card p-6">
          <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
            <Settings size={18} className="text-gold" /> CCTV System Settings
          </h3>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-navy-800/50">
              <label className="block text-[12px] font-semibold text-slate-600 dark:text-slate-300 mb-1">Video Retention Policy</label>
              <select className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold">
                <option>30 days</option><option>60 days</option><option>90 days</option>
              </select>
            </div>
            {["Motion detection alerts", "AI-based face recognition", "License plate recognition"].map((setting) => (
              <div key={setting} className="p-4 rounded-xl bg-slate-50 dark:bg-navy-800/50">
                <label className="flex items-center gap-2 text-[12px] font-semibold text-slate-600 dark:text-slate-300">
                  <input type="checkbox" className="rounded border-slate-300" defaultChecked={setting !== "License plate recognition"} /> {setting}
                </label>
              </div>
            ))}
            <div className="flex justify-end">
              <button onClick={() => showToast("Settings saved")} className="px-4 py-2 rounded-lg bg-gold text-navy-950 text-[12px] font-semibold">Save Settings</button>
            </div>
          </div>
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={() => setSelected(null)}>
          <div className="bg-white dark:bg-navy-900 rounded-2xl p-6 shadow-xl w-full max-w-md mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[15px] font-bold text-slate-800 dark:text-white">Camera Details</h3>
              <button onClick={() => setSelected(null)} className="p-1 rounded-lg hover:bg-slate-100"><X size={16} className="text-slate-400" /></button>
            </div>
            <div className="space-y-3">
              <Info label="Camera Name" value={selected.name} />
              <div className="grid grid-cols-2 gap-3">
                <Info label="Location" value={selected.location} />
                <Info label="IP Address" value={selected.ipAddress} />
                <Info label="RTSP URL" value={selected.rtspUrl} />
                <Info label="Status" value={selected.status} />
              </div>
            </div>
          </div>
        </div>
      )}

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={() => setShowAdd(false)}>
          <div className="bg-white dark:bg-navy-900 rounded-2xl p-6 shadow-xl w-full max-w-lg mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[15px] font-bold text-slate-800 dark:text-white">Add CCTV Camera</h3>
              <button onClick={() => setShowAdd(false)} className="p-1 rounded-lg hover:bg-slate-100"><X size={16} className="text-slate-400" /></button>
            </div>
            <div className="space-y-4">
              <input placeholder="Camera Name" className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold" />
              <input placeholder="Location" className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold" />
              <div className="grid grid-cols-2 gap-3">
                <input placeholder="IP Address" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold" />
                <input placeholder="RTSP Port" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold" />
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 mt-6 pt-4 border-t border-slate-100">
              <button onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-lg border border-slate-200 text-[12px] font-semibold text-slate-600">Cancel</button>
              <button onClick={() => { showToast("Camera added"); setShowAdd(false); }} className="px-4 py-2 rounded-lg bg-gold text-navy-950 text-[12px] font-semibold">Add Camera</button>
            </div>
          </div>
        </div>
      )}

      <div className="text-center text-[12px] text-slate-400 pt-2 pb-1">{cameras.length} cameras | {recorders.length} recorders | CCTV Integration</div>
    </main>
  );
}

function Stat({ label, value, icon, color, bg }: { label: string; value: number; icon: React.ReactNode; color: string; bg: string }) {
  return (
    <div className={`card p-3 ${bg}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">{label}</p>
          <p className={`text-xl font-bold mt-0.5 ${color}`}>{value}</p>
        </div>
        <div className="text-slate-400">{icon}</div>
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-3 rounded-lg bg-slate-50 dark:bg-navy-800/50">
      <p className="text-[10px] text-slate-500">{label}</p>
      <p className="text-[12px] font-medium text-slate-700 dark:text-slate-200 mt-0.5 break-all">{value}</p>
    </div>
  );
}