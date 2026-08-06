"use client";

import { useMemo, useState } from "react";
import { BedDouble, Plus, Search, Edit3, Eye, X, Users, Building2, Tag, CheckCircle2, XCircle } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

interface Bed {
  id: string;
  bedNumber: string;
  roomNumber: string;
  block: string;
  floor: number;
  type: "Lower" | "Upper" | "Single";
  status: "Occupied" | "Available" | "Under Maintenance";
  occupantName?: string;
  occupantId?: string;
  allottedDate?: string;
  monthlyRent: number;
  amenities: string[];
}

const BEDS: Bed[] = [
  { id: "BED-001", bedNumber: "A-101-L", roomNumber: "A-101", block: "Aravind Block", floor: 1, type: "Lower", status: "Occupied", occupantName: "Rahul K.", occupantId: "STU-1001", allottedDate: "15 Jun 2026", monthlyRent: 6000, amenities: ["Attached Bathroom", "WiFi"] },
  { id: "BED-002", bedNumber: "A-101-U", roomNumber: "A-101", block: "Aravind Block", floor: 1, type: "Upper", status: "Occupied", occupantName: "Amit S.", occupantId: "STU-1002", allottedDate: "15 Jun 2026", monthlyRent: 6000, amenities: ["Attached Bathroom", "WiFi"] },
  { id: "BED-003", bedNumber: "A-102-L", roomNumber: "A-102", block: "Aravind Block", floor: 1, type: "Lower", status: "Occupied", occupantName: "Priya M.", occupantId: "STU-1003", allottedDate: "20 Jun 2026", monthlyRent: 8000, amenities: ["Attached Bathroom", "WiFi", "AC"] },
  { id: "BED-004", bedNumber: "A-102-U", roomNumber: "A-102", block: "Aravind Block", floor: 1, type: "Upper", status: "Available", monthlyRent: 8000, amenities: ["Attached Bathroom", "WiFi", "AC"] },
  { id: "BED-005", bedNumber: "A-201-S", roomNumber: "A-201", block: "Aravind Block", floor: 2, type: "Single", status: "Occupied", occupantName: "Vikram S.", occupantId: "STU-1004", allottedDate: "01 Jun 2026", monthlyRent: 12000, amenities: ["Attached Bathroom", "WiFi", "AC", "TV"] },
  { id: "BED-006", bedNumber: "B-101-L1", roomNumber: "B-101", block: "Vishnu Block", floor: 1, type: "Lower", status: "Available", monthlyRent: 4000, amenities: ["Common Bathroom", "WiFi"] },
  { id: "BED-007", bedNumber: "B-101-L2", roomNumber: "B-101", block: "Vishnu Block", floor: 1, type: "Lower", status: "Available", monthlyRent: 4000, amenities: ["Common Bathroom", "WiFi"] },
  { id: "BED-008", bedNumber: "B-101-U1", roomNumber: "B-101", block: "Vishnu Block", floor: 1, type: "Upper", status: "Available", monthlyRent: 4000, amenities: ["Common Bathroom", "WiFi"] },
  { id: "BED-009", bedNumber: "B-201-L", roomNumber: "B-201", block: "Vishnu Block", floor: 2, type: "Lower", status: "Occupied", occupantName: "Sneha R.", occupantId: "STU-1005", allottedDate: "10 Jun 2026", monthlyRent: 7500, amenities: ["Attached Bathroom", "WiFi", "AC"] },
  { id: "BED-010", bedNumber: "B-201-U", roomNumber: "B-201", block: "Vishnu Block", floor: 2, type: "Upper", status: "Occupied", occupantName: "Anjali T.", occupantId: "STU-1006", allottedDate: "10 Jun 2026", monthlyRent: 7500, amenities: ["Attached Bathroom", "WiFi", "AC"] },
  { id: "BED-011", bedNumber: "C-301-B1", roomNumber: "C-301", block: "Shiva Block", floor: 3, type: "Lower", status: "Occupied", occupantName: "Deepak P.", occupantId: "STU-1007", allottedDate: "05 Jul 2026", monthlyRent: 3000, amenities: ["Common Bathroom", "WiFi", "CCTV"] },
  { id: "BED-012", bedNumber: "C-301-B2", roomNumber: "C-301", block: "Shiva Block", floor: 3, type: "Lower", status: "Occupied", occupantName: "Rohit G.", occupantId: "STU-1008", allottedDate: "05 Jul 2026", monthlyRent: 3000, amenities: ["Common Bathroom", "WiFi", "CCTV"] },
  { id: "BED-013", bedNumber: "C-301-B3", roomNumber: "C-301", block: "Shiva Block", floor: 3, type: "Upper", status: "Occupied", occupantName: "Suresh N.", occupantId: "STU-1009", allottedDate: "05 Jul 2026", monthlyRent: 3000, amenities: ["Common Bathroom", "WiFi", "CCTV"] },
  { id: "BED-014", bedNumber: "C-301-B4", roomNumber: "C-301", block: "Shiva Block", floor: 3, type: "Upper", status: "Available", monthlyRent: 3000, amenities: ["Common Bathroom", "WiFi", "CCTV"] },
  { id: "BED-015", bedNumber: "G-101-L", roomNumber: "G-101", block: "New Girls Block", floor: 1, type: "Lower", status: "Occupied", occupantName: "Meera D.", occupantId: "STU-1010", allottedDate: "01 Jul 2026", monthlyRent: 10000, amenities: ["Attached Bathroom", "WiFi", "AC", "TV", "Fridge"] },
  { id: "BED-016", bedNumber: "G-101-U", roomNumber: "G-101", block: "New Girls Block", floor: 1, type: "Upper", status: "Available", monthlyRent: 10000, amenities: ["Attached Bathroom", "WiFi", "AC", "TV", "Fridge"] },
  { id: "BED-017", bedNumber: "G-201-S", roomNumber: "G-201", block: "New Girls Block", floor: 2, type: "Single", status: "Available", monthlyRent: 15000, amenities: ["Attached Bathroom", "WiFi", "AC", "TV"] },
  { id: "BED-018", bedNumber: "O-101-B1", roomNumber: "O-101", block: "Old Hostel Block", floor: 1, type: "Lower", status: "Occupied", occupantName: "Karan J.", occupantId: "STU-1011", allottedDate: "15 Mar 2026", monthlyRent: 2000, amenities: ["Common Bathroom"] },
  { id: "BED-019", bedNumber: "O-101-B2", roomNumber: "O-101", block: "Old Hostel Block", floor: 1, type: "Lower", status: "Occupied", occupantName: "Manoj K.", occupantId: "STU-1012", allottedDate: "15 Mar 2026", monthlyRent: 2000, amenities: ["Common Bathroom"] },
  { id: "BED-020", bedNumber: "O-101-B3", roomNumber: "O-101", block: "Old Hostel Block", floor: 1, type: "Upper", status: "Available", monthlyRent: 2000, amenities: ["Common Bathroom"] },
];

