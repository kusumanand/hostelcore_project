"use client";

import { useMemo, useState } from "react";
import {
  DoorOpen,
  Plus,
  Search,
  Eye,
  X,
  Users,
  Building2,
  BedDouble,
  CalendarDays,
  CheckCircle2,
  XCircle,
  Clock,
  Ban,
  ArrowRight,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

interface RoomAllocation {
  id: string;
  residentName: string;
  residentId: string;
  roomNumber: string;
  block: string;
  floor: number;
  bedNumber: string;
  bedType: "Lower" | "Upper" | "Single";
  allotmentDate: string;
  endDate: string;
  status: "Active" | "Pending" | "Expired" | "Transferred";
  rentAmount: number;
  paidUpto: string;
  contact: string;
  notes: string;
}

const ALLOCATIONS: RoomAllocation[] = [
  { id: "ALC-001", residentName: "Rahul K.", residentId: "STU-1001", roomNumber: "A-101", block: "Aravind Block", floor: 1, bedNumber: "A-101-L", bedType: "Lower", allotmentDate: "15 Jun 2026", endDate: "15 Dec 2026", status: "Active", rentAmount: 6000, paidUpto: "Jul 2026", contact: "+91-9876543210", notes: "Final year student" },
  { id: "ALC-002", residentName: "Amit S.", residentId: "STU-1002", roomNumber: "A-101", block: "Aravind Block", floor: 1, bedNumber: "A-101-U", bedType: "Upper", allotmentDate: "15 Jun 2026", endDate: "15 Dec 2026", status: "Active", rentAmount: 6000, paidUpto: "Jul 2026", contact: "+91-9876543211", notes: "" },
  { id: "ALC-003", residentName: "Priya M.", residentId: "STU-1003", roomNumber: "A-102", block: "Aravind Block", floor: 1, bedNumber: "A-102-L", bedType: "Lower", allotmentDate: "20 Jun 2026", endDate: "20 Dec 2026", status: "Active", rentAmount: 8000, paidUpto: "Jul 2026", contact: "+91-9876543212", notes: "AC room requested" },
  { id: "ALC-004", residentName: "Vikram S.", residentId: "STU-1004", roomNumber: "A-201", block: "Aravind Block", floor: 2, bedNumber: "A-201-S", bedType: "Single", allotmentDate: "01 Jun 2026", endDate: "01 Dec 2026", status: "Active", rentAmount: 12000, paidUpto: "Aug 2026", contact: "+91-9876543213", notes: "Single occupancy preferred" },
  { id: "ALC-005", residentName: "Sneha R.", residentId: "STU-1005", roomNumber: "B-201", block: "Vishnu Block", floor: 2, bedNumber: "B-201-L", bedType: "Lower", allotmentDate: "10 Jun 2026", endDate: "10 Dec 2026", status: "Active", rentAmount: 7500, paidUpto: "Jul 2026", contact: "+91-9876543214", notes: "" },
  { id: "ALC-006", residentName: "Anjali T.", residentId: "STU-1006", roomNumber: "B-201", block: "Vishnu Block", floor: 2, bedNumber: "B-201-U", bedType: "Upper", allotmentDate: "10 Jun 2026", endDate: "10 Dec 2026", status: "Active", rentAmount: 7500, paidUpto: "Jul 2026", contact: "+91-9876543215", notes: "" },
  { id: "ALC-007", residentName: "Deepak P.", residentId: "STU-1007", roomNumber: "C-301", block: "Shiva Block", floor: 3, bedNumber: "C-301-B1", bedType: "Lower", allotmentDate: "05 Jul 2026", endDate: "05 Jan 2027", status: "Active", rentAmount: 3000, paidUpto: "Jul 2026", contact: "+91-9876543216", notes: "New admission" },
  { id: "ALC-008", residentName: "Rohit G.", residentId: "STU-1008", roomNumber: "C-301", block: "Shiva Block", floor: 3, bedNumber: "C-301-B2", bedType: "Lower", allotmentDate: "05 Jul 2026", endDate: "05 Jan 2027", status: "Active", rentAmount: 3000, paidUpto: "Jul 2026", contact: "+91-9876543217", notes: "New admission" },
  { id: "ALC-009", residentName: "Meera D.", residentId: "STU-1010", roomNumber: "G-101", block: "New Girls Block", floor: 1, bedNumber: "G-101-L", bedType: "Lower", allotmentDate: "01 Jul 2026", endDate: "01 Jan 2027", status: "Active", rentAmount: 10000, paidUpto: "Aug 2026", contact: "+91-9876543218", notes: "Premium room" },
  { id: "ALC-010", residentName: "Karan J.", residentId: "STU-1011", roomNumber: "O-101", block: "Old Hostel Block", floor: 1, bedNumber: "O-101-B1", bedType: "Lower", allotmentDate: "15 Mar 2026", endDate: "15 Sep 2026", status: "Active", rentAmount: 2000, paidUpto: "Jun 2026", contact: "+91-9876543219", notes: "Economy budget" },
  { id: "ALC-011", residentName: "Suresh N.", residentId: "STU-1009", roomNumber: "C-301", block: "Shiva Block", floor: 3, bedNumber: "C-301-B3", bedType: "Upper", allotmentDate: "05 Jul 2026", endDate: "05 Jan 2027", status: "Pending", rentAmount: 3000, paidUpto: "Jul 2026", contact: "+91-9876543220", notes: "Awaiting fee clearance" },
  { id: "ALC-012", residentName: "Neha K.", residentId: "STU-1013", roomNumber: "C-101", block: "Shiva Block", floor: 1, bedNumber: "C-101-L", bedType: "Lower", allotmentDate: "01 Apr 2026", endDate: "01 Oct 2026", status: "Transferred", rentAmount: 5500, paidUpto: "Jun 2026", contact: "+91-9876543221", notes: "Transferred to G block" },
];

const statusColors: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Expired: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
  Transferred: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
};

