"use client";

import { useMemo, useState } from "react";
import { Building2, Plus, Search, Edit3, Trash2, Eye, X, MapPin, Layers, Users, AlertTriangle } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

interface Building {
  id: string;
  name: string;
  code: string;
  floors: number;
  totalRooms: number;
  occupiedRooms: number;
  totalBeds: number;
  occupiedBeds: number;
  warden: string;
  address: string;
  status: "Active" | "Under Maintenance" | "Inactive";
  amenities: string[];
  established: string;
}

const BUILDINGS: Building[] = [
  { id: "BLD-001", name: "Aravind Block", code: "A", floors: 5, totalRooms: 50, occupiedRooms: 45, totalBeds: 200, occupiedBeds: 180, warden: "Mr. Sharma", address: "North Campus, Main Gate", status: "Active", amenities: ["Elevator", "WiFi", "Common Room", "Water Cooler", "Solar"], established: "2018" },
  { id: "BLD-002", name: "Vishnu Block", code: "B", floors: 4, totalRooms: 40, occupiedRooms: 38, totalBeds: 160, occupiedBeds: 150, warden: "Mrs. Singh", address: "East Campus, Near Library", status: "Active", amenities: ["WiFi", "Common Room", "Gym", "Water Cooler"], established: "2019" },
  { id: "BLD-003", name: "Shiva Block", code: "C", floors: 6, totalRooms: 72, occupiedRooms: 60, totalBeds: 288, occupiedBeds: 240, warden: "Mr. Patel", address: "West Campus, Near Mess", status: "Active", amenities: ["Elevator", "WiFi", "Common Room", "CCTV", "Gym", "Solar"], established: "2020" },
  { id: "BLD-004", name: "Krishna Block", code: "D", floors: 3, totalRooms: 36, occupiedRooms: 36, totalBeds: 144, occupiedBeds: 144, warden: "Mrs. Gupta", address: "South Campus, Near Playground", status: "Active", amenities: ["WiFi", "Common Room", "Water Cooler"], established: "2019" },
  { id: "BLD-005", name: "Old Hostel Block", code: "O", floors: 3, totalRooms: 24, occupiedRooms: 18, totalBeds: 96, occupiedBeds: 70, warden: "Mr. Verma", address: "Main Campus Behind Admin", status: "Under Maintenance", amenities: ["Common Room", "Water Cooler"], established: "2015" },
  { id: "BLD-006", name: "New Girls Block", code: "G", floors: 7, totalRooms: 84, occupiedRooms: 72, totalBeds: 336, occupiedBeds: 288, warden: "Mrs. Reddy", address: "North Campus, Near Gate 2", status: "Active", amenities: ["Elevator", "WiFi", "Common Room", "CCTV", "Gym", "Solar", "Laundry"], established: "2022" },
];

const statusColors: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "Under Maintenance": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Inactive: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
};

