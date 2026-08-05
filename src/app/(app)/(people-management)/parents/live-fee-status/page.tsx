"use client";

import { useState, useMemo } from "react";
import {
  DollarSign,
  CheckCircle,
  XCircle,
  Clock,
  Search,
  Filter,
  X,
  ChevronRight,
  Calendar,
  User,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  CreditCard,
  Banknote,
  Receipt,
  Eye,
  FileText,
  Download,
  Printer,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  parentId: string;
  parentName: string;
  hostel: string;
  room: string;
  feeType: string;
  amount: number;
  paid: number;
  due: number;
  dueDate: string;
  status: "Paid" | "Partial" | "Overdue" | "Pending";
  paidDate?: string;
  paymentMethod?: string;
  transactionId?: string;
  lateFee?: number;
  semester: string;
  academicYear: string;
}

const initialFeeRecords: FeeRecord[] = [
  { id: "FEE-001", studentId: "STU-001", studentName: "Aarav Sharma", parentId: "PAR001", parentName: "Rajesh Sharma", hostel: "Boys Hostel A", room: "A-101", feeType: "Hostel Fee - July 2026", amount: 15000, paid: 15000, due: 0, dueDate: "15 Jul 2026", status: "Paid", paidDate: "10 Jul 2026", paymentMethod: "Online Transfer", transactionId: "TXN-001", semester: "Odd Semester", academicYear: "2026-27" },
  { id: "FEE-002", studentId: "STU-002", studentName: "Ananya Gupta", parentId: "PAR003", parentName: "Anil Gupta", hostel: "Girls Hostel", room: "G-201", feeType: "Hostel Fee - July 2026", amount: 15000, paid: 10000, due: 5000, dueDate: "15 Jul 2026", status: "Partial", paidDate: "12 Jul 2026", paymentMethod: "Credit Card", transactionId: "TXN-002", semester: "Odd Semester", academicYear: "2026-27" },
  { id: "FEE-003", studentId: "STU-003", studentName: "Neha Verma", parentId: "PAR005", parentName: "Rakesh Verma", hostel: "Girls Hostel", room: "G-105", feeType: "Hostel Fee - July 2026", amount: 15000, paid: 0, due: 15000, dueDate: "15 Jul 2026", status: "Overdue", lateFee: 500, semester: "Odd Semester", academicYear: "2026-27" },
  { id: "FEE-004", studentId: "STU-004", studentName: "Rohan Singh", parentId: "PAR006", parentName: "Kavita Singh", hostel: "Boys Hostel B", room: "B-301", feeType: "Hostel Fee - July 2026", amount: 15000, paid: 0, due: 15000, dueDate: "15 Jul 2026", status: "Pending", semester: "Odd Semester", academicYear: "2026-27" },
  { id: "FEE-005", studentId: "STU-001", studentName: "Aarav Sharma", parentId: "PAR001", parentName: "Rajesh Sharma", hostel: "Boys Hostel A", room: "A-101", feeType: "Mess Fee - July 2026", amount: 5000, paid: 5000, due: 0, dueDate: "15 Jul 2026", status: "Paid", paidDate: "10 Jul 2026", paymentMethod: "Online Transfer", transactionId: "TXN-003", semester: "Odd Semester", academicYear: "2026-27" },
  { id: "FEE-006", studentId: "STU-002", studentName: "Ananya Gupta", parentId: "PAR003", parentName: "Anil Gupta", hostel: "Girls Hostel", room: "G-201", feeType: "Mess Fee - July 2026", amount: 5000, paid: 5000, due: 0, dueDate: "15 Jul 2026", status: "Paid", paidDate: "12 Jul 2026", paymentMethod: "Credit Card", transactionId: "TXN-004", semester: "Odd Semester", academicYear: "2026-27" },
  { id: "FEE-007", studentId: "STU-003", studentName: "Neha Verma", parentId: "PAR005", parentName: "Rakesh Verma", hostel: "Girls Hostel", room: "G-105", feeType: "Mess Fee - July 2026", amount: 5000, paid: 0, due: 5000, dueDate: "15 Jul 2026", status: "Overdue", lateFee: 200, semester: "Odd Semester", academicYear: "2026-27" },
  { id: "FEE-008", studentId: "STU-004", studentName: "Rohan Singh", parentId: "PAR006", parentName: "Kavita Singh", hostel: "Boys Hostel B", room: "B-301", feeType: "Mess Fee - July 2026", amount: 5000, paid: 0, due: 5000, dueDate: "15 Jul 2026", status: "Pending", semester: "Odd Semester", academicYear: "2026-27" },
  { id: "FEE-009", studentId: "STU-001", studentName: "Aarav Sharma", parentId: "PAR001", parentName: "Rajesh Sharma", hostel: "Boys Hostel A", room: "A-101", feeType: "Security Deposit (Refundable)", amount: 10000, paid: 10000, due: 0, dueDate: "01 Jun 2026", status: "Paid", paidDate: "01 Jun 2026", paymentMethod: "Online Transfer", transactionId: "TXN-005", semester: "Annual", academicYear: "2026-27" },
  { id: "FEE-010", studentId: "STU-002", studentName: "Ananya Gupta", parentId: "PAR003", parentName: "Anil Gupta", hostel: "Girls Hostel", room: "G-201", feeType: "Security Deposit (Refundable)", amount: 10000, paid: 10000, due: 0, dueDate: "01 Jun 2026", status: "Paid", paidDate: "01 Jun 2026", paymentMethod: "Online Transfer", transactionId: "TXN-006", semester: "Annual", academicYear: "2026-27" },
];

