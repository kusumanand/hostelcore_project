"use client";

import { useMemo, useState } from "react";
import {
  Building2,
  Search,
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  Eye,
  Edit3,
  Filter,
  Bed,
  DoorOpen,
  Users,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

type RoomStatus = "Clean" | "Occupied-Clean" | "Occupied-Dirty" | "Vacant-Clean" | "Vacant-Dirty" | "Inspection" | "Maintenance";
type RoomType = "Dormitory" | "Private" | "Double Sharing" | "Triple Sharing";

interface HousekeepingRecord {
  id: string;
  roomNo: string;
  block: string;
  floor: number;
  roomType: RoomType;
  status: RoomStatus;
  assignedTo: string;
  lastCleaned: string;
  nextScheduled: string;
  inspectedBy?: string;
  notes?: string;
  occupant?: string;
}

const ROOMS: HousekeepingRecord[] = [
  { id: "HK-001", roomNo: "A-101", block: "Block A", floor: 1, roomType: "Private", status: "Occupied-Clean", assignedTo: "Anjali Singh", lastCleaned: "24 Jul 2026", nextScheduled: "25 Jul 2026", occupant: "Rahul Verma" },
  { id: "HK-002", roomNo: "A-102", block: "Block A", floor: 1, roomType: "Private", status: "Occupied-Dirty", assignedTo: "Anjali Singh", lastCleaned: "23 Jul 2026", nextScheduled: "24 Jul 2026", occupant: "Deepa Menon", notes: "Requested deep cleaning" },
  { id: "HK-003", roomNo: "A-103", block: "Block A", floor: 1, roomType: "Double Sharing", status: "Vacant-Clean", assignedTo: "Anjali Singh", lastCleaned: "24 Jul 2026", nextScheduled: "27 Jul 2026" },
  { id: "HK-004", roomNo: "B-201", block: "Block B", floor: 2, roomType: "Dormitory", status: "Clean", assignedTo: "Anjali Singh", lastCleaned: "24 Jul 2026", nextScheduled: "25 Jul 2026", inspectedBy: "Vikram Sharma" },
  { id: "HK-005", roomNo: "B-202", block: "Block B", floor: 2, roomType: "Triple Sharing", status: "Occupied-Dirty", assignedTo: "Anjali Singh", lastCleaned: "22 Jul 2026", nextScheduled: "24 Jul 2026", occupant: "Amit, Sumit, Raj", notes: "Trash not emptied" },
  { id: "HK-006", roomNo: "B-204", block: "Block B", floor: 2, roomType: "Private", status: "Vacant-Dirty", assignedTo: "Anjali Singh", lastCleaned: "20 Jul 2026", nextScheduled: "24 Jul 2026", notes: "Check-out cleaning needed" },
  { id: "HK-007", roomNo: "C-301", block: "Block C", floor: 3, roomType: "Double Sharing", status: "Inspection", assignedTo: "Anjali Singh", lastCleaned: "24 Jul 2026", nextScheduled: "24 Jul 2026", inspectedBy: "Vikram Sharma" },
  { id: "HK-008", roomNo: "C-305", block: "Block C", floor: 3, roomType: "Private", status: "Occupied-Clean", assignedTo: "Anjali Singh", lastCleaned: "24 Jul 2026", nextScheduled: "26 Jul 2026", occupant: "Neha Gupta" },
  { id: "HK-009", roomNo: "C-310", block: "Block C", floor: 3, roomType: "Triple Sharing", status: "Maintenance", assignedTo: "Mohit Patel", lastCleaned: "22 Jul 2026", nextScheduled: "25 Jul 2026", notes: "AC repair in progress" },
  { id: "HK-010", roomNo: "A-115", block: "Block A", floor: 1, roomType: "Private", status: "Occupied-Clean", assignedTo: "Anjali Singh", lastCleaned: "24 Jul 2026", nextScheduled: "26 Jul 2026", occupant: "Priya Sharma" },
  { id: "HK-011", roomNo: "B-212", block: "Block B", floor: 2, roomType: "Double Sharing", status: "Vacant-Clean", assignedTo: "Anjali Singh", lastCleaned: "23 Jul 2026", nextScheduled: "28 Jul 2026" },
  { id: "HK-012", roomNo: "A-108", block: "Block A", floor: 1, roomType: "Private", status: "Occupied-Dirty", assignedTo: "Anjali Singh", lastCleaned: "21 Jul 2026", nextScheduled: "24 Jul 2026", occupant: "Rohit Joshi", notes: "Complaint about bathroom cleanliness" },
];

const blocks = [...new Set(ROOMS.map((r) => r.block))];

const statusColors: Record<RoomStatus, string> = {
  Clean: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "Occupied-Clean": "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  "Occupied-Dirty": "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  "Vacant-Clean": "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
  "Vacant-Dirty": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Inspection: "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300",
  Maintenance: "bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-300",
};

const statusIcons: Record<RoomStatus, React.ReactNode> = {
  Clean: <CheckCircle2 size={12} />,
  "Occupied-Clean": <Users size={12} />,
  "Occupied-Dirty": <AlertTriangle size={12} />,
  "Vacant-Clean": <DoorOpen size={12} />,
  "Vacant-Dirty": <AlertTriangle size={12} />,
  Inspection: <Clock size={12} />,
  Maintenance: <AlertTriangle size={12} />,
};

export default function HousekeepingPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<RoomStatus | "All">("All");
  const [blockFilter, setBlockFilter] = useState<string | "All">("All");
  const [selectedRoom, setSelectedRoom] = useState<HousekeepingRecord | null>(null);
  const [showModal, setShowModal] = useState(false);

  const cleanCount = ROOMS.filter((r) => r.status === "Clean" || r.status === "Occupied-Clean" || r.status === "Vacant-Clean").length;
  const dirtyCount = ROOMS.filter((r) => r.status === "Occupied-Dirty" || r.status === "Vacant-Dirty").length;
  const inspectionCount = ROOMS.filter((r) => r.status === "Inspection").length;
  const maintenanceCount = ROOMS.filter((r) => r.status === "Maintenance").length;

  const filteredRooms = useMemo(() => {
    return ROOMS.filter((r) => {
      const matchesQuery = `${r.roomNo} ${r.block} ${r.assignedTo} ${r.roomType} ${r.occupant ?? ""}`.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === "All" || r.status === statusFilter;
      const matchesBlock = blockFilter === "All" || r.block === blockFilter;
      return matchesQuery && matchesStatus && matchesBlock;
    });
  }, [query, statusFilter, blockFilter]);

  const openDetail = (room: HousekeepingRecord) => {
    setSelectedRoom(room);
    setShowModal(true);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Staff Operations · Housekeeping" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Clean Rooms" value={String(cleanCount)} delta={`${Math.round((cleanCount / ROOMS.length) * 100)}%`} deltaTone="up" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Needs Cleaning" value={String(dirtyCount)} delta="Requires attention" deltaTone="down" />
        <StatCard icon={<Clock size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Inspection" value={String(inspectionCount)} delta="Pending review" deltaTone="neutral" />
        <StatCard icon={<Building2 size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Maintenance" value={String(maintenanceCount)} delta="Under repair" deltaTone="neutral" />
      </div>

      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Room Status Overview</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filteredRooms.length} of {ROOMS.length} rooms</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <label className="relative">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search room or occupant..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as RoomStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option>
              <option value="Clean">Clean</option>
              <option value="Occupied-Clean">Occupied-Clean</option>
              <option value="Occupied-Dirty">Occupied-Dirty</option>
              <option value="Vacant-Clean">Vacant-Clean</option>
              <option value="Vacant-Dirty">Vacant-Dirty</option>
              <option value="Inspection">Inspection</option>
              <option value="Maintenance">Maintenance</option>
            </select>
            <select value={blockFilter} onChange={(e) => setBlockFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Blocks</option>
              {blocks.map((block) => (<option key={block} value={block}>{block}</option>))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Room</th>
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">Occupant</th>
                <th className="px-4 py-3 font-semibold">Assigned To</th>
                <th className="px-4 py-3 font-semibold">Last Cleaned</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filteredRooms.map((room) => (
                <tr key={room.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Bed size={14} className="text-gold shrink-0" />
                      <div>
                        <p className="font-semibold text-slate-700 dark:text-slate-100">{room.roomNo}</p>
                        <p className="text-[11px] text-slate-400">{room.block} · Floor {room.floor}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">{room.roomType}</span>
                  </td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{room.occupant ?? <span className="text-slate-400">Vacant</span>}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full gold-gradient text-[9px] font-bold text-navy-950">
                        {room.assignedTo.split(" ").map((p) => p[0]).join("")}
                      </span>
                      <span className="text-slate-700 dark:text-slate-200">{room.assignedTo}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{room.lastCleaned}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[room.status]}`}>
                      {statusIcons[room.status]} {room.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => openDetail(room)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="View Details"><Eye size={14} className="text-slate-500" /></button>
                      <button className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="Edit"><Edit3 size={14} className="text-slate-500" /></button>
                      {(room.status === "Occupied-Dirty" || room.status === "Vacant-Dirty") && (
                        <button className="rounded-lg border border-emerald-200 p-1.5 hover:bg-emerald-50 dark:border-emerald-700/30 dark:hover:bg-emerald-900/20 transition" title="Mark Clean"><CheckCircle2 size={14} className="text-emerald-600" /></button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {!filteredRooms.length && (
                <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">No rooms match the selected filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {showModal && selectedRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Room Details</h3>
              <button onClick={() => setShowModal(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">{selectedRoom.id}</span>
                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[selectedRoom.status]}`}>{selectedRoom.status}</span>
              </div>
              <h4 className="text-[16px] font-semibold text-slate-800 dark:text-white">Room {selectedRoom.roomNo}</h4>
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Block</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRoom.block}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Floor</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRoom.floor}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Room Type</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRoom.roomType}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Occupant</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRoom.occupant ?? "Vacant"}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Assigned To</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRoom.assignedTo}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Last Cleaned</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRoom.lastCleaned}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Next Scheduled</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRoom.nextScheduled}</p></div>
                {selectedRoom.inspectedBy && <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Inspected By</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRoom.inspectedBy}</p></div>}
              </div>
              {selectedRoom.notes && (
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Notes</p><p className="text-[13px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3 mt-1">{selectedRoom.notes}</p></div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}