const statusColors: Record<string, string> = {
  Occupied: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Available: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "Under Maintenance": "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
};

const typeColors: Record<string, string> = {
  Lower: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Upper: "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300",
  Single: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
};

export default function BedsPage() {
  const [query, setQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("All");
  const [filterBlock, setFilterBlock] = useState<string>("All");
  const [selectedBed, setSelectedBed] = useState<Bed>(BEDS[0]);
  const [showDetail, setShowDetail] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [beds, setBeds] = useState<Bed[]>(BEDS);
  const [editForm, setEditForm] = useState<Bed>(BEDS[0]);

  const blocks = Array.from(new Set(beds.map((b) => b.block)));
  const occupied = beds.filter((b) => b.status === "Occupied").length;
  const available = beds.filter((b) => b.status === "Available").length;

  const filtered = useMemo(() => {
    return beds.filter((b) => {
      const mq = `${b.bedNumber} ${b.roomNumber} ${b.block} ${b.occupantName || ""}`.toLowerCase().includes(query.toLowerCase());
      const ms = filterStatus === "All" || b.status === filterStatus;
      const mb = filterBlock === "All" || b.block === filterBlock;
      return mq && ms && mb;
    });
  }, [query, filterStatus, filterBlock, beds]);

  const openEditForm = (b: Bed) => {
    setEditForm({ ...b });
    setShowEditForm(true);
  };

  const handleEditChange = (field: keyof Bed, value: string | number) => {
    setEditForm((prev) => ({ ...prev, [field]: value }));
  };

  const saveEdit = () => {
    setBeds((prev) => prev.map((b) => (b.id === editForm.id ? editForm : b)));
    setShowEditForm(false);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Hostel Management · Bed Management" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<BedDouble size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Beds" value={String(beds.length)} delta="All beds" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Available" value={String(available)} delta="Ready to allot" deltaTone="up" />
        <StatCard icon={<Users size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Occupied" value={String(occupied)} delta="Currently filled" deltaTone="down" />
        <StatCard icon={<Tag size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Occupancy" value={`${Math.round((occupied / beds.length) * 100)}%`} delta="Utilization rate" deltaTone="neutral" />
      </div>

      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">All Beds</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filtered.length} bed(s)</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search beds..." className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
            <select value={filterBlock} onChange={(e) => setFilterBlock(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Blocks</option>
              {blocks.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option>
              <option value="Available">Available</option>
              <option value="Occupied">Occupied</option>
              <option value="Under Maintenance">Under Maintenance</option>
            </select>
            <button className="flex items-center gap-1.5 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition">
              <Plus size={14} /> Allot Bed
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Bed</th>
                <th className="px-4 py-3 font-semibold">Room</th>
                <th className="px-4 py-3 font-semibold">Block</th>
                <th className="px-4 py-3 font-semibold">Floor</th>
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">Occupant</th>
                <th className="px-4 py-3 font-semibold">Rent</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map((b) => (
                <tr key={b.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                  <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{b.bedNumber}</td>
                  <td className="px-4 py-3">{b.roomNumber}</td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{b.block}</td>
                  <td className="px-4 py-3">{b.floor}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${typeColors[b.type]}`}>{b.type}</span>
                  </td>
                  <td className="px-4 py-3">
                    {b.occupantName ? (
                      <div>
                        <p className="text-slate-700 dark:text-slate-200">{b.occupantName}</p>
                        <p className="text-[11px] text-slate-400">{b.occupantId}</p>
                      </div>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">₹{b.monthlyRent.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[b.status]}`}>
                      {b.status === "Available" ? <CheckCircle2 size={12} /> : b.status === "Occupied" ? <Users size={12} /> : <XCircle size={12} />}
                      {b.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => { setSelectedBed(b); setShowDetail(true); }} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="View"><Eye size={14} className="text-slate-500" /></button>
                      <button onClick={() => openEditForm(b)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="Edit"><Edit3 size={14} className="text-slate-500" /></button>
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
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Bed {selectedBed.bedNumber}</h3>
              <button onClick={() => setShowDetail(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><X size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg gold-gradient text-sm font-bold text-navy-950">
                    {selectedBed.bedNumber.split("-").pop()}
                  </span>
                  <div>
                    <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{selectedBed.bedNumber}</h4>
                    <p className="text-[12px] text-slate-500">{selectedBed.block} · Room {selectedBed.roomNumber} · Floor {selectedBed.floor}</p>
                  </div>
                </div>
                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[selectedBed.status]}`}>
                  {selectedBed.status === "Available" ? <CheckCircle2 size={12} /> : <Users size={12} />}
                  {selectedBed.status}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <ProfileField label="Bed Type" value={selectedBed.type} />
                <ProfileField label="Monthly Rent" value={`₹${selectedBed.monthlyRent.toLocaleString()}`} />
                {selectedBed.occupantName && <ProfileField label="Occupant" value={selectedBed.occupantName} />}
                {selectedBed.occupantId && <ProfileField label="Student ID" value={selectedBed.occupantId} />}
                {selectedBed.allottedDate && <ProfileField label="Allotted Date" value={selectedBed.allottedDate} />}
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Amenities</p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedBed.amenities.map((a) => (
                    <span key={a} className="inline-flex rounded-full bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300 px-2.5 py-1 text-[10px] font-semibold">{a}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Bed Modal */}
      {showEditForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Edit Bed {editForm.bedNumber}</h3>
              <button onClick={() => setShowEditForm(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><X size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Bed Number</label>
                  <input type="text" value={editForm.bedNumber} onChange={(e) => handleEditChange("bedNumber", e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Room Number</label>
                  <input type="text" value={editForm.roomNumber} onChange={(e) => handleEditChange("roomNumber", e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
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
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Floor</label>
                  <input type="number" value={editForm.floor} onChange={(e) => handleEditChange("floor", Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Bed Type</label>
                  <select value={editForm.type} onChange={(e) => handleEditChange("type", e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                    <option value="Lower">Lower</option>
                    <option value="Upper">Upper</option>
                    <option value="Single">Single</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Status</label>
                  <select value={editForm.status} onChange={(e) => handleEditChange("status", e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                    <option value="Available">Available</option>
                    <option value="Occupied">Occupied</option>
                    <option value="Under Maintenance">Under Maintenance</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Monthly Rent (&#x20B9;)</label>
                <input type="number" value={editForm.monthlyRent} onChange={(e) => handleEditChange("monthlyRent", Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              {editForm.occupantName && (
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Occupant Name</label>
                  <input type="text" value={editForm.occupantName} onChange={(e) => handleEditChange("occupantName", e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
              )}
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
