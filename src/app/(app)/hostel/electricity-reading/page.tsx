"use client";

import { useMemo, useState } from "react";
import {
  Zap, Search, Eye, Edit3, Building2, TrendingUp, Activity,
  IndianRupee, CheckCircle2, Plus, XCircle,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

interface MeterReading {
  id: string; block: string; meterNo: string; readingDate: string;
  prevReading: number; currentReading: number; unitsConsumed: number;
  ratePerUnit: number; amount: number; recordedBy: string;
  verifiedBy?: string; notes?: string;
}

const INITIAL_READINGS: MeterReading[] = [
  { id: "ELEC-001", block: "Block A", meterNo: "MTR-A-001", readingDate: "24 Jul 2026", prevReading: 12500, currentReading: 12840, unitsConsumed: 340, ratePerUnit: 8, amount: 2720, recordedBy: "Mohit Patel" },
  { id: "ELEC-002", block: "Block B", meterNo: "MTR-B-001", readingDate: "24 Jul 2026", prevReading: 8900, currentReading: 9160, unitsConsumed: 260, ratePerUnit: 8, amount: 2080, recordedBy: "Mohit Patel" },
  { id: "ELEC-003", block: "Block C", meterNo: "MTR-C-001", readingDate: "24 Jul 2026", prevReading: 15200, currentReading: 15580, unitsConsumed: 380, ratePerUnit: 8, amount: 3040, recordedBy: "Mohit Patel" },
  { id: "ELEC-004", block: "Kitchen", meterNo: "MTR-K-001", readingDate: "24 Jul 2026", prevReading: 32000, currentReading: 32450, unitsConsumed: 450, ratePerUnit: 9, amount: 4050, recordedBy: "Deepak Singh" },
  { id: "ELEC-005", block: "New Girls Block", meterNo: "MTR-G-001", readingDate: "24 Jul 2026", prevReading: 18400, currentReading: 18720, unitsConsumed: 320, ratePerUnit: 8, amount: 2560, recordedBy: "Mohit Patel" },
  { id: "ELEC-006", block: "Block A", meterNo: "MTR-A-001", readingDate: "23 Jul 2026", prevReading: 12160, currentReading: 12500, unitsConsumed: 340, ratePerUnit: 8, amount: 2720, recordedBy: "Mohit Patel", verifiedBy: "Vikram Sharma" },
  { id: "ELEC-007", block: "Block B", meterNo: "MTR-B-001", readingDate: "23 Jul 2026", prevReading: 8640, currentReading: 8900, unitsConsumed: 260, ratePerUnit: 8, amount: 2080, recordedBy: "Mohit Patel", verifiedBy: "Vikram Sharma" },
  { id: "ELEC-008", block: "Block C", meterNo: "MTR-C-001", readingDate: "23 Jul 2026", prevReading: 14820, currentReading: 15200, unitsConsumed: 380, ratePerUnit: 8, amount: 3040, recordedBy: "Mohit Patel", verifiedBy: "Vikram Sharma" },
  { id: "ELEC-009", block: "Old Hostel Block", meterNo: "MTR-O-001", readingDate: "24 Jul 2026", prevReading: 4500, currentReading: 4620, unitsConsumed: 120, ratePerUnit: 7, amount: 840, recordedBy: "Mohit Patel" },
  { id: "ELEC-010", block: "Shiva Block", meterNo: "MTR-S-001", readingDate: "24 Jul 2026", prevReading: 28000, currentReading: 28350, unitsConsumed: 350, ratePerUnit: 8, amount: 2800, recordedBy: "Mohit Patel" },
];

const blocks = [...new Set(INITIAL_READINGS.map((r) => r.block))];

export default function ElectricityReadingPage() {
  const [query, setQuery] = useState("");
  const [blockFilter, setBlockFilter] = useState<string>("All");
  const [readings, setReadings] = useState<MeterReading[]>(INITIAL_READINGS);
  const [showCreate, setShowCreate] = useState(false);
  const [showDetail, setShowDetail] = useState<MeterReading | null>(null);
  const [newForm, setNewForm] = useState({ block: "", meterNo: "", readingDate: "", prevReading: "", currentReading: "", ratePerUnit: "8", recordedBy: "", notes: "" });

  const totalUnits = readings.reduce((acc, r) => acc + r.unitsConsumed, 0);
  const totalAmount = readings.reduce((acc, r) => acc + r.amount, 0);
  const avgUnits = Math.round(totalUnits / readings.length);

  const filtered = useMemo(() => {
    return readings.filter((r) => {
      const mq = `${r.block} ${r.meterNo} ${r.recordedBy}`.toLowerCase().includes(query.toLowerCase());
      const mb = blockFilter === "All" || r.block === blockFilter;
      return mq && mb;
    });
  }, [query, blockFilter, readings]);

  const handleCreate = () => {
    if (!newForm.block || !newForm.meterNo || !newForm.currentReading) return;
    const prev = parseInt(newForm.prevReading) || 0;
    const curr = parseInt(newForm.currentReading);
    const rate = parseInt(newForm.ratePerUnit) || 8;
    const units = curr - prev;
    const newReading: MeterReading = {
      id: `ELEC-${String(readings.length + 1).padStart(3, "0")}`,
      block: newForm.block, meterNo: newForm.meterNo,
      readingDate: newForm.readingDate || new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      prevReading: prev, currentReading: curr, unitsConsumed: units, ratePerUnit: rate, amount: units * rate,
      recordedBy: newForm.recordedBy || "System", notes: newForm.notes || undefined,
    };
    setReadings((prev) => [newReading, ...prev]);
    setShowCreate(false);
    setNewForm({ block: "", meterNo: "", readingDate: "", prevReading: "", currentReading: "", ratePerUnit: "8", recordedBy: "", notes: "" });
  };

  const handleDelete = (id: string) => {
    setReadings((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Hostel Management · Electricity Reading" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Zap size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Total Consumption" value={`${totalUnits} units`} delta="All blocks" deltaTone="neutral" />
        <StatCard icon={<IndianRupee size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Amount" value={`₹${totalAmount.toLocaleString()}`} delta="Current readings" deltaTone="neutral" />
        <StatCard icon={<Activity size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Avg per Reading" value={`${avgUnits} units`} delta="Per meter" deltaTone="up" />
        <StatCard icon={<TrendingUp size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Highest Usage" value={`${Math.max(...readings.map((r) => r.unitsConsumed))} units`} delta="Kitchen block" deltaTone="up" />
      </div>

      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div><h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Meter Readings</h2><p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filtered.length} readings</p></div>
          <div className="flex flex-col sm:flex-row gap-2">
            <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition"><Plus size={16} /> Add Reading</button>
            <label className="relative">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." className="w-full sm:w-44 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </label>
            <select value={blockFilter} onChange={(e) => setBlockFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Blocks</option>{blocks.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Block</th><th className="px-4 py-3 font-semibold">Meter No</th><th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold">Prev Reading</th><th className="px-4 py-3 font-semibold">Current Reading</th><th className="px-4 py-3 font-semibold">Units</th>
                <th className="px-4 py-3 font-semibold">Rate</th><th className="px-4 py-3 font-semibold">Amount</th><th className="px-4 py-3 font-semibold">Recorded By</th><th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map((r) => (
                <tr key={r.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                  <td className="px-4 py-3"><div className="flex items-center gap-1.5"><Building2 size={12} className="text-gold" /><span className="font-medium text-slate-700 dark:text-slate-200">{r.block}</span></div></td>
                  <td className="px-4 py-3 font-mono text-slate-700 dark:text-slate-200">{r.meterNo}</td>
                  <td className="px-4 py-3 text-slate-500">{r.readingDate}</td>
                  <td className="px-4 py-3 font-mono text-slate-500">{r.prevReading.toLocaleString()}</td>
                  <td className="px-4 py-3 font-mono font-semibold text-slate-700 dark:text-slate-200">{r.currentReading.toLocaleString()}</td>
                  <td className="px-4 py-3"><span className="font-semibold text-amber-600 dark:text-amber-400">{r.unitsConsumed}</span></td>
                  <td className="px-4 py-3 text-slate-500">₹{r.ratePerUnit}</td>
                  <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">₹{r.amount.toLocaleString()}</td>
                  <td className="px-4 py-3 text-slate-500">{r.recordedBy}{r.verifiedBy && <CheckCircle2 size={10} className="inline ml-1 text-emerald-500" />}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => setShowDetail(r)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><Eye size={14} className="text-slate-500" /></button>
                      <button onClick={() => handleDelete(r.id)} className="rounded-lg border border-rose-200 p-1.5 hover:bg-rose-50 dark:border-rose-800 dark:hover:bg-rose-900/20 transition"><XCircle size={14} className="text-rose-500" /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {!filtered.length && <tr><td colSpan={10} className="px-4 py-10 text-center text-sm text-slate-400">No readings match the selected filters.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {/* Create Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md max-h-[85vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Add Meter Reading</h3>
              <button onClick={() => setShowCreate(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Block</label>
                  <select value={newForm.block} onChange={(e) => setNewForm({...newForm, block: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                    <option value="">Select</option>{blocks.map((b) => <option key={b} value={b}>{b}</option>)}
                  </select></div>
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Meter No</label>
                  <input value={newForm.meterNo} onChange={(e) => setNewForm({...newForm, meterNo: e.target.value})} placeholder="MTR-XXX" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
              </div>
              <div><label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Reading Date</label>
                <input type="date" value={newForm.readingDate} onChange={(e) => setNewForm({...newForm, readingDate: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Prev Reading</label>
                  <input type="number" value={newForm.prevReading} onChange={(e) => setNewForm({...newForm, prevReading: e.target.value})} placeholder="0" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Current Reading</label>
                  <input type="number" value={newForm.currentReading} onChange={(e) => setNewForm({...newForm, currentReading: e.target.value})} placeholder="0" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Rate/Unit (₹)</label>
                  <input type="number" value={newForm.ratePerUnit} onChange={(e) => setNewForm({...newForm, ratePerUnit: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Recorded By</label>
                  <input value={newForm.recordedBy} onChange={(e) => setNewForm({...newForm, recordedBy: e.target.value})} placeholder="Staff name" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
              </div>
              <div><label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Notes</label>
                <textarea value={newForm.notes} onChange={(e) => setNewForm({...newForm, notes: e.target.value})} rows={2} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200 resize-none" /></div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleCreate} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">Save Reading</button>
                <button onClick={() => setShowCreate(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {showDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Reading Details</h3>
              <button onClick={() => setShowDetail(null)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <span className="flex h-10 w-10 items-center justify-center rounded-full gold-gradient text-sm font-bold text-navy-950"><Zap size={18} /></span>
                <div><h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{showDetail.meterNo}</h4><p className="text-[12px] text-slate-500">{showDetail.block} · {showDetail.readingDate}</p></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Prev Reading</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.prevReading.toLocaleString()}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Current Reading</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.currentReading.toLocaleString()}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Units</p><p className="text-[13px] text-amber-600 mt-1 font-semibold">{showDetail.unitsConsumed}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Amount</p><p className="text-[13px] text-emerald-600 mt-1 font-semibold">₹{showDetail.amount.toLocaleString()}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Rate</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">₹{showDetail.ratePerUnit}/unit</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Recorded By</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.recordedBy}</p></div>
              </div>
              {showDetail.notes && <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Notes</p><p className="text-[13px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3 mt-1">{showDetail.notes}</p></div>}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