export default function BuildingsPage() {
  const [query, setQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("All");
  const [selectedBld, setSelectedBld] = useState<Building>(BUILDINGS[0]);
  const [showDetail, setShowDetail] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [buildings, setBuildings] = useState<Building[]>(BUILDINGS);
  const [editForm, setEditForm] = useState<Building>(BUILDINGS[0]);
  const [deleteTarget, setDeleteTarget] = useState<Building | null>(null);

  const totalRooms = buildings.reduce((acc, b) => acc + b.totalRooms, 0);
  const totalBeds = buildings.reduce((acc, b) => acc + b.totalBeds, 0);
  const occupiedBeds = buildings.reduce((acc, b) => acc + b.occupiedBeds, 0);

  const filtered = useMemo(() => {
    return buildings.filter((b) => {
      const mq = `${b.name} ${b.code} ${b.warden}`.toLowerCase().includes(query.toLowerCase());
      const ms = filterStatus === "All" || b.status === filterStatus;
      return mq && ms;
    });
  }, [query, filterStatus, buildings]);

  const occupPct = Math.round((occupiedBeds / totalBeds) * 100);

  const openEditForm = (b: Building) => {
    setEditForm({ ...b });
    setShowEditForm(true);
  };

  const handleEditChange = (field: keyof Building, value: string | number) => {
    setEditForm((prev) => ({ ...prev, [field]: value }));
  };

  const saveEdit = () => {
    setBuildings((prev) => prev.map((b) => (b.id === editForm.id ? editForm : b)));
    setShowEditForm(false);
  };

  const confirmDelete = () => {
    if (deleteTarget) {
      setBuildings((prev) => prev.filter((b) => b.id !== deleteTarget.id));
      setShowDeleteConfirm(false);
      setDeleteTarget(null);
    }
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Hostel Management · Building Management" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Building2 size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Buildings" value={String(buildings.length)} delta="All blocks" deltaTone="neutral" />
        <StatCard icon={<Layers size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Total Rooms" value={String(totalRooms)} delta="Across all blocks" deltaTone="up" />
        <StatCard icon={<Users size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Total Beds" value={String(totalBeds)} delta={`${occupPct}% occupied`} deltaTone="neutral" />
        <StatCard icon={<MapPin size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Occupied Beds" value={String(occupiedBeds)} delta={`${totalBeds - occupiedBeds} available`} deltaTone="down" />
      </div>

      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Buildings / Blocks</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filtered.length} block(s)</p>
          </div>
          <div className="flex gap-2">
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search blocks..." className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Under Maintenance">Under Maintenance</option>
              <option value="Inactive">Inactive</option>
            </select>
            <button onClick={() => setShowAddForm(true)} className="flex items-center gap-1.5 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition">
              <Plus size={14} /> Add Block
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Block</th>
                <th className="px-4 py-3 font-semibold">Floors</th>
                <th className="px-4 py-3 font-semibold">Rooms</th>
                <th className="px-4 py-3 font-semibold">Beds</th>
                <th className="px-4 py-3 font-semibold">Occupancy</th>
                <th className="px-4 py-3 font-semibold">Warden</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map((b) => {
                const pct = Math.round((b.occupiedBeds / b.totalBeds) * 100);
                return (
                  <tr key={b.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg gold-gradient text-[10px] font-bold text-navy-950">{b.code}</span>
                        <div>
                          <p className="font-semibold text-slate-700 dark:text-slate-100">{b.name}</p>
                          <p className="text-[11px] text-slate-400">{b.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{b.floors}</td>
                    <td className="px-4 py-3">{b.occupiedRooms}/{b.totalRooms}</td>
                    <td className="px-4 py-3">{b.occupiedBeds}/{b.totalBeds}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 rounded-full bg-slate-200 dark:bg-navy-600 overflow-hidden">
                          <div className={`h-full rounded-full ${pct >= 90 ? "bg-rose-500" : pct >= 70 ? "bg-amber-500" : "bg-emerald-500"}`} style={{ width: `${pct}%` }} />
                        </div>
                        <span className="text-[11px] font-medium text-slate-500">{pct}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{b.warden}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[b.status]}`}>{b.status}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <button onClick={() => { setSelectedBld(b); setShowDetail(true); }} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="View"><Eye size={14} className="text-slate-500" /></button>
                        <button onClick={() => openEditForm(b)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="Edit"><Edit3 size={14} className="text-slate-500" /></button>
                        <button onClick={() => { setDeleteTarget(b); setShowDeleteConfirm(true); }} className="rounded-lg border border-slate-200 p-1.5 hover:bg-rose-50 dark:border-navy-600 dark:hover:bg-rose-900/20 transition" title="Delete"><Trash2 size={14} className="text-rose-500" /></button>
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
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">{selectedBld.name}</h3>
              <button onClick={() => setShowDetail(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><X size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl gold-gradient text-lg font-bold text-navy-950">{selectedBld.code}</span>
                <div>
                  <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{selectedBld.name}</h4>
                  <p className="text-[12px] text-slate-500">{selectedBld.id} · {selectedBld.address}</p>
                </div>
                <span className={`ml-auto inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[selectedBld.status]}`}>{selectedBld.status}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <ProfileField label="Block Code" value={selectedBld.code} />
                <ProfileField label="Total Floors" value={String(selectedBld.floors)} />
                <ProfileField label="Total Rooms" value={`${selectedBld.occupiedRooms}/${selectedBld.totalRooms}`} />
                <ProfileField label="Total Beds" value={`${selectedBld.occupiedBeds}/${selectedBld.totalBeds}`} />
                <ProfileField label="Warden" value={selectedBld.warden} />
                <ProfileField label="Established" value={selectedBld.established} />
                <div className="sm:col-span-2">
                  <ProfileField label="Address" value={selectedBld.address} />
                </div>
                <div className="sm:col-span-2">
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Amenities</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedBld.amenities.map((a) => (
                      <span key={a} className="inline-flex rounded-full bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300 px-2.5 py-1 text-[10px] font-semibold">{a}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Block Modal */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Add New Block</h3>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Block Name</label>
                  <input type="text" placeholder="e.g. Aravind Block" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Block Code</label>
                  <input type="text" placeholder="e.g. A" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Floors</label>
                  <input type="number" placeholder="e.g. 5" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Rooms per Floor</label>
                  <input type="number" placeholder="e.g. 10" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Address</label>
                <input type="text" placeholder="e.g. North Campus, Main Gate" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Warden</label>
                <input type="text" placeholder="e.g. Mr. Sharma" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
            </div>
            <div className="p-5 border-t border-slate-100 dark:border-navy-700/60 flex gap-3 justify-end">
              <button onClick={() => setShowAddForm(false)} className="px-4 py-2 text-[12px] font-semibold text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-800 transition">Cancel</button>
              <button onClick={() => setShowAddForm(false)} className="px-4 py-2 text-[12px] font-semibold gold-gradient text-navy-950 rounded-lg hover:brightness-105 transition">Create Block</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Block Modal */}
      {showEditForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Edit Block</h3>
              <button onClick={() => setShowEditForm(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><X size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Block Name</label>
                  <input type="text" value={editForm.name} onChange={(e) => handleEditChange("name", e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Block Code</label>
                  <input type="text" value={editForm.code} onChange={(e) => handleEditChange("code", e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Floors</label>
                  <input type="number" value={editForm.floors} onChange={(e) => handleEditChange("floors", Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Total Rooms</label>
                  <input type="number" value={editForm.totalRooms} onChange={(e) => handleEditChange("totalRooms", Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Total Beds</label>
                  <input type="number" value={editForm.totalBeds} onChange={(e) => handleEditChange("totalBeds", Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Warden</label>
                  <input type="text" value={editForm.warden} onChange={(e) => handleEditChange("warden", e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Address</label>
                <input type="text" value={editForm.address} onChange={(e) => handleEditChange("address", e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Status</label>
                <select value={editForm.status} onChange={(e) => handleEditChange("status", e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                  <option value="Active">Active</option>
                  <option value="Under Maintenance">Under Maintenance</option>
                  <option value="Inactive">Inactive</option>
                </select>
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
                <AlertTriangle size={16} className="text-rose-500" /> Delete Block
              </h3>
              <button onClick={() => setShowDeleteConfirm(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><X size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5">
              <p className="text-[13px] text-slate-600 dark:text-slate-300">
                Are you sure you want to delete <span className="font-semibold text-slate-800 dark:text-white">{deleteTarget.name}</span> ({deleteTarget.code})? This action cannot be undone.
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