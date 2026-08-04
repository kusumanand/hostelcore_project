"use client";

import { useMemo, useState } from "react";
import {
  ArrowRightLeft,
  Plus,
  Search,
  Eye,
  X,
  Users,
  Building2,
  DoorOpen,
  CalendarDays,
  CheckCircle2,
  ArrowRight,
  Ban,
  Clock,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

interface RoomTransfer {
  id: string;
  residentName: string;
  residentId: string;
  fromRoom: string;
  fromBlock: string;
  toRoom: string;
  toBlock: string;
  transferDate: string;
  reason: string;
  approvedBy: string;
  status: "Approved" | "Pending" | "Rejected" | "Completed";
  remarks: string;
}

const TRANSFERS: RoomTransfer[] = [
  { id: "TRF-001", residentName: "Neha K.", residentId: "STU-1013", fromRoom: "C-101", fromBlock: "Shiva Block", toRoom: "G-201", toBlock: "New Girls Block", transferDate: "01 Aug 2026", reason: "Requested shift to girls block", approvedBy: "Mrs. Reddy", status: "Approved", remarks: "Approved by warden" },
  { id: "TRF-002", residentName: "Manoj K.", residentId: "STU-1012", fromRoom: "O-101", fromBlock: "Old Hostel Block", toRoom: "C-302", toBlock: "Shiva Block", transferDate: "15 Jul 2026", reason: "Better facilities requested", approvedBy: "Mr. Patel", status: "Completed", remarks: "Successfully transferred" },
  { id: "TRF-003", residentName: "Rahul K.", residentId: "STU-1001", fromRoom: "A-101", fromBlock: "Aravind Block", toRoom: "A-202", toBlock: "Aravind Block", transferDate: "10 Aug 2026", reason: "Moving to single room", approvedBy: "Mr. Sharma", status: "Pending", remarks: "Awaiting room availability" },
  { id: "TRF-004", residentName: "Priya M.", residentId: "STU-1003", fromRoom: "A-102", fromBlock: "Aravind Block", toRoom: "G-102", toBlock: "New Girls Block", transferDate: "05 Aug 2026", reason: "Parent request - wants girls block", approvedBy: "Mrs. Reddy", status: "Pending", remarks: "Documentation pending" },
  { id: "TRF-005", residentName: "Vijay S.", residentId: "STU-1014", fromRoom: "O-101", fromBlock: "Old Hostel Block", toRoom: "A-103", toBlock: "Aravind Block", transferDate: "20 Jul 2026", reason: "Old hostel renovation", approvedBy: "Mr. Sharma", status: "Rejected", remarks: "No vacancy in Aravind Block" },
  { id: "TRF-006", residentName: "Sneha R.", residentId: "STU-1005", fromRoom: "B-201", fromBlock: "Vishnu Block", toRoom: "G-102", toBlock: "New Girls Block", transferDate: "25 Jul 2026", reason: "Closer to classes", approvedBy: "Mrs. Singh", status: "Completed", remarks: "Transfer completed successfully" },
  { id: "TRF-007", residentName: "Arun P.", residentId: "STU-1015", fromRoom: "O-101", fromBlock: "Old Hostel Block", toRoom: "C-101", toBlock: "Shiva Block", transferDate: "01 Aug 2026", reason: "Old hostel under renovation", approvedBy: "Mr. Patel", status: "Approved", remarks: "Approved - shifting due to maintenance" },
  { id: "TRF-008", residentName: "Deepak P.", residentId: "STU-1007", fromRoom: "C-301", fromBlock: "Shiva Block", toRoom: "C-302", toBlock: "Shiva Block", transferDate: "15 Aug 2026", reason: "Wants lower bed", approvedBy: "", status: "Pending", remarks: "Checking bed availability" },
];

const statusColors: Record<string, string> = {
  Approved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Rejected: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Completed: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
};

export default function RoomTransferPage() {
  const [query, setQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("All");
  const [selectedTrf, setSelectedTrf] = useState<RoomTransfer>(TRANSFERS[0]);
  const [showDetail, setShowDetail] = useState(false);
  const [showRequestForm, setShowRequestForm] = useState(false);

  const pending = TRANSFERS.filter((t) => t.status === "Pending").length;
  const completed = TRANSFERS.filter((t) => t.status === "Completed").length;
  const approved = TRANSFERS.filter((t) => t.status === "Approved").length;

  const filtered = useMemo(() => {
    return TRANSFERS.filter((t) => {
      const mq = `${t.residentName} ${t.residentId} ${t.fromRoom} ${t.toRoom}`.toLowerCase().includes(query.toLowerCase());
      const ms = filterStatus === "All" || t.status === filterStatus;
      return mq && ms;
    });
  }, [query, filterStatus]);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Hostel Management · Room Transfer" />

      {/* KPI Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<ArrowRightLeft size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Transfers" value={String(TRANSFERS.length)} delta="All requests" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Completed" value={String(completed)} delta="Successfully done" deltaTone="up" />
        <StatCard icon={<CalendarDays size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Approved" value={String(approved)} delta="Awaiting execution" deltaTone="neutral" />
        <StatCard icon={<Clock size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Pending" value={String(pending)} delta="Needs approval" deltaTone="down" />
      </div>

      {/* Main Table */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Room Transfer Requests</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filtered.length} request(s)</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search resident, room..."
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            >
              <option value="All">All Status</option>
              <option value="Approved">Approved</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
              <option value="Completed">Completed</option>
            </select>
            <button
              onClick={() => setShowRequestForm(true)}
              className="flex items-center gap-1.5 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition"
            >
              <Plus size={14} /> New Transfer Request
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Resident</th>
                <th className="px-4 py-3 font-semibold">From Room</th>
                <th className="px-4 py-3 font-semibold">To Room</th>
                <th className="px-4 py-3 font-semibold">Transfer Date</th>
                <th className="px-4 py-3 font-semibold">Reason</th>
                <th className="px-4 py-3 font-semibold">Approved By</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map((t) => (
                <tr
                  key={t.id}
                  className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg gold-gradient text-[10px] font-bold text-navy-950">
                        {t.residentName.split(" ").map((n) => n[0]).join("")}
                      </span>
                      <div>
                        <p className="font-semibold text-slate-700 dark:text-slate-100">{t.residentName}</p>
                        <p className="text-[11px] text-slate-400">{t.residentId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">{t.fromRoom}</span>
                    <p className="text-[11px] text-slate-400">{t.fromBlock}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">{t.toRoom}</span>
                    <p className="text-[11px] text-slate-400">{t.toBlock}</p>
                  </td>
                  <td className="px-4 py-3">{t.transferDate}</td>
                  <td className="px-4 py-3 max-w-[150px] truncate text-slate-500 dark:text-slate-400">{t.reason}</td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{t.approvedBy || "\u2014"}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[t.status]}`}>
                      {t.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => { setSelectedTrf(t); setShowDetail(true); }}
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
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Transfer Request {selectedTrf.id}</h3>
              <button onClick={() => setShowDetail(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><X size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl gold-gradient text-lg font-bold text-navy-950">
                  {selectedTrf.residentName.split(" ").map((n) => n[0]).join("")}
                </span>
                <div>
                  <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{selectedTrf.residentName}</h4>
                  <p className="text-[12px] text-slate-500">{selectedTrf.residentId}</p>
                </div>
                <span className={`ml-auto inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[selectedTrf.status]}`}>
                  {selectedTrf.status}
                </span>
              </div>

              {/* Transfer Path Visualization */}
              <div className="flex items-center justify-center gap-4 p-4 rounded-lg bg-slate-50 dark:bg-navy-800/60">
                <div className="text-center">
                  <p className="text-[11px] text-slate-400">From</p>
                  <p className="text-[14px] font-bold text-slate-700 dark:text-slate-200">{selectedTrf.fromRoom}</p>
                  <p className="text-[11px] text-slate-400">{selectedTrf.fromBlock}</p>
                </div>
                <ArrowRight size={24} className="text-gold" />
                <div className="text-center">
                  <p className="text-[11px] text-slate-400">To</p>
                  <p className="text-[14px] font-bold text-slate-700 dark:text-slate-200">{selectedTrf.toRoom}</p>
                  <p className="text-[11px] text-slate-400">{selectedTrf.toBlock}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <ProfileField label="Transfer Date" value={selectedTrf.transferDate} />
                <ProfileField label="Approved By" value={selectedTrf.approvedBy || "\u2014"} />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Reason</p>
                <p className="text-[12px] text-slate-600 dark:text-slate-300 p-3 rounded-lg bg-slate-50 dark:bg-navy-800/60">{selectedTrf.reason}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Remarks</p>
                <p className="text-[12px] text-slate-600 dark:text-slate-300 p-3 rounded-lg bg-slate-50 dark:bg-navy-800/60">{selectedTrf.remarks}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* New Transfer Request Modal */}
      {showRequestForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">New Room Transfer Request</h3>
              <button onClick={() => setShowRequestForm(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><X size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Resident Name</label>
                  <input type="text" placeholder="e.g. Rahul K." className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Student ID</label>
                  <input type="text" placeholder="e.g. STU-1001" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">From Room</label>
                  <input type="text" placeholder="e.g. A-101" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">From Block</label>
                  <input type="text" placeholder="e.g. Aravind Block" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">To Room</label>
                  <input type="text" placeholder="e.g. A-202" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">To Block</label>
                  <input type="text" placeholder="e.g. Aravind Block" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Reason for Transfer</label>
                <textarea rows={2} placeholder="e.g. Moving to single room" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200 resize-none" />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Preferred Transfer Date</label>
                <input type="date" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
            </div>
            <div className="p-5 border-t border-slate-100 dark:border-navy-700/60 flex gap-3 justify-end">
              <button onClick={() => setShowRequestForm(false)} className="px-4 py-2 text-[12px] font-semibold text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-800 transition">Cancel</button>
              <button onClick={() => setShowRequestForm(false)} className="flex items-center gap-1.5 px-4 py-2 text-[12px] font-semibold gold-gradient text-navy-950 rounded-lg hover:brightness-105 transition"><CheckCircle2 size={14} /> Submit Request</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

