"use client";

import { useMemo, useState } from "react";
import {
  BedDouble,
  Search,
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  Eye,
  Filter,
  Building2,
  Users,
  Tag,
  BarChart3,
  IndianRupee,
  ArrowUpRight,
  ArrowDownRight,
  DoorOpen,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

type BedStatus = "Occupied" | "Available" | "Under Maintenance";
type BedType = "Lower" | "Upper" | "Single";
type BlockName = "Aravind Block" | "Vishnu Block" | "Shiva Block" | "New Girls Block" | "Old Hostel Block";

interface Bed {
  id: string;
  bedNumber: string;
  roomNumber: string;
  block: BlockName;
  floor: number;
  type: BedType;
  status: BedStatus;
  occupantName?: string;
  occupantId?: string;
  monthlyRent: number;
  amenities: string[];
}

const BEDS: Bed[] = [
  { id: "BED-001", bedNumber: "A-101-L", roomNumber: "A-101", block: "Aravind Block", floor: 1, type: "Lower", status: "Occupied", occupantName: "Amit Sharma", occupantId: "RST-1001", monthlyRent: 6000, amenities: ["Attached Bathroom", "WiFi"] },
  { id: "BED-002", bedNumber: "A-101-U", roomNumber: "A-101", block: "Aravind Block", floor: 1, type: "Upper", status: "Occupied", occupantName: "Sneha Patel", occupantId: "RST-1002", monthlyRent: 6000, amenities: ["Attached Bathroom", "WiFi"] },
  { id: "BED-003", bedNumber: "A-102-L", roomNumber: "A-102", block: "Aravind Block", floor: 1, type: "Lower", status: "Occupied", occupantName: "Rahul Verma", occupantId: "RST-1003", monthlyRent: 8000, amenities: ["Attached Bathroom", "WiFi", "AC"] },
  { id: "BED-004", bedNumber: "A-102-U", roomNumber: "A-102", block: "Aravind Block", floor: 1, type: "Upper", status: "Available", monthlyRent: 8000, amenities: ["Attached Bathroom", "WiFi", "AC"] },
  { id: "BED-005", bedNumber: "A-201-S", roomNumber: "A-201", block: "Aravind Block", floor: 2, type: "Single", status: "Occupied", occupantName: "Priya Singh", occupantId: "RST-1004", monthlyRent: 12000, amenities: ["Attached Bathroom", "WiFi", "AC", "TV"] },
  { id: "BED-006", bedNumber: "B-101-L1", roomNumber: "B-101", block: "Vishnu Block", floor: 1, type: "Lower", status: "Available", monthlyRent: 4000, amenities: ["Common Bathroom", "WiFi"] },
  { id: "BED-007", bedNumber: "B-101-L2", roomNumber: "B-101", block: "Vishnu Block", floor: 1, type: "Lower", status: "Available", monthlyRent: 4000, amenities: ["Common Bathroom", "WiFi"] },
  { id: "BED-008", bedNumber: "B-101-U1", roomNumber: "B-101", block: "Vishnu Block", floor: 1, type: "Upper", status: "Available", monthlyRent: 4000, amenities: ["Common Bathroom", "WiFi"] },
  { id: "BED-009", bedNumber: "B-201-L", roomNumber: "B-201", block: "Vishnu Block", floor: 2, type: "Lower", status: "Occupied", occupantName: "Vikram Joshi", occupantId: "RST-1005", monthlyRent: 7500, amenities: ["Attached Bathroom", "WiFi", "AC"] },
  { id: "BED-010", bedNumber: "B-201-U", roomNumber: "B-201", block: "Vishnu Block", floor: 2, type: "Upper", status: "Occupied", occupantName: "Kavita Reddy", occupantId: "STU-1008", monthlyRent: 7500, amenities: ["Attached Bathroom", "WiFi", "AC"] },
  { id: "BED-011", bedNumber: "C-301-B1", roomNumber: "C-301", block: "Shiva Block", floor: 3, type: "Lower", status: "Occupied", occupantName: "Deepak P.", occupantId: "STU-1007", monthlyRent: 3000, amenities: ["Common Bathroom", "WiFi", "CCTV"] },
  { id: "BED-012", bedNumber: "C-301-B2", roomNumber: "C-301", block: "Shiva Block", floor: 3, type: "Lower", status: "Occupied", occupantName: "Neha Gupta", occupantId: "STU-1006", monthlyRent: 3000, amenities: ["Common Bathroom", "WiFi", "CCTV"] },
  { id: "BED-013", bedNumber: "C-301-B3", roomNumber: "C-301", block: "Shiva Block", floor: 3, type: "Upper", status: "Occupied", occupantName: "Rohit G.", occupantId: "STU-1009", monthlyRent: 3000, amenities: ["Common Bathroom", "WiFi", "CCTV"] },
  { id: "BED-014", bedNumber: "C-301-B4", roomNumber: "C-301", block: "Shiva Block", floor: 3, type: "Upper", status: "Available", monthlyRent: 3000, amenities: ["Common Bathroom", "WiFi", "CCTV"] },
  { id: "BED-015", bedNumber: "G-101-L", roomNumber: "G-101", block: "New Girls Block", floor: 1, type: "Lower", status: "Occupied", occupantName: "Meera D.", occupantId: "STU-1010", monthlyRent: 10000, amenities: ["Attached Bathroom", "WiFi", "AC", "TV", "Fridge"] },
  { id: "BED-016", bedNumber: "G-101-U", roomNumber: "G-101", block: "New Girls Block", floor: 1, type: "Upper", status: "Available", monthlyRent: 10000, amenities: ["Attached Bathroom", "WiFi", "AC", "TV", "Fridge"] },
  { id: "BED-017", bedNumber: "G-201-S", roomNumber: "G-201", block: "New Girls Block", floor: 2, type: "Single", status: "Available", monthlyRent: 15000, amenities: ["Attached Bathroom", "WiFi", "AC", "TV"] },
  { id: "BED-018", bedNumber: "O-101-B1", roomNumber: "O-101", block: "Old Hostel Block", floor: 1, type: "Lower", status: "Occupied", occupantName: "Karan J.", occupantId: "STU-1011", monthlyRent: 2000, amenities: ["Common Bathroom"] },
  { id: "BED-019", bedNumber: "O-101-B2", roomNumber: "O-101", block: "Old Hostel Block", floor: 1, type: "Lower", status: "Occupied", occupantName: "Manoj K.", occupantId: "STU-1012", monthlyRent: 2000, amenities: ["Common Bathroom"] },
  { id: "BED-020", bedNumber: "O-101-B3", roomNumber: "O-101", block: "Old Hostel Block", floor: 1, type: "Upper", status: "Available", monthlyRent: 2000, amenities: ["Common Bathroom"] },
];

const blocks = [...new Set(BEDS.map((b) => b.block))] as BlockName[];
const statusColors: Record<BedStatus, string> = {
  Occupied: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Available: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "Under Maintenance": "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
};
const typeColors: Record<BedType, string> = {
  Lower: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Upper: "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300",
  Single: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
};

function MiniBar({ value, max, color = "#B6852A", label }: { value: number; max: number; color?: string; label: string }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className="flex items-center gap-2 group">
      <span className="w-24 text-[11px] text-slate-500 dark:text-slate-400 truncate text-right shrink-0">{label}</span>
      <div className="flex-1 h-5 bg-slate-100 dark:bg-navy-800 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
      <span className="w-8 text-[11px] font-semibold text-slate-700 dark:text-slate-200 text-right shrink-0">{value}</span>
    </div>
  );
}

