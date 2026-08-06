"use client";

import { useMemo, useState } from "react";
import { DoorOpen, Plus, Search, Edit3, Trash2, Eye, X, Users, BedDouble, Wifi, Tv, Snowflake, ShowerHead, Building2 } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

interface Room {
  id: string;
  roomNumber: string;
  block: string;
  floor: number;
  type: "Single" | "Double" | "Triple" | "Dormitory (4)" | "Dormitory (6)";
  totalBeds: number;
  occupiedBeds: number;
  status: "Available" | "Partially Occupied" | "Full" | "Under Maintenance";
  amenities: string[];
  monthlyRent: number;
  assignedTo: string[];
  lastCleaned: string;
}

const ROOMS: Room[] = [
  { id: "RM-001", roomNumber: "A-101", block: "Aravind Block", floor: 1, type: "Double", totalBeds: 2, occupiedBeds: 2, status: "Full", amenities: ["Attached Bathroom", "WiFi"], monthlyRent: 6000, assignedTo: ["Rahul K.", "Amit S."], lastCleaned: "22 Jul 2026" },
  { id: "RM-002", roomNumber: "A-102", block: "Aravind Block", floor: 1, type: "Double", totalBeds: 2, occupiedBeds: 1, status: "Partially Occupied", amenities: ["Attached Bathroom", "WiFi", "AC"], monthlyRent: 8000, assignedTo: ["Priya M."], lastCleaned: "21 Jul 2026" },
  { id: "RM-003", roomNumber: "A-201", block: "Aravind Block", floor: 2, type: "Single", totalBeds: 1, occupiedBeds: 1, status: "Full", amenities: ["Attached Bathroom", "WiFi", "AC", "TV"], monthlyRent: 12000, assignedTo: ["Vikram S."], lastCleaned: "20 Jul 2026" },
  { id: "RM-004", roomNumber: "B-101", block: "Vishnu Block", floor: 1, type: "Triple", totalBeds: 3, occupiedBeds: 0, status: "Available", amenities: ["Common Bathroom", "WiFi"], monthlyRent: 4000, assignedTo: [], lastCleaned: "22 Jul 2026" },
  { id: "RM-005", roomNumber: "B-201", block: "Vishnu Block", floor: 2, type: "Double", totalBeds: 2, occupiedBeds: 2, status: "Full", amenities: ["Attached Bathroom", "WiFi", "AC"], monthlyRent: 7500, assignedTo: ["Sneha R.", "Anjali T."], lastCleaned: "19 Jul 2026" },
  { id: "RM-006", roomNumber: "C-301", block: "Shiva Block", floor: 3, type: "Dormitory (4)", totalBeds: 4, occupiedBeds: 3, status: "Partially Occupied", amenities: ["Common Bathroom", "WiFi", "CCTV"], monthlyRent: 3000, assignedTo: ["Deepak P.", "Rohit G.", "Suresh N."], lastCleaned: "21 Jul 2026" },
  { id: "RM-007", roomNumber: "G-101", block: "New Girls Block", floor: 1, type: "Double", totalBeds: 2, occupiedBeds: 1, status: "Partially Occupied", amenities: ["Attached Bathroom", "WiFi", "AC", "TV", "Fridge"], monthlyRent: 10000, assignedTo: ["Meera D."], lastCleaned: "22 Jul 2026" },
  { id: "RM-008", roomNumber: "G-201", block: "New Girls Block", floor: 2, type: "Single", totalBeds: 1, occupiedBeds: 0, status: "Available", amenities: ["Attached Bathroom", "WiFi", "AC", "TV"], monthlyRent: 15000, assignedTo: [], lastCleaned: "20 Jul 2026" },
  { id: "RM-009", roomNumber: "O-101", block: "Old Hostel Block", floor: 1, type: "Dormitory (6)", totalBeds: 6, occupiedBeds: 4, status: "Partially Occupied", amenities: ["Common Bathroom"], monthlyRent: 2000, assignedTo: ["Karan J.", "Manoj K.", "Arun P.", "Vijay S."], lastCleaned: "18 Jul 2026" },
  { id: "RM-010", roomNumber: "C-101", block: "Shiva Block", floor: 1, type: "Double", totalBeds: 2, occupiedBeds: 2, status: "Full", amenities: ["Attached Bathroom", "WiFi"], monthlyRent: 5500, assignedTo: ["Neha K.", "Pooja L."], lastCleaned: "21 Jul 2026" },
];