const statusStyle: Record<string, string> = {
  Paid: "bg-emerald-50 text-emerald-700",
  Partial: "bg-amber-50 text-amber-700",
  Overdue: "bg-rose-50 text-rose-700",
  Pending: "bg-blue-50 text-blue-700",
};

export default function LiveFeeStatusPage() {
  const [records, setRecords] = useState(initialFeeRecords);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [selectedRecord, setSelectedRecord] = useState<FeeRecord | null>(null);
  const [showDetail, setShowDetail] = useState(false);

  const filteredRecords = useMemo(() => {
    return records.filter((r) => {
      const q = search.toLowerCase();
      const matchesSearch = !q || r.studentName.toLowerCase().includes(q) || r.parentName.toLowerCase().includes(q) || r.feeType.toLowerCase().includes(q) || r.id.toLowerCase().includes(q);
      const matchesStatus = statusFilter === "All" || r.status === statusFilter;
      const matchesType = typeFilter === "All" || r.feeType.includes(typeFilter);
      return matchesSearch && matchesStatus && matchesType;
    });
  }, [records, search, statusFilter, typeFilter]);

  const totalCollected = useMemo(() => records.reduce((sum, r) => sum + r.paid, 0), [records]);
  const totalDue = useMemo(() => records.reduce((sum, r) => sum + r.due, 0), [records]);

  const stats = [
    { label: "Total Records", value: records.length, icon: Receipt, color: "#4338CA", bg: "#EEF0FD" },
    { label: "Total Collected", value: `₹${totalCollected.toLocaleString()}`, icon: DollarSign, color: "#059669", bg: "#E6F7EF" },
    { label: "Total Due", value: `₹${totalDue.toLocaleString()}`, icon: AlertTriangle, color: "#E11D48", bg: "#FDE9ED" },
    { label: "Overdue", value: records.filter(r => r.status === "Overdue").length, icon: Clock, color: "#D97706", bg: "#FEF3C7" },
  ];

  const formatCurrency = (amount: number) => `₹${amount.toLocaleString()}`;

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · People Management · Live Fee Status" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((s) => (
          <StatCard key={s.label} icon={<s.icon size={18} />} iconColor={s.color} iconBg={s.bg} label={s.label} value={String(s.value)} delta="" deltaTone="neutral" />
        ))}
      </div>

      <div className="card p-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by student, parent, or fee type..." className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-[13px] text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold/40" />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <Filter size={14} className="text-slate-400 shrink-0" />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="text-[12px] px-3 py-1.5 rounded-full border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-500 dark:text-slate-400">
            <option>All Status</option>
            <option>Paid</option>
            <option>Partial</option>
            <option>Overdue</option>
            <option>Pending</option>
          </select>
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="text-[12px] px-3 py-1.5 rounded-full border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-500 dark:text-slate-400">
            <option>All Types</option>
            <option>Hostel Fee</option>
            <option>Mess Fee</option>
            <option>Security Deposit</option>
          </select>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 dark:border-navy-700/60 text-[11px] uppercase tracking-wide text-slate-400">
                <th className="px-4 py-3 font-medium">Student</th>
                <th className="px-4 py-3 font-medium">Fee Type</th>
                <th className="px-4 py-3 font-medium">Amount</th>
                <th className="px-4 py-3 font-medium">Paid</th>
                <th className="px-4 py-3 font-medium">Due</th>
                <th className="px-4 py-3 font-medium">Due Date</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map((record) => (
                <tr key={record.id} className="border-b last:border-0 border-slate-50 dark:border-navy-800 hover:bg-slate-50/70 dark:hover:bg-navy-800/40 cursor-pointer transition-colors" onClick={() => { setSelectedRecord(record); setShowDetail(true); }}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full gold-gradient flex items-center justify-center text-navy-950 font-semibold text-[12px] shrink-0">
                        {record.studentName.split(" ").map(n => n[0]).slice(0, 2).join("")}
                      </div>
                      <div>
                        <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{record.studentName}</p>
                        <p className="text-[11px] text-slate-400">{record.parentName}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400 max-w-[200px] truncate">{record.feeType}</td>
                  <td className="px-4 py-3 text-[13px] font-semibold text-slate-700 dark:text-slate-200">{formatCurrency(record.amount)}</td>
                  <td className="px-4 py-3 text-[13px] text-emerald-600 font-medium">{formatCurrency(record.paid)}</td>
                  <td className="px-4 py-3 text-[13px] text-rose-600 font-medium">{formatCurrency(record.due)}</td>
                  <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400 whitespace-nowrap">{record.dueDate}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${statusStyle[record.status]}`}>{record.status}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={(e) => { e.stopPropagation(); setSelectedRecord(record); setShowDetail(true); }} className="p-1.5 hover:bg-slate-100 rounded dark:hover:bg-navy-700" title="View Details">
                      <Eye size={14} className="text-slate-500" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredRecords.length === 0 && (
                <tr><td colSpan={8} className="px-4 py-10 text-center text-[13px] text-slate-400">No fee records found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showDetail && selectedRecord && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={() => setShowDetail(false)}>
          <div onClick={(e) => e.stopPropagation()} className="h-full w-full max-w-md bg-white dark:bg-navy-900 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-navy-700/60">
              <div>
                <p className="text-[15px] font-semibold text-slate-800 dark:text-white">{selectedRecord.studentName}</p>
                <p className="text-[12px] text-slate-400">{selectedRecord.id}</p>
              </div>
              <button onClick={() => setShowDetail(false)} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100"><X size={16} /></button>
            </div>
            <div className="p-4 space-y-5">
              <span className={`inline-block text-[11px] font-medium px-2.5 py-1 rounded-full ${statusStyle[selectedRecord.status]}`}>{selectedRecord.status}</span>
              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Student</h4>
                <p className="text-[13px] text-slate-600 dark:text-slate-300 font-medium mt-1">{selectedRecord.studentName}</p>
                <p className="text-[12px] text-slate-400">{selectedRecord.studentId}</p>
              </section>
              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Parent</h4>
                <p className="text-[13px] text-slate-600 dark:text-slate-300 mt-1">{selectedRecord.parentName}</p>
              </section>
              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Fee Details</h4>
                <div className="mt-2 space-y-2 text-[13px] text-slate-600 dark:text-slate-300">
                  <p><span className="font-medium">Type:</span> {selectedRecord.feeType}</p>
                  <p><span className="font-medium">Semester:</span> {selectedRecord.semester}</p>
                  <p><span className="font-medium">Academic Year:</span> {selectedRecord.academicYear}</p>
                  <p><span className="font-medium">Amount:</span> {formatCurrency(selectedRecord.amount)}</p>
                  <p><span className="font-medium">Paid:</span> <span className="text-emerald-600">{formatCurrency(selectedRecord.paid)}</span></p>
                  <p><span className="font-medium">Due:</span> <span className="text-rose-600">{formatCurrency(selectedRecord.due)}</span></p>
                  <p><span className="font-medium">Due Date:</span> {selectedRecord.dueDate}</p>
                  {selectedRecord.lateFee && <p><span className="font-medium">Late Fee:</span> <span className="text-rose-600">{formatCurrency(selectedRecord.lateFee)}</span></p>}
                </div>
              </section>
              {selectedRecord.status === "Paid" || selectedRecord.status === "Partial" ? (
                <section>
                  <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Payment Info</h4>
                  <div className="mt-2 space-y-2 text-[13px] text-slate-600 dark:text-slate-300">
                    <p><span className="font-medium">Paid On:</span> {selectedRecord.paidDate}</p>
                    <p><span className="font-medium">Method:</span> {selectedRecord.paymentMethod}</p>
                    <p><span className="font-medium">Transaction:</span> {selectedRecord.transactionId}</p>
                  </div>
                </section>
              ) : null}
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition flex items-center justify-center gap-2">
                  <Download size={16} /> Receipt
                </button>
                <button className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 transition flex items-center justify-center gap-2">
                  <Printer size={16} /> Print
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}