export default function RoomAllocationPage() {
  const [query, setQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("All");
  const [filterBlock, setFilterBlock] = useState<string>("All");
  const [selectedAlloc, setSelectedAlloc] = useState<RoomAllocation>(ALLOCATIONS[0]);
  const [showDetail, setShowDetail] = useState(false);
  const [showAllotForm, setShowAllotForm] = useState(false);

  const blocks = Array.from(new Set(ALLOCATIONS.map((a) => a.block)));
  const active = ALLOCATIONS.filter((a) => a.status === "Active").length;
  const pending = ALLOCATIONS.filter((a) => a.status === "Pending").length;
  const totalRent = ALLOCATIONS.filter((a) => a.status === "Active").reduce((acc, a) => acc + a.rentAmount, 0);

  const filtered = useMemo(() => {
    return ALLOCATIONS.filter((a) => {
      const mq = `${a.residentName} ${a.residentId} ${a.roomNumber} ${a.block} ${a.bedNumber}`.toLowerCase().includes(query.toLowerCase());
      const ms = filterStatus === "All" || a.status === filterStatus;
      const mb = filterBlock === "All" || a.block === filterBlock;
      return mq && ms && mb;
    });
  }, [query, filterStatus, filterBlock]);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Hostel Management · Room Allocation" />

      {/* KPI Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<DoorOpen size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Allocations" value={String(ALLOCATIONS.length)} delta="All time" deltaTone="neutral" />
        <StatCard icon={<Users size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Active" value={String(active)} delta="Currently allocated" deltaTone="up" />
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending" value={String(pending)} delta="Awaiting confirmation" deltaTone="neutral" />
        <StatCard icon={<CalendarDays size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Monthly Rent" value={`₹${totalRent.toLocaleString()}`} delta="Active allocations" deltaTone="down" />
      </div>

      {/* Main Table */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Room Allocations</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filtered.length} allocation(s)</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search resident, room, bed..."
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
              <option value="Pending">Pending</option>
              <option value="Expired">Expired</option>
              <option value="Transferred">Transferred</option>
            </select>
            <button
              onClick={() => setShowAllotForm(true)}
              className="flex items-center gap-1.5 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition"
            >
              <Plus size={14} /> New Allocation
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1200px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Resident</th>
                <th className="px-4 py-3 font-semibold">Room</th>
                <th className="px-4 py-3 font-semibold">Block</th>
                <th className="px-4 py-3 font-semibold">Floor</th>
                <th className="px-4 py-3 font-semibold">Bed</th>
                <th className="px-4 py-3 font-semibold">Allotment Date</th>
                <th className="px-4 py-3 font-semibold">Rent</th>
                <th className="px-4 py-3 font-semibold">Paid Upto</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map((a) => (
                <tr
                  key={a.id}
                  className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg gold-gradient text-[10px] font-bold text-navy-950">
                        {a.residentName.split(" ").map((n) => n[0]).join("")}
                      </span>
                      <div>
                        <p className="font-semibold text-slate-700 dark:text-slate-100">{a.residentName}</p>
                        <p className="text-[11px] text-slate-400">{a.residentId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{a.roomNumber}</td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{a.block}</td>
                  <td className="px-4 py-3">{a.floor}</td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{a.bedNumber}</td>
                  <td className="px-4 py-3">{a.allotmentDate}</td>
                  <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">₹{a.rentAmount.toLocaleString()}</td>
                  <td className="px-4 py-3">{a.paidUpto}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[a.status]}`}>
                      {a.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => { setSelectedAlloc(a); setShowDetail(true); }}
                      className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"
                      title="View"
                    >
                      <Eye size={14} className="text-slate-500" />
                    </button>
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
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Allocation Details</h3>
              <button onClick={() => setShowDetail(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><X size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl gold-gradient text-lg font-bold text-navy-950">
                  {selectedAlloc.residentName.split(" ").map((n) => n[0]).join("")}
                </span>
                <div>
                  <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{selectedAlloc.residentName}</h4>
                  <p className="text-[12px] text-slate-500">{selectedAlloc.residentId} &middot; {selectedAlloc.contact}</p>
                </div>
                <span className={`ml-auto inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[selectedAlloc.status]}`}>
                  {selectedAlloc.status}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <ProfileField label="Room Number" value={selectedAlloc.roomNumber} />
                <ProfileField label="Block" value={selectedAlloc.block} />
                <ProfileField label="Floor" value={String(selectedAlloc.floor)} />
                <ProfileField label="Bed Number" value={selectedAlloc.bedNumber} />
                <ProfileField label="Bed Type" value={selectedAlloc.bedType} />
                <ProfileField label="Monthly Rent" value={`₹${selectedAlloc.rentAmount.toLocaleString()}`} />
                <ProfileField label="Allotment Date" value={selectedAlloc.allotmentDate} />
                <ProfileField label="End Date" value={selectedAlloc.endDate} />
                <ProfileField label="Paid Upto" value={selectedAlloc.paidUpto} />
                <ProfileField label="Contact" value={selectedAlloc.contact} />
              </div>
              {selectedAlloc.notes && (
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Notes</p>
                  <p className="text-[12px] text-slate-600 dark:text-slate-300 p-3 rounded-lg bg-slate-50 dark:bg-navy-800/60">{selectedAlloc.notes}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* New Allocation Modal */}
      {showAllotForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">New Room Allocation</h3>
              <button onClick={() => setShowAllotForm(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><X size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Resident Name</label>
                  <input type="text" placeholder="e.g. Rahul K." className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Student ID</label>
                  <input type="text" placeholder="e.g. STU-2001" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Block</label>
                  <select className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                    {blocks.map((b) => (<option key={b} value={b}>{b}</option>))}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Room Number</label>
                  <input type="text" placeholder="e.g. A-101" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Floor</label>
                  <input type="number" placeholder="e.g. 1" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Bed Number</label>
                  <input type="text" placeholder="e.g. A-101-L" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Allotment Date</label>
                  <input type="date" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">End Date</label>
                  <input type="date" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Monthly Rent (&#x20B9;)</label>
                <input type="number" placeholder="e.g. 6000" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Notes</label>
                <textarea rows={2} placeholder="Optional notes..." className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200 resize-none" />
              </div>
            </div>
            <div className="p-5 border-t border-slate-100 dark:border-navy-700/60 flex gap-3 justify-end">
              <button onClick={() => setShowAllotForm(false)} className="px-4 py-2 text-[12px] font-semibold text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-800 transition">Cancel</button>
              <button onClick={() => setShowAllotForm(false)} className="flex items-center gap-1.5 px-4 py-2 text-[12px] font-semibold gold-gradient text-navy-950 rounded-lg hover:brightness-105 transition"><CheckCircle2 size={14} /> Allocate Room</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