const statusColors: Record<string, string> = {
  Available: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "Partially Occupied": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Full: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  "Under Maintenance": "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
};

const typeColors: Record<string, string> = {
  Single: "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300",
  Double: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Triple: "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300",
  "Dormitory (4)": "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300",
  "Dormitory (6)": "bg-teal-50 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300",
};

export default function RoomsPage() {
  const [query, setQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("All");
  const [filterBlock, setFilterBlock] = useState<string>("All");
  const [selectedRoom, setSelectedRoom] = useState<Room>(ROOMS[0]);
  const [showDetail, setShowDetail] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [rooms, setRooms] = useState<Room[]>(ROOMS);
  const [editForm, setEditForm] = useState<Room>(ROOMS[0]);

  const blocks = Array.from(new Set(rooms.map((r) => r.block)));
  const available = rooms.filter((r) => r.status === "Available").length;
  const full = rooms.filter((r) => r.status === "Full").length;

  const filtered = useMemo(() => {
    return rooms.filter((r) => {
      const mq = `${r.roomNumber} ${r.block}`.toLowerCase().includes(query.toLowerCase());
      const ms = filterStatus === "All" || r.status === filterStatus;
      const mb = filterBlock === "All" || r.block === filterBlock;
      return mq && ms && mb;
    });
  }, [query, filterStatus, filterBlock, rooms]);

  const openEditForm = (r: Room) => {
    setEditForm({ ...r });
    setShowEditForm(true);
  };

  const handleEditChange = (field: keyof Room, value: string | number) => {
    setEditForm((prev) => ({ ...prev, [field]: value }));
  };

  const saveEdit = () => {
    setRooms((prev) => prev.map((r) => (r.id === editForm.id ? editForm : r)));
    setShowEditForm(false);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Hostel Management · Room Management" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<DoorOpen size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Rooms" value={String(rooms.length)} delta="All rooms" deltaTone="neutral" />
        <StatCard icon={<Users size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Available" value={String(available)} delta="Ready to occupy" deltaTone="up" />
        <StatCard icon={<Users size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Full" value={String(full)} delta="Completely occupied" deltaTone="neutral" />
        <StatCard icon={<BedDouble size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Occupied Beds" value={String(rooms.reduce((a, r) => a + r.occupiedBeds, 0))} delta={`${rooms.reduce((a, r) => a + r.totalBeds, 0)} total`} deltaTone="down" />
      </div>

      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">All Rooms</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filtered.length} room(s)</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search rooms..." className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
            <select value={filterBlock} onChange={(e) => setFilterBlock(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Blocks</option>
              {blocks.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option>
              <option value="Available">Available</option>
              <option value="Partially Occupied">Partially Occupied</option>
              <option value="Full">Full</option>
              <option value="Under Maintenance">Under Maintenance</option>
            </select>
            <button className="flex items-center gap-1.5 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition">
              <Plus size={14} /> Add Room
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Room</th>
                <th className="px-4 py-3 font-semibold">Block</th>
                <th className="px-4 py-3 font-semibold">Floor</th>
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">Beds</th>
                <th className="px-4 py-3 font-semibold">Rent</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map((r) => (
                <tr key={r.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                  <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{r.roomNumber}</td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{r.block}</td>
                  <td className="px-4 py-3">{r.floor}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${typeColors[r.type]}`}>{r.type}</span>
                  </td>
                  <td className="px-4 py-3">{r.occupiedBeds}/{r.totalBeds}</td>
                  <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">₹{r.monthlyRent.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[r.status]}`}>{r.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => { setSelectedRoom(r); setShowDetail(true); }} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="View"><Eye size={14} className="text-slate-500" /></button>
                      <button onClick={() => openEditForm(r)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="Edit"><Edit3 size={14} className="text-slate-500" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Detail Modal */}
      {showDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Room {selectedRoom.roomNumber}</h3>
              <button onClick={() => setShowDetail(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><X size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg gold-gradient text-sm font-bold text-navy-950">{selectedRoom.roomNumber.split("-")[1]}</span>
                  <div>
                    <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{selectedRoom.roomNumber}</h4>
                    <p className="text-[12px] text-slate-500">{selectedRoom.block} · Floor {selectedRoom.floor}</p>
                  </div>
                </div>
                <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[selectedRoom.status]}`}>{selectedRoom.status}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <ProfileField label="Room Type" value={selectedRoom.type} />
                <ProfileField label="Monthly Rent" value={`₹${selectedRoom.monthlyRent.toLocaleString()}`} />
                <ProfileField label="Beds" value={`${selectedRoom.occupiedBeds}/${selectedRoom.totalBeds}`} />
                <ProfileField label="Last Cleaned" value={selectedRoom.lastCleaned} />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Amenities</p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedRoom.amenities.map((a) => (
                    <span key={a} className="inline-flex rounded-full bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300 px-2.5 py-1 text-[10px] font-semibold">{a}</span>
                  ))}
                </div>
              </div>
              {selectedRoom.assignedTo.length > 0 && (
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Residents</p>
                  <div className="space-y-1">
                    {selectedRoom.assignedTo.map((name) => (
                      <div key={name} className="flex items-center gap-2 text-[12px] text-slate-600 dark:text-slate-300">
                        <Users size={12} className="text-gold" />
                        {name}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Edit Room Modal */}
      {showEditForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Edit Room {editForm.roomNumber}</h3>
              <button onClick={() => setShowEditForm(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><X size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Room Number</label>
                  <input type="text" value={editForm.roomNumber} onChange={(e) => handleEditChange("roomNumber", e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Block</label>
                  <select value={editForm.block} onChange={(e) => handleEditChange("block", e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                    {blocks.map((b) => (<option key={b} value={b}>{b}</option>))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Floor</label>
                  <input type="number" value={editForm.floor} onChange={(e) => handleEditChange("floor", Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Room Type</label>
                  <select value={editForm.type} onChange={(e) => handleEditChange("type", e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                    <option value="Single">Single</option>
                    <option value="Double">Double</option>
                    <option value="Triple">Triple</option>
                    <option value="Dormitory (4)">Dormitory (4)</option>
                    <option value="Dormitory (6)">Dormitory (6)</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Total Beds</label>
                  <input type="number" value={editForm.totalBeds} onChange={(e) => handleEditChange("totalBeds", Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Monthly Rent (&#x20B9;)</label>
                  <input type="number" value={editForm.monthlyRent} onChange={(e) => handleEditChange("monthlyRent", Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Status</label>
                <select value={editForm.status} onChange={(e) => handleEditChange("status", e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                  <option value="Available">Available</option>
                  <option value="Partially Occupied">Partially Occupied</option>
                  <option value="Full">Full</option>
                  <option value="Under Maintenance">Under Maintenance</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Last Cleaned</label>
                <input type="text" value={editForm.lastCleaned} onChange={(e) => handleEditChange("lastCleaned", e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
            </div>
            <div className="p-5 border-t border-slate-100 dark:border-navy-700/60 flex gap-3 justify-end">
              <button onClick={() => setShowEditForm(false)} className="px-4 py-2 text-[12px] font-semibold text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-800 transition">Cancel</button>
              <button onClick={saveEdit} className="px-4 py-2 text-[12px] font-semibold gold-gradient text-navy-950 rounded-lg hover:brightness-105 transition">Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
