"use client";

import { useMemo, useState } from "react";
import {
  Layers,
  Plus,
  Search,
  Edit3,
  Trash2,
  Eye,
  X,
  Users,
  Building2,
  Wifi,
  ShieldAlert,
  ClipboardCheck,
  Clock,
  AlertTriangle,
  DoorOpen,
  Ban,
  Megaphone,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

interface FloorNotice {
  title: string;
  date: string;
  priority: "High" | "Medium" | "Low";
}

interface Floor {
  id: string;
  floorNumber: number;
  floorName: string;
  block: string;
  blockCode: string;
  capacity: number;
  totalBeds: number;
  occupiedBeds: number;
  warden: string;
  status: "Active" | "Under Maintenance" | "Inactive";
  maintenanceStatus: "Good" | "Fair" | "Needs Repair";
  cleaningSchedule: string;
  emergencyExitInfo: string;
  amenities: string[];
  notices: FloorNotice[];
  restrictedAccess: boolean;
}

const FLOORS: Floor[] = [
  // Aravind Block (A) - 5 floors
  { id: "FLR-001", floorNumber: 1, floorName: "Ground Floor", block: "Aravind Block", blockCode: "A", capacity: 40, totalBeds: 40, occupiedBeds: 38, warden: "Mr. Sharma", status: "Active", maintenanceStatus: "Good", cleaningSchedule: "Daily 6:00 AM & 6:00 PM", emergencyExitInfo: "2 exits at North and South corridors. Fire extinguisher at stairwell A.", amenities: ["Common Room", "Water Cooler", "Wheelchair Access", "Fire Extinguisher"], notices: [{ title: "Floor meeting on Saturday 5 PM", date: "2026-07-25", priority: "Medium" }], restrictedAccess: false },
  { id: "FLR-002", floorNumber: 2, floorName: "First Floor", block: "Aravind Block", blockCode: "A", capacity: 40, totalBeds: 40, occupiedBeds: 36, warden: "Mr. Sharma", status: "Active", maintenanceStatus: "Good", cleaningSchedule: "Daily 7:00 AM & 7:00 PM", emergencyExitInfo: "2 exits. Emergency ladder at East wing.", amenities: ["Common Room", "WiFi", "Water Cooler"], notices: [], restrictedAccess: false },
  { id: "FLR-003", floorNumber: 3, floorName: "Second Floor", block: "Aravind Block", blockCode: "A", capacity: 40, totalBeds: 40, occupiedBeds: 40, warden: "Mr. Sharma", status: "Active", maintenanceStatus: "Good", cleaningSchedule: "Daily 7:00 AM & 7:00 PM", emergencyExitInfo: "2 exits. Fire alarm system installed.", amenities: ["Common Room", "WiFi", "Water Cooler", "Vending Machine"], notices: [{ title: "Fire drill on 28th July", date: "2026-07-28", priority: "High" }], restrictedAccess: false },
  { id: "FLR-004", floorNumber: 4, floorName: "Third Floor", block: "Aravind Block", blockCode: "A", capacity: 40, totalBeds: 40, occupiedBeds: 34, warden: "Mr. Sharma", status: "Active", maintenanceStatus: "Fair", cleaningSchedule: "Daily 8:00 AM & 6:00 PM", emergencyExitInfo: "2 exits. Emergency break glass at East exit.", amenities: ["Common Room", "WiFi", "Water Cooler", "CCTV"], notices: [], restrictedAccess: false },
  { id: "FLR-005", floorNumber: 5, floorName: "Fourth Floor", block: "Aravind Block", blockCode: "A", capacity: 40, totalBeds: 40, occupiedBeds: 32, warden: "Mr. Sharma", status: "Active", maintenanceStatus: "Needs Repair", cleaningSchedule: "Daily 8:00 AM & 5:00 PM", emergencyExitInfo: "2 exits. Roof access for emergency helicopter landing.", amenities: ["Common Room", "WiFi", "Water Cooler", "Solar Panels"], notices: [{ title: "Water pipe repair on 30th July", date: "2026-07-30", priority: "High" }], restrictedAccess: true },

  // Vishnu Block (B) - 4 floors
  { id: "FLR-006", floorNumber: 1, floorName: "Ground Floor", block: "Vishnu Block", blockCode: "B", capacity: 40, totalBeds: 40, occupiedBeds: 38, warden: "Mrs. Singh", status: "Active", maintenanceStatus: "Good", cleaningSchedule: "Daily 6:30 AM & 6:30 PM", emergencyExitInfo: "2 exits at front and back. Fire hose at stairwell B.", amenities: ["Common Room", "Gym", "Water Cooler", "WiFi", "Fire Extinguisher"], notices: [{ title: "Gym maintenance on 26th July", date: "2026-07-26", priority: "Low" }], restrictedAccess: false },
  { id: "FLR-007", floorNumber: 2, floorName: "First Floor", block: "Vishnu Block", blockCode: "B", capacity: 40, totalBeds: 40, occupiedBeds: 40, warden: "Mrs. Singh", status: "Active", maintenanceStatus: "Good", cleaningSchedule: "Daily 7:00 AM & 7:00 PM", emergencyExitInfo: "2 exits. Smoke detectors on all corridors.", amenities: ["Common Room", "WiFi", "Water Cooler"], notices: [], restrictedAccess: false },
  { id: "FLR-008", floorNumber: 3, floorName: "Second Floor", block: "Vishnu Block", blockCode: "B", capacity: 40, totalBeds: 40, occupiedBeds: 36, warden: "Mrs. Singh", status: "Active", maintenanceStatus: "Fair", cleaningSchedule: "Daily 7:30 AM & 6:30 PM", emergencyExitInfo: "2 exits. Emergency lighting installed.", amenities: ["Common Room", "WiFi", "Water Cooler", "Study Room"], notices: [], restrictedAccess: false },
  { id: "FLR-009", floorNumber: 4, floorName: "Third Floor", block: "Vishnu Block", blockCode: "B", capacity: 40, totalBeds: 40, occupiedBeds: 36, warden: "Mrs. Singh", status: "Active", maintenanceStatus: "Good", cleaningSchedule: "Daily 8:00 AM & 6:00 PM", emergencyExitInfo: "2 exits. Rooftop access restricted.", amenities: ["Common Room", "WiFi", "Water Cooler", "Terrace Access"], notices: [], restrictedAccess: true },

  // Shiva Block (C) - 6 floors
  { id: "FLR-010", floorNumber: 1, floorName: "Ground Floor", block: "Shiva Block", blockCode: "C", capacity: 48, totalBeds: 48, occupiedBeds: 44, warden: "Mr. Patel", status: "Active", maintenanceStatus: "Good", cleaningSchedule: "Daily 6:00 AM & 6:00 PM", emergencyExitInfo: "3 exits. Full fire suppression system. Sprinklers active.", amenities: ["Common Room", "WiFi", "Water Cooler", "CCTV", "Fire Sprinklers", "Wheelchair Access"], notices: [], restrictedAccess: false },
  { id: "FLR-011", floorNumber: 2, floorName: "First Floor", block: "Shiva Block", blockCode: "C", capacity: 48, totalBeds: 48, occupiedBeds: 40, warden: "Mr. Patel", status: "Active", maintenanceStatus: "Good", cleaningSchedule: "Daily 7:00 AM & 7:00 PM", emergencyExitInfo: "3 exits. Fire alarm panel on this floor.", amenities: ["Common Room", "WiFi", "Water Cooler", "CCTV"], notices: [], restrictedAccess: false },
  { id: "FLR-012", floorNumber: 3, floorName: "Second Floor", block: "Shiva Block", blockCode: "C", capacity: 48, totalBeds: 48, occupiedBeds: 48, warden: "Mr. Patel", status: "Active", maintenanceStatus: "Good", cleaningSchedule: "Daily 7:00 AM & 7:00 PM", emergencyExitInfo: "3 exits. Emergency evacuation plan posted.", amenities: ["Common Room", "WiFi", "Water Cooler", "TV Room", "CCTV"], notices: [{ title: "Electrical maintenance - power shutdown 2-4 PM on 29th", date: "2026-07-29", priority: "High" }], restrictedAccess: false },
  { id: "FLR-013", floorNumber: 4, floorName: "Third Floor", block: "Shiva Block", blockCode: "C", capacity: 48, totalBeds: 48, occupiedBeds: 38, warden: "Mr. Patel", status: "Active", maintenanceStatus: "Fair", cleaningSchedule: "Daily 8:00 AM & 6:00 PM", emergencyExitInfo: "3 exits. Fire extinguisher at each end.", amenities: ["Common Room", "WiFi", "Water Cooler", "Study Room"], notices: [], restrictedAccess: false },
  { id: "FLR-014", floorNumber: 5, floorName: "Fourth Floor", block: "Shiva Block", blockCode: "C", capacity: 48, totalBeds: 48, occupiedBeds: 36, warden: "Mr. Patel", status: "Active", maintenanceStatus: "Needs Repair", cleaningSchedule: "Daily 8:00 AM & 5:30 PM", emergencyExitInfo: "2 exits. East stairwell under renovation - use West exit.", amenities: ["Common Room", "WiFi", "Water Cooler"], notices: [{ title: "Stairwell renovation in progress", date: "2026-07-22", priority: "Medium" }], restrictedAccess: true },
  { id: "FLR-015", floorNumber: 6, floorName: "Fifth Floor", block: "Shiva Block", blockCode: "C", capacity: 48, totalBeds: 48, occupiedBeds: 44, warden: "Mr. Patel", status: "Active", maintenanceStatus: "Fair", cleaningSchedule: "Daily 9:00 AM & 6:00 PM", emergencyExitInfo: "2 exits. Rooftop has helipad access.", amenities: ["Common Room", "WiFi", "Water Cooler", "Solar Panels", "Terrace Garden"], notices: [{ title: "Terrace garden watering schedule change", date: "2026-07-24", priority: "Low" }], restrictedAccess: false },

  // New Girls Block (G) - 2 floors
  { id: "FLR-016", floorNumber: 1, floorName: "Ground Floor", block: "New Girls Block", blockCode: "G", capacity: 48, totalBeds: 48, occupiedBeds: 44, warden: "Mrs. Reddy", status: "Active", maintenanceStatus: "Good", cleaningSchedule: "Daily 6:00 AM & 7:00 PM", emergencyExitInfo: "4 exits. Panic buttons installed at each exit.", amenities: ["Common Room", "WiFi", "Water Cooler", "CCTV", "Laundry", "Gym", "Fire Sprinklers"], notices: [], restrictedAccess: false },
  { id: "FLR-017", floorNumber: 2, floorName: "First Floor", block: "New Girls Block", blockCode: "G", capacity: 48, totalBeds: 48, occupiedBeds: 40, warden: "Mrs. Reddy", status: "Active", maintenanceStatus: "Good", cleaningSchedule: "Daily 7:00 AM & 7:00 PM", emergencyExitInfo: "4 exits. Emergency contact list posted at each stairwell.", amenities: ["Common Room", "WiFi", "Water Cooler", "CCTV", "Laundry", "Study Room"], notices: [], restrictedAccess: false },

  // Old Hostel Block (O) - 1 floor
  { id: "FLR-018", floorNumber: 1, floorName: "Ground Floor", block: "Old Hostel Block", blockCode: "O", capacity: 32, totalBeds: 32, occupiedBeds: 24, warden: "Mr. Verma", status: "Under Maintenance", maintenanceStatus: "Needs Repair", cleaningSchedule: "Alternate days 8:00 AM", emergencyExitInfo: "1 exit at main entrance. Back staircase blocked - do not use.", amenities: ["Common Room", "Water Cooler"], notices: [{ title: "Renovation work in progress - expect noise", date: "2026-07-20", priority: "High" }, { title: "Alternate accommodation available", date: "2026-07-21", priority: "High" }], restrictedAccess: true },
];

const statusColors: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "Under Maintenance": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Inactive: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
};