export default function VacancyTrackingPage() {
  const [query, setQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<BedStatus | "All">("All");
  const [filterBlock, setFilterBlock] = useState<string>("All");
  const [viewMode, setViewMode] = useState<"table" | "summary">("table");
  const [selectedBed, setSelectedBed] = useState<Bed | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [showAllotForm, setShowAllotForm] = useState(false);
  const [allotBed, setAllotBed] = useState<Bed | null>(null);
  const [beds, setBeds] = useState<Bed[]>(BEDS);
  const [allotForm, setAllotForm] = useState({ residentName: "", residentId: "", allotmentDate: "" });

  const openAllotForm = (bed: Bed) => {
    setAllotBed(bed);
    setAllotForm({ residentName: "", residentId: "", allotmentDate: "" });
    setShowAllotForm(true);
  };

  const confirmAllot = () => {
    if (allotBed) {
      setBeds((prev) => prev.map((b) => b.id === allotBed.id ? { ...b, status: "Occupied", occupantName: allotForm.residentName || "New Resident", occupantId: allotForm.residentId || "STU-NEW" } : b));
      setShowAllotForm(false);
      setAllotBed(null);
      setShowModal(false);
    }
  };

  const totalBeds = beds.length;
  const occupied = beds.filter((b) => b.status === "Occupied").length;
  const available = beds.filter((b) => b.status === "Available").length;
  const maintenance = beds.filter((b) => b.status === "Under Maintenance").length;
  const occupancyRate = Math.round((occupied / totalBeds) * 100);

  const totalRevenue = beds.filter((b) => b.status === "Occupied").reduce((acc, b) => acc + b.monthlyRent, 0);
  const potentialRevenue = beds.reduce((acc, b) => acc + b.monthlyRent, 0);

  const blockStats = useMemo(() => {
    return blocks.map((block) => {
      const blockBeds = beds.filter((b) => b.block === block);
      const blockOccupied = blockBeds.filter((b) => b.status === "Occupied").length;
      const blockAvailable = blockBeds.filter((b) => b.status === "Available").length;
      return { block, total: blockBeds.length, occupied: blockOccupied, available: blockAvailable, rate: Math.round((blockOccupied / blockBeds.length) * 100) };
    });
  }, [beds]);

  const typeStats = useMemo(() => {
    const types: BedType[] = ["Lower", "Upper", "Single"];
    return types.map((type) => {
      const typeBeds = beds.filter((b) => b.type === type);
      const typeOccupied = typeBeds.filter((b) => b.status === "Occupied").length;
      return { type, total: typeBeds.length, occupied: typeOccupied, available: typeBeds.filter((b) => b.status === "Available").length, rate: Math.round((typeOccupied / typeBeds.length) * 100) };
    });
  }, [beds]);

  const filteredBeds = useMemo(() => {
    return beds.filter((b) => {
      const matchesQuery = `${b.bedNumber} ${b.roomNumber} ${b.block} ${b.occupantName ?? ""} ${b.occupantId ?? ""}`.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = filterStatus === "All" || b.status === filterStatus;
      const matchesBlock = filterBlock === "All" || b.block === filterBlock;
      return matchesQuery && matchesStatus && matchesBlock;
    });
  }, [query, filterStatus, filterBlock, beds]);

  const maxBlockTotal = Math.max(...blockStats.map((b) => b.total), 1);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Hostel Management · Vacancy Tracking & Bed Availability" />

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<BedDouble size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Capacity" value={String(totalBeds)} delta="Across all blocks" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Available" value={String(available)} delta={`${Math.round((available / totalBeds) * 100)}% vacant`} deltaTone="up" />
        <StatCard icon={<Users size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Occupied" value={String(occupied)} delta={`${occupancyRate}% occupancy`} deltaTone="down" />
        <StatCard icon={<IndianRupee size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Monthly Revenue" value={`₹${(totalRevenue / 1000).toFixed(1)}K`} delta={`₹${((potentialRevenue - totalRevenue) / 1000).toFixed(1)}K gap`} deltaTone="neutral" />
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-navy-600 p-1 bg-white dark:bg-navy-800">
          <button onClick={() => setViewMode("summary")} className={`px-3 py-1.5 text-[11px] font-semibold rounded-md transition ${viewMode === "summary" ? "gold-gradient text-navy-950" : "text-slate-500 hover:text-slate-700 dark:text-slate-400"}`}>
            <BarChart3 size={14} className="inline mr-1" />Summary
          </button>
          <button onClick={() => setViewMode("table")} className={`px-3 py-1.5 text-[11px] font-semibold rounded-md transition ${viewMode === "table" ? "gold-gradient text-navy-950" : "text-slate-500 hover:text-slate-700 dark:text-slate-400"}`}>
            <BedDouble size={14} className="inline mr-1" />All Beds
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <Filter size={13} className="text-slate-400" />
          <select value={filterBlock} onChange={(e) => setFilterBlock(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Blocks</option>
            {blocks.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
          {viewMode === "table" && (
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value as BedStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option>
              <option value="Available">Available</option>
              <option value="Occupied">Occupied</option>
              <option value="Under Maintenance">Under Maintenance</option>
            </select>
          )}
          {viewMode === "table" && (
            <label className="relative">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search beds..." className="w-40 rounded-lg border border-slate-200 bg-white px-3 py-1.5 pl-8 text-[11px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            </label>
          )}
        </div>
      </div>

      {viewMode === "summary" ? (
        /* Summary View */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Block-wise Occupancy */}
          <section className="card p-5">
            <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
              <Building2 size={16} className="text-gold" />
              Block-wise Occupancy
            </h3>
            <div className="space-y-3">
              {blockStats.map((bs) => (
                <div key={bs.block} className="p-3 rounded-lg bg-slate-50 dark:bg-navy-800/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">{bs.block}</span>
                    <span className="text-[11px] text-slate-500">{bs.occupied}/{bs.total} beds · {bs.rate}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 dark:bg-navy-700 rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-emerald-500" style={{ width: `${bs.rate}%` }} />
                  </div>
                  <div className="flex gap-4 mt-2 text-[11px]">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" />{bs.available} Available</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500" />{bs.occupied} Occupied</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Bed Type Distribution */}
          <section className="card p-5">
            <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
              <Tag size={16} className="text-gold" />
              Bed Type Distribution
            </h3>
            <div className="space-y-3">
              {typeStats.map((ts) => (
                <div key={ts.type} className="p-3 rounded-lg bg-slate-50 dark:bg-navy-800/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">{ts.type} Beds</span>
                    <span className="text-[11px] text-slate-500">{ts.occupied}/{ts.total} filled</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 dark:bg-navy-700 rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-blue-500" style={{ width: `${ts.rate}%` }} />
                  </div>
                  <div className="flex gap-4 mt-2 text-[11px]">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" />{ts.available} Available</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500" />{ts.occupied} Occupied</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Available Beds Quick View */}
          <section className="card p-5 lg:col-span-2">
            <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
              <DoorOpen size={16} className="text-gold" />
              Available Beds Quick View
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {beds.filter((b) => b.status === "Available").map((bed) => (
                <div key={bed.id} className="flex items-center gap-3 p-3 rounded-lg border border-emerald-100 bg-emerald-50/30 dark:border-emerald-800/30 dark:bg-emerald-900/10 cursor-pointer hover:shadow-sm transition" onClick={() => { setSelectedBed(bed); setShowModal(true); }}>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-800/30 dark:text-emerald-300 text-[11px] font-bold">{bed.bedNumber.split("-").pop()}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-semibold text-slate-700 dark:text-slate-200">{bed.bedNumber}</p>
                    <p className="text-[10px] text-slate-500">{bed.block} · Room {bed.roomNumber}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-[9px] font-semibold ${typeColors[bed.type]}`}>{bed.type}</span>
                      <span className="text-[10px] font-semibold text-emerald-600">₹{bed.monthlyRent.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
              {beds.filter((b) => b.status === "Available").length === 0 && (
                <div className="col-span-full text-center py-8 text-sm text-slate-400">No beds available at the moment.</div>
              )}
            </div>
          </section>

          {/* Rent Summary */}
          <section className="card p-5 lg:col-span-2">
            <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
              <IndianRupee size={16} className="text-gold" />
              Rent Summary by Block
            </h3>
            <div className="space-y-2.5">
              {blockStats.map((bs) => {
                const blockBeds = beds.filter((b) => b.block === bs.block);
                const blockRevenue = blockBeds.filter((b) => b.status === "Occupied").reduce((acc, b) => acc + b.monthlyRent, 0);
                const blockPotential = blockBeds.reduce((acc, b) => acc + b.monthlyRent, 0);
                return (
                  <MiniBar key={bs.block} label={bs.block} value={blockRevenue} max={Math.max(...blockStats.map((b) => beds.filter((bb) => bb.block === b.block).reduce((acc, bed) => acc + bed.monthlyRent, 0)), 1)} color="#4338CA" />
                );
              })}
            </div>
          </section>
        </div>
      ) : (
        /* Table View */
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
            <div>
              <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">All Beds</h2>
              <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filteredBeds.length} of {beds.length} beds</p>
            </div>
            <span className="text-[11px] text-slate-400 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" /> Available
              <span className="w-2 h-2 rounded-full bg-rose-500 inline-block ml-2" /> Occupied
              <span className="w-2 h-2 rounded-full bg-slate-400 inline-block ml-2" /> Maintenance
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] text-left">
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
                {filteredBeds.map((b) => (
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
                        <span className="text-emerald-600 font-medium">Vacant</span>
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
                      <button onClick={() => { setSelectedBed(b); setShowModal(true); }} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="View"><Eye size={14} className="text-slate-500" /></button>
                      {b.status === "Available" && (
                        <button onClick={() => openAllotForm(b)} className="ml-1 rounded-lg border border-emerald-200 px-2.5 py-1.5 text-[10px] font-semibold text-emerald-700 hover:bg-emerald-50 dark:border-emerald-700/30 dark:text-emerald-300 dark:hover:bg-emerald-900/20 transition">Allot</button>
                      )}
                    </td>
                  </tr>
                ))}
                {!filteredBeds.length && (
                  <tr><td colSpan={9} className="px-4 py-10 text-center text-sm text-slate-400">No beds match the selected filters.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Detail Modal */}
      {showModal && selectedBed && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Bed {selectedBed.bedNumber}</h3>
              <button onClick={() => setShowModal(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg gold-gradient text-sm font-bold text-navy-950">{selectedBed.bedNumber.split("-").pop()}</span>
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
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Bed Type</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedBed.type}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Monthly Rent</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">₹{selectedBed.monthlyRent.toLocaleString()}</p></div>
                {selectedBed.occupantName && <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Occupant</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedBed.occupantName}</p></div>}
                {selectedBed.occupantId && <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Student ID</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedBed.occupantId}</p></div>}
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Amenities</p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedBed.amenities.map((a) => (
                    <span key={a} className="inline-flex rounded-full bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300 px-2.5 py-1 text-[10px] font-semibold">{a}</span>
                  ))}
                </div>
              </div>
              {selectedBed.status === "Available" && (
                <button onClick={() => openAllotForm(selectedBed)} className="w-full gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">Allot This Bed</button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Allot Bed Form Modal */}
      {showAllotForm && allotBed && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Allot Bed {allotBed.bedNumber}</h3>
              <button onClick={() => setShowAllotForm(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg gold-gradient text-sm font-bold text-navy-950">{allotBed.bedNumber.split("-").pop()}</span>
                <div>
                  <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{allotBed.bedNumber}</h4>
                  <p className="text-[12px] text-slate-500">{allotBed.block} · Room {allotBed.roomNumber} · Floor {allotBed.floor}</p>
                </div>
                <span className="ml-auto inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">Available</span>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Resident Name</label>
                <input type="text" value={allotForm.residentName} onChange={(e) => setAllotForm((prev) => ({ ...prev, residentName: e.target.value }))} placeholder="e.g. Rahul K." className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Student ID</label>
                <input type="text" value={allotForm.residentId} onChange={(e) => setAllotForm((prev) => ({ ...prev, residentId: e.target.value }))} placeholder="e.g. STU-2001" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Allotment Date</label>
                <input type="date" value={allotForm.allotmentDate} onChange={(e) => setAllotForm((prev) => ({ ...prev, allotmentDate: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-navy-800/60">
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Monthly Rent</p>
                <p className="text-[14px] font-semibold text-slate-700 dark:text-slate-200">₹{allotBed.monthlyRent.toLocaleString()}</p>
              </div>
            </div>
            <div className="p-5 border-t border-slate-100 dark:border-navy-700/60 flex gap-3 justify-end">
              <button onClick={() => setShowAllotForm(false)} className="px-4 py-2 text-[12px] font-semibold text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-800 transition">Cancel</button>
              <button onClick={confirmAllot} className="flex items-center gap-1.5 px-4 py-2 text-[12px] font-semibold gold-gradient text-navy-950 rounded-lg hover:brightness-105 transition"><CheckCircle2 size={14} /> Confirm Allotment</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
