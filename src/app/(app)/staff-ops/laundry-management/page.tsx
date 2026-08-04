"use client";

import { useMemo, useState } from "react";
import {
  Shirt,
  Search,
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  Eye,
  Edit3,
  Filter,
  Loader2,
  Package,
  User,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

type LaundryStatus = "Pending" | "Processing" | "Washing" | "Drying" | "Ready" | "Delivered" | "Cancelled";
type LaundryType = "General Wash" | "Dry Clean" | "Iron Only" | "Bed Sheets" | "Towels";

interface LaundryRequest {
  id: string;
  customerName: string;
  roomNo: string;
  items: number;
  type: LaundryType;
  weight: string;
  receivedDate: string;
  expectedDelivery: string;
  deliveredDate?: string;
  status: LaundryStatus;
  assignedTo: string;
  notes?: string;
  amount: string;
}

const LAUNDRY_REQUESTS: LaundryRequest[] = [
  { id: "LND-001", customerName: "Rahul Verma", roomNo: "A-101", items: 5, type: "General Wash", weight: "2.5 kg", receivedDate: "24 Jul 2026", expectedDelivery: "25 Jul 2026", status: "Ready", assignedTo: "Anjali Singh", amount: "₹150" },
  { id: "LND-002", customerName: "Sneha Patel", roomNo: "B-204", items: 3, type: "Dry Clean", weight: "1.2 kg", receivedDate: "24 Jul 2026", expectedDelivery: "26 Jul 2026", status: "Processing", assignedTo: "Anjali Singh", amount: "₹300" },
  { id: "LND-003", customerName: "Amit Kumar", roomNo: "C-310", items: 8, type: "General Wash", weight: "4.0 kg", receivedDate: "24 Jul 2026", expectedDelivery: "25 Jul 2026", status: "Washing", assignedTo: "Anjali Singh", notes: "Separate whites and colors", amount: "₹240" },
  { id: "LND-004", customerName: "Priya Sharma", roomNo: "A-115", items: 2, type: "Iron Only", weight: "0.8 kg", receivedDate: "23 Jul 2026", expectedDelivery: "24 Jul 2026", status: "Delivered", deliveredDate: "24 Jul 2026", assignedTo: "Anjali Singh", amount: "₹60" },
  { id: "LND-005", customerName: "Vikram Singh", roomNo: "B-201", items: 10, type: "Bed Sheets", weight: "5.0 kg", receivedDate: "23 Jul 2026", expectedDelivery: "25 Jul 2026", status: "Drying", assignedTo: "Anjali Singh", amount: "₹400" },
  { id: "LND-006", customerName: "Neha Gupta", roomNo: "C-305", items: 4, type: "General Wash", weight: "2.0 kg", receivedDate: "24 Jul 2026", expectedDelivery: "25 Jul 2026", status: "Pending", assignedTo: "Anjali Singh", amount: "₹120" },
  { id: "LND-007", customerName: "Rohit Joshi", roomNo: "A-108", items: 6, type: "Towels", weight: "3.0 kg", receivedDate: "22 Jul 2026", expectedDelivery: "24 Jul 2026", status: "Delivered", deliveredDate: "24 Jul 2026", assignedTo: "Anjali Singh", amount: "₹180" },
  { id: "LND-008", customerName: "Kavita Reddy", roomNo: "B-212", items: 3, type: "Dry Clean", weight: "1.5 kg", receivedDate: "24 Jul 2026", expectedDelivery: "27 Jul 2026", status: "Pending", assignedTo: "Anjali Singh", notes: "Stain removal needed on suit", amount: "₹350" },
  { id: "LND-009", customerName: "Suresh Nair", roomNo: "C-301", items: 7, type: "General Wash", weight: "3.5 kg", receivedDate: "23 Jul 2026", expectedDelivery: "24 Jul 2026", status: "Ready", assignedTo: "Anjali Singh", amount: "₹210" },
  { id: "LND-010", customerName: "Deepa Menon", roomNo: "A-102", items: 2, type: "Iron Only", weight: "0.5 kg", receivedDate: "24 Jul 2026", expectedDelivery: "24 Jul 2026", status: "Processing", assignedTo: "Anjali Singh", amount: "₹40" },
];

const statusColors: Record<LaundryStatus, string> = {
  Pending: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
  Processing: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Washing: "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300",
  Drying: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Ready: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Delivered: "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-300",
  Cancelled: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

const statusIcons: Record<LaundryStatus, React.ReactNode> = {
  Pending: <Clock size={12} />,
  Processing: <Loader2 size={12} />,
  Washing: <Loader2 size={12} />,
  Drying: <AlertTriangle size={12} />,
  Ready: <CheckCircle2 size={12} />,
  Delivered: <CheckCircle2 size={12} />,
  Cancelled: <XCircle size={12} />,
};

const typeColors: Record<LaundryType, string> = {
  "General Wash": "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  "Dry Clean": "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300",
  "Iron Only": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  "Bed Sheets": "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "Towels": "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300",
};

export default function LaundryManagementPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<LaundryStatus | "All">("All");
  const [selectedRequest, setSelectedRequest] = useState<LaundryRequest | null>(null);
  const [showModal, setShowModal] = useState(false);

  const pending = LAUNDRY_REQUESTS.filter((r) => r.status === "Pending").length;
  const processing = LAUNDRY_REQUESTS.filter((r) => r.status === "Processing" || r.status === "Washing" || r.status === "Drying").length;
  const ready = LAUNDRY_REQUESTS.filter((r) => r.status === "Ready").length;
  const delivered = LAUNDRY_REQUESTS.filter((r) => r.status === "Delivered").length;

  const filteredRequests = useMemo(() => {
    return LAUNDRY_REQUESTS.filter((r) => {
      const matchesQuery = `${r.customerName} ${r.roomNo} ${r.id} ${r.type} ${r.assignedTo}`.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === "All" || r.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [query, statusFilter]);

  const openDetail = (req: LaundryRequest) => {
    setSelectedRequest(req);
    setShowModal(true);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Staff Operations · Laundry Management" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending" value={String(pending)} delta="Awaiting processing" deltaTone="neutral" />
        <StatCard icon={<Loader2 size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="In Progress" value={String(processing)} delta="Being processed" deltaTone="up" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Ready" value={String(ready)} delta="Ready for delivery" deltaTone="up" />
        <StatCard icon={<Package size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Delivered" value={String(delivered)} delta="Completed" deltaTone="up" />
      </div>

      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Laundry Requests</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filteredRequests.length} of {LAUNDRY_REQUESTS.length} requests</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <label className="relative">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search customer or room..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as LaundryStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Washing">Washing</option>
              <option value="Drying">Drying</option>
              <option value="Ready">Ready</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Customer</th>
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">Items</th>
                <th className="px-4 py-3 font-semibold">Weight</th>
                <th className="px-4 py-3 font-semibold">Expected</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Amount</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filteredRequests.map((req) => (
                <tr key={req.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full gold-gradient text-[9px] font-bold text-navy-950">
                        {req.customerName.split(" ").map((p) => p[0]).join("")}
                      </span>
                      <div>
                        <p className="font-medium text-slate-700 dark:text-slate-200">{req.customerName}</p>
                        <p className="text-[10px] text-slate-400">Room {req.roomNo} · {req.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${typeColors[req.type]}`}>{req.type}</span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{req.items}</td>
                  <td className="px-4 py-3 text-slate-500">{req.weight}</td>
                  <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{req.expectedDelivery}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[req.status]}`}>
                      {statusIcons[req.status]} {req.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{req.amount}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => openDetail(req)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="View Details"><Eye size={14} className="text-slate-500" /></button>
                      <button className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="Edit"><Edit3 size={14} className="text-slate-500" /></button>
                      {req.status === "Ready" && (
                        <button className="rounded-lg border border-emerald-200 p-1.5 hover:bg-emerald-50 dark:border-emerald-700/30 dark:hover:bg-emerald-900/20 transition" title="Mark Delivered"><Package size={14} className="text-emerald-600" /></button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {!filteredRequests.length && (
                <tr><td colSpan={8} className="px-4 py-10 text-center text-sm text-slate-400">No laundry requests match the selected filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {showModal && selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Laundry Request Details</h3>
              <button onClick={() => setShowModal(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">{selectedRequest.id}</span>
                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[selectedRequest.status]}`}>{selectedRequest.status}</span>
              </div>
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <span className="flex h-10 w-10 items-center justify-center rounded-full gold-gradient text-sm font-bold text-navy-950">{selectedRequest.customerName.split(" ").map((p) => p[0]).join("")}</span>
                <div><h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{selectedRequest.customerName}</h4><p className="text-[12px] text-slate-500">Room {selectedRequest.roomNo}</p></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Service Type</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRequest.type}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Items Count</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRequest.items}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Weight</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRequest.weight}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Amount</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRequest.amount}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Received Date</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRequest.receivedDate}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Expected Delivery</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRequest.expectedDelivery}</p></div>
                {selectedRequest.deliveredDate && <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Delivered Date</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRequest.deliveredDate}</p></div>}
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Assigned To</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedRequest.assignedTo}</p></div>
              </div>
              {selectedRequest.notes && (
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Notes</p><p className="text-[13px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3 mt-1">{selectedRequest.notes}</p></div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}