const maintColors: Record<string, string> = {
  Good: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Fair: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  "Needs Repair": "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

const priorityColors: Record<string, string> = {
  High: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Medium: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Low: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
};

export default function FloorsPage() {
  const [query, setQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("All");
  const [filterBlock, setFilterBlock] = useState<string>("All");
  const [selectedFloor, setSelectedFloor] = useState<Floor>(FLOORS[0]);
  const [showDetail, setShowDetail] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [floors, setFloors] = useState<Floor[]>(FLOORS);
  const [editForm, setEditForm] = useState<Floor>(FLOORS[0]);
  const [deleteTarget, setDeleteTarget] = useState<Floor | null>(null);

  const blocks = Array.from(new Set(floors.map((f) => f.block)));
  const totalCapacity = floors.reduce((acc, f) => acc + f.capacity, 0);
  const totalBeds = floors.reduce((acc, f) => acc + f.totalBeds, 0);
  const occupiedBeds = floors.reduce((acc, f) => acc + f.occupiedBeds, 0);
  const underMaint = floors.filter((f) => f.status === "Under Maintenance" || f.maintenanceStatus === "Needs Repair").length;

  const filtered = useMemo(() => {
    return floors.filter((f) => {
      const mq = `${f.floorName} ${f.block} ${f.warden} ${f.floorNumber}`.toLowerCase().includes(query.toLowerCase());
      const ms = filterStatus === "All" || f.status === filterStatus;
      const mb = filterBlock === "All" || f.block === filterBlock;
      return mq && ms && mb;
    });
  }, [query, filterStatus, filterBlock, floors]);

  const openEditForm = (f: Floor) => {
    setEditForm({ ...f });
    setShowEditForm(true);
  };

  const handleEditChange = (field: keyof Floor, value: string | number | boolean) => {
    setEditForm((prev) => ({ ...prev, [field]: value }));
  };

  const saveEdit = () => {
    setFloors((prev) => prev.map((f) => (f.id === editForm.id ? editForm : f)));
    setShowEditForm(false);
  };

  const confirmDelete = () => {
    if (deleteTarget) {
      setFloors((prev) => prev.filter((f) => f.id !== deleteTarget.id));
      setShowDeleteConfirm(false);
      setDeleteTarget(null);
    }
  };

  const occupPct = Math.round((occupiedBeds / totalBeds) * 100);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Hostel Management · Floor Management" />

      {/* KPI Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <StatCard icon={<Layers size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Floors" value={String(floors.length)} delta="All floors" deltaTone="neutral" />
        <StatCard icon={<Users size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Total Capacity" value={String(totalCapacity)} delta="Total bed capacity" deltaTone="up" />
        <StatCard icon={<Users size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Occupied Beds" value={String(occupiedBeds)} delta={`${occupPct}% occupancy`} deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Available Beds" value={String(totalBeds - occupiedBeds)} delta="Ready for allotment" deltaTone="up" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Needs Attention" value={String(underMaint)} delta="Floors needing repair" deltaTone="down" />
      </div>

      {/* Main Table */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Floors</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filtered.length} floor(s)</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search floors..."
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <select
              value={filterBlock}
              onChange={(e) => setFilterBlock(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            >
              <option value="All">All Blocks</option>
              {blocks.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Under Maintenance">Under Maintenance</option>
              <option value="Inactive">Inactive</option>
            </select>
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-1.5 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition"
            >
              <Plus size={14} /> Create Floor
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Floor</th>
                <th className="px-4 py-3 font-semibold">Block</th>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Capacity</th>
                <th className="px-4 py-3 font-semibold">Beds</th>
                <th className="px-4 py-3 font-semibold">Occupancy</th>
                <th className="px-4 py-3 font-semibold">Warden</th>
                <th className="px-4 py-3 font-semibold">Maintenance</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map((f) => {
                const pct = Math.round((f.occupiedBeds / f.totalBeds) * 100);
                return (
                  <tr
                    key={f.id}
                    className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg gold-gradient text-[10px] font-bold text-navy-950">
                          {f.floorNumber}
                        </span>
                        <div>
                          <p className="font-semibold text-slate-700 dark:text-slate-100">{f.blockCode}-{f.floorNumber}</p>
                          <p className="text-[11px] text-slate-400">{f.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{f.block}</td>
                    <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{f.floorName}</td>
                    <td className="px-4 py-3">{f.capacity}</td>
                    <td className="px-4 py-3">{f.occupiedBeds}/{f.totalBeds}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 rounded-full bg-slate-200 dark:bg-navy-600 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${pct >= 90 ? "bg-rose-500" : pct >= 70 ? "bg-amber-500" : "bg-emerald-500"}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-[11px] font-medium text-slate-500">{pct}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{f.warden}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${maintColors[f.maintenanceStatus]}`}>
                        {f.maintenanceStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[f.status]}`}>
                        {f.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <button
                          onClick={() => { setSelectedFloor(f); setShowDetail(true); }}
                          className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"
                          title="View"
                        >
                          <Eye size={14} className="text-slate-500" />
                        </button>
                        <button
                          onClick={() => openEditForm(f)}
                          className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"
                          title="Edit"
                        >
                          <Edit3 size={14} className="text-slate-500" />
                        </button>
                        <button
                          onClick={() => { setDeleteTarget(f); setShowDeleteConfirm(true); }}
                          className="rounded-lg border border-slate-200 p-1.5 hover:bg-rose-50 dark:border-navy-600 dark:hover:bg-rose-900/20 transition"
                          title="Delete"
                        >
                          <Trash2 size={14} className="text-rose-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Detail Modal */}
      {showDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">
                {selectedFloor.floorName} &middot; {selectedFloor.blockCode}-{selectedFloor.floorNumber}
              </h3>
              <button
                onClick={() => setShowDetail(false)}
                className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"
              >
                <X size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              {/* Header Info */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl gold-gradient text-lg font-bold text-navy-950">
                    {selectedFloor.blockCode}
                  </span>
                  <div>
                    <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{selectedFloor.floorName}</h4>
                    <p className="text-[12px] text-slate-500">{selectedFloor.block} &middot; Floor {selectedFloor.floorNumber}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-1 items-end">
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[selectedFloor.status]}`}>
                    {selectedFloor.status}
                  </span>
                  {selectedFloor.restrictedAccess && (
                    <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">
                      <Ban size={12} /> Restricted Access
                    </span>
                  )}
                </div>
              </div>

              {/* Floor Details Grid */}
              <div className="grid grid-cols-2 gap-3">
                <ProfileField label="Floor Number" value={String(selectedFloor.floorNumber)} />
                <ProfileField label="Floor Name" value={selectedFloor.floorName} />
                <ProfileField label="Block" value={selectedFloor.block} />
                <ProfileField label="Block Code" value={selectedFloor.blockCode} />
                <ProfileField label="Total Capacity" value={String(selectedFloor.capacity)} />
                <ProfileField label="Beds" value={`${selectedFloor.occupiedBeds} / ${selectedFloor.totalBeds}`} />
                <ProfileField label="Floor Warden" value={selectedFloor.warden} />
                <ProfileField label="Maintenance Status" value={selectedFloor.maintenanceStatus} />
                <div className="sm:col-span-2">
                  <ProfileField label="Cleaning Schedule" value={selectedFloor.cleaningSchedule} />
                </div>
                <div className="sm:col-span-2">
                  <ProfileField label="Emergency Exit Information" value={selectedFloor.emergencyExitInfo} />
                </div>
              </div>

              {/* Amenities */}
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1 flex items-center gap-1">
                  <Wifi size={12} /> Floor Amenities
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedFloor.amenities.map((a) => (
                    <span
                      key={a}
                      className="inline-flex rounded-full bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300 px-2.5 py-1 text-[10px] font-semibold"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>

              {/* Floor Notices */}
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1 flex items-center gap-1">
                  <Megaphone size={12} /> Floor Notices
                </p>
                {selectedFloor.notices.length > 0 ? (
                  <div className="space-y-2">
                    {selectedFloor.notices.map((n, i) => (
                      <div
                        key={i}
                        className="flex items-start justify-between p-3 rounded-lg border border-slate-100 dark:border-navy-700/60"
                      >
                        <div>
                          <p className="text-[12px] font-semibold text-slate-700 dark:text-slate-200">{n.title}</p>
                          <p className="text-[11px] text-slate-400 mt-0.5">{n.date}</p>
                        </div>
                        <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${priorityColors[n.priority]}`}>
                          {n.priority}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[12px] text-slate-400 italic">No active notices</p>
                )}
              </div>

              {/* Restricted Access */}
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1 flex items-center gap-1">
                  <ShieldAlert size={12} /> Restricted Access
                </p>
                {selectedFloor.restrictedAccess ? (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300">
                    <Ban size={14} />
                    <span className="text-[12px] font-medium">This floor has restricted access. Special permission required.</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 size={14} />
                    <span className="text-[12px] font-medium">Open access floor. No restrictions.</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Floor Modal */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Create New Floor</h3>
              <button
                onClick={() => setShowAddForm(false)}
                className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"
              >
                <X size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              {/* Row 1: Floor Number & Floor Name */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Floor Number</label>
                  <input
                    type="number"
                    placeholder="e.g. 1"
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Floor Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Ground Floor"
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                  />
                </div>
              </div>

              {/* Row 2: Block & Capacity */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Block</label>
                  <select className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                    {blocks.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Floor Capacity</label>
                  <input
                    type="number"
                    placeholder="e.g. 40"
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                  />
                </div>
              </div>

              {/* Row 3: Warden */}
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Floor Warden / Supervisor</label>
                <input
                  type="text"
                  placeholder="e.g. Mr. Sharma"
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                />
              </div>

              {/* Row 4: Status & Maintenance */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Status</label>
                  <select className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                    <option value="Active">Active</option>
                    <option value="Under Maintenance">Under Maintenance</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Maintenance Status</label>
                  <select className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                    <option value="Good">Good</option>
                    <option value="Fair">Fair</option>
                    <option value="Needs Repair">Needs Repair</option>
                  </select>
                </div>
              </div>

              {/* Row 5: Cleaning Schedule */}
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Floor Cleaning Schedule</label>
                <input
                  type="text"
                  placeholder="e.g. Daily 6:00 AM & 6:00 PM"
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                />
              </div>

              {/* Row 6: Emergency Exit */}
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Emergency Exit Information</label>
                <textarea
                  placeholder="e.g. 2 exits at North and South corridors"
                  rows={2}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200 resize-none"
                />
              </div>

              {/* Row 7: Amenities */}
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Floor Amenities</label>
                <input
                  type="text"
                  placeholder="e.g. WiFi, Common Room, CCTV (comma separated)"
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                />
              </div>

              {/* Row 8: Notices */}
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Floor Notices</label>
                <textarea
                  placeholder="e.g. Floor meeting Saturday 5PM | Fire drill 28th July (one per line)"
                  rows={2}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200 resize-none"
                />
              </div>

              {/* Row 9: Restricted Access */}
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Restricted Access</label>
                <div className="mt-1 flex items-center gap-3">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="restricted" className="text-gold focus:ring-gold" />
                    <span className="text-[12px] text-slate-700 dark:text-slate-200">Yes - Restricted</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="restricted" defaultChecked className="text-gold focus:ring-gold" />
                    <span className="text-[12px] text-slate-700 dark:text-slate-200">No - Open Access</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-5 border-t border-slate-100 dark:border-navy-700/60 flex gap-3 justify-end">
              <button
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 text-[12px] font-semibold text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-800 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 text-[12px] font-semibold gold-gradient text-navy-950 rounded-lg hover:brightness-105 transition"
              >
                Create Floor
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Floor Modal */}
      {showEditForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Edit Floor</h3>
              <button onClick={() => setShowEditForm(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><X size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Floor Number</label>
                  <input type="number" value={editForm.floorNumber} onChange={(e) => handleEditChange("floorNumber", Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Floor Name</label>
                  <input type="text" value={editForm.floorName} onChange={(e) => handleEditChange("floorName", e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Block</label>
                  <select value={editForm.block} onChange={(e) => handleEditChange("block", e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                    {blocks.map((b) => (<option key={b} value={b}>{b}</option>))}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Capacity</label>
                  <input type="number" value={editForm.capacity} onChange={(e) => handleEditChange("capacity", Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Warden</label>
                <input type="text" value={editForm.warden} onChange={(e) => handleEditChange("warden", e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Status</label>
                  <select value={editForm.status} onChange={(e) => handleEditChange("status", e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                    <option value="Active">Active</option>
                    <option value="Under Maintenance">Under Maintenance</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Maintenance</label>
                  <select value={editForm.maintenanceStatus} onChange={(e) => handleEditChange("maintenanceStatus", e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                    <option value="Good">Good</option>
                    <option value="Fair">Fair</option>
                    <option value="Needs Repair">Needs Repair</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Cleaning Schedule</label>
                <input type="text" value={editForm.cleaningSchedule} onChange={(e) => handleEditChange("cleaningSchedule", e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Emergency Exit Info</label>
                <textarea rows={2} value={editForm.emergencyExitInfo} onChange={(e) => handleEditChange("emergencyExitInfo", e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200 resize-none" />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Restricted Access</label>
                <div className="mt-1 flex items-center gap-3">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" checked={editForm.restrictedAccess} onChange={() => handleEditChange("restrictedAccess", true)} className="text-gold focus:ring-gold" />
                    <span className="text-[12px] text-slate-700 dark:text-slate-200">Yes - Restricted</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" checked={!editForm.restrictedAccess} onChange={() => handleEditChange("restrictedAccess", false)} className="text-gold focus:ring-gold" />
                    <span className="text-[12px] text-slate-700 dark:text-slate-200">No - Open Access</span>
                  </label>
                </div>
              </div>
            </div>
            <div className="p-5 border-t border-slate-100 dark:border-navy-700/60 flex gap-3 justify-end">
              <button onClick={() => setShowEditForm(false)} className="px-4 py-2 text-[12px] font-semibold text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-800 transition">Cancel</button>
              <button onClick={saveEdit} className="px-4 py-2 text-[12px] font-semibold gold-gradient text-navy-950 rounded-lg hover:brightness-105 transition">Save Changes</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2">
                <AlertTriangle size={16} className="text-rose-500" /> Delete Floor
              </h3>
              <button onClick={() => setShowDeleteConfirm(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><X size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5">
              <p className="text-[13px] text-slate-600 dark:text-slate-300">
                Are you sure you want to delete <span className="font-semibold text-slate-800 dark:text-white">{deleteTarget.floorName}</span> ({deleteTarget.blockCode}-{deleteTarget.floorNumber})? This action cannot be undone.
              </p>
            </div>
            <div className="p-5 border-t border-slate-100 dark:border-navy-700/60 flex gap-3 justify-end">
              <button onClick={() => setShowDeleteConfirm(false)} className="px-4 py-2 text-[12px] font-semibold text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-800 transition">Cancel</button>
              <button onClick={confirmDelete} className="px-4 py-2 text-[12px] font-semibold bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition">Delete</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

