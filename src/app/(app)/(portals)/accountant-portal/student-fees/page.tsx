"use client";

import { useEffect, useMemo, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { IndianRupee, ListTree, Receipt, Users, Plus, Pencil, CheckCircle2, XCircle } from "lucide-react";
import { STUDENT_FEES, FEE_STRUCTURE, REFUND_REQUESTS, type StudentFee } from "@/lib/data/accountant-data";

type FeeStructureItem = (typeof FEE_STRUCTURE)[number];

type RefundRequest = (typeof REFUND_REQUESTS)[number];

const STATUS_CLASS: Record<StudentFee["status"], string> = {
  Paid: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Due: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Overdue: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

function FeeDashboardTab({ total, paid, pending }: { total: number; paid: number; pending: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <StatCard icon={<IndianRupee size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Total Fee Collection" value={`₹${total.toLocaleString("en-IN")}`} deltaTone="neutral" delta="All invoices" />
      <StatCard icon={<IndianRupee size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Paid" value={`₹${paid.toLocaleString("en-IN")}`} deltaTone="up" delta="Collected" />
      <StatCard icon={<IndianRupee size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Pending / Overdue" value={`₹${pending.toLocaleString("en-IN")}`} deltaTone="down" delta="Outstanding" />
    </div>
  );
}

function FeeStructureTab({ feeStructure, selectedIndex, onSelect, onChange, onSubmit, success }: {
  feeStructure: FeeStructureItem[];
  selectedIndex: number | null;
  onSelect: (index: number) => void;
  onChange: (field: string, value: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  success: boolean;
}) {
  return (
    <div className="space-y-4">
      <section className="card divide-y divide-slate-100 dark:divide-navy-700">
        {feeStructure.map((f, i) => (
          <button key={i} type="button" onClick={() => onSelect(i)} className="w-full text-left p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-navy-700/40 transition">
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{f.type}</p>
            <span className="text-[12px] text-slate-500 dark:text-slate-400">₹{f.amount.toLocaleString("en-IN")} · {f.frequency}</span>
          </button>
        ))}
      </section>

      <section className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Edit Fee Structure</h3>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">Select a fee item above to update amount or frequency.</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-[11px] text-slate-600 dark:bg-navy-700 dark:text-slate-300">Admin Form</span>
        </div>

        {selectedIndex === null ? (
          <p className="text-[12px] text-slate-500 dark:text-slate-400">Choose a fee category before editing.</p>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">Fee Type</label>
              <input value={feeStructure[selectedIndex].type} disabled className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500 outline-none dark:border-navy-700 dark:bg-navy-900 dark:text-slate-400" />
            </div>
            <div>
              <label className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">Amount</label>
              <input value={feeStructure[selectedIndex].amount} onChange={(e) => onChange("amount", e.target.value)} className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200" />
            </div>
            <div>
              <label className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">Frequency</label>
              <input value={feeStructure[selectedIndex].frequency} onChange={(e) => onChange("frequency", e.target.value)} className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200" />
            </div>
            <div className="flex items-end justify-end">
              <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
                <Pencil size={14} /> Save Changes
              </button>
            </div>
            {success && <div className="md:col-span-2"><InlineBanner tone="success" message="Fee structure updated successfully" /></div>}
          </form>
        )}
      </section>
    </div>
  );
}

function CollectionTab() {
  const [success, setSuccess] = useState(false);
  return (
    <div className="space-y-4">
      <section className="card p-5 max-w-lg">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Collect Fees / Offline Payment Entry</h3>
        <div className="grid grid-cols-2 gap-3 mb-3">
          <input placeholder="Student name" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
          <input placeholder="Amount (₹)" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
        {success && <div className="mb-3"><InlineBanner tone="success" message="Payment recorded and receipt generated" /></div>}
        <button onClick={() => setSuccess(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
          <Plus size={14} /> Record Payment
        </button>
      </section>
      <section className="card divide-y divide-slate-100 dark:divide-navy-700">
        {STUDENT_FEES.map((f) => (
          <div key={f.id} className="p-4 flex items-center justify-between">
            <div>
              <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{f.student} · {f.room}</p>
              <p className="text-[12px] text-slate-500 dark:text-slate-400">Due {f.dueDate}</p>
            </div>
            <div className="text-right">
              <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">₹{f.amount.toLocaleString("en-IN")}</p>
              <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${STATUS_CLASS[f.status]}`}>{f.status}</span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

function StudentAccountsTab({ refundRequests, onApprove }: { refundRequests: RefundRequest[]; onApprove: (id: string) => void }) {
  return refundRequests.length === 0 ? (
    <EmptyState icon={<Users size={20} />} title="No refund requests" description="Student refund and fee waiver requests will appear here." />
  ) : (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {refundRequests.map((r) => (
        <div key={r.id} className="p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{r.student}</p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">{r.reason}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">₹{r.amount.toLocaleString("en-IN")}</span>
            {r.status === "Pending" ? (
              <button onClick={() => onApprove(r.id)} className="rounded-lg bg-emerald-50 px-4 py-2 text-[12px] font-semibold text-emerald-700 hover:bg-emerald-100 transition">Approve</button>
            ) : (
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">Approved</span>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}

export default function StudentFeeManagementPage() {
  const [loading, setLoading] = useState(true);
  const [feeStructure, setFeeStructure] = useState<FeeStructureItem[]>(FEE_STRUCTURE);
  const [selectedFeeIndex, setSelectedFeeIndex] = useState<number | null>(null);
  const [editValues, setEditValues] = useState({ amount: "", frequency: "" });
  const [feeSuccess, setFeeSuccess] = useState(false);
  const [refundRequests, setRefundRequests] = useState<RefundRequest[]>(REFUND_REQUESTS);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (selectedFeeIndex === null) return;
    const item = feeStructure[selectedFeeIndex];
    setEditValues({ amount: String(item.amount), frequency: item.frequency });
  }, [selectedFeeIndex, feeStructure]);

  const handleSelectFee = (index: number) => setSelectedFeeIndex(index);

  const handleEditChange = (field: string, value: string) => setEditValues((prev) => ({ ...prev, [field]: value }));

  const handleEditSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (selectedFeeIndex === null) return;
    const updated = [...feeStructure];
    updated[selectedFeeIndex] = {
      ...updated[selectedFeeIndex],
      amount: Number(editValues.amount) || updated[selectedFeeIndex].amount,
      frequency: editValues.frequency || updated[selectedFeeIndex].frequency,
    };
    setFeeStructure(updated);
    setFeeSuccess(true);
    setTimeout(() => setFeeSuccess(false), 2200);
  };

  const total = STUDENT_FEES.reduce((sum, f) => sum + f.amount, 0);
  const paid = STUDENT_FEES.filter((f) => f.status === "Paid").reduce((sum, f) => sum + f.amount, 0);
  const pending = total - paid;

  const handleApproveRefund = (id: string) => {
    setRefundRequests((prev) => prev.map((request) => request.id === id ? { ...request, status: "Approved" as any } : request));
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Accountant Portal · Student Fee Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "dashboard", label: "Fee Dashboard", icon: <IndianRupee size={13} />, content: <FeeDashboardTab total={total} paid={paid} pending={pending} /> },
            { id: "structure", label: "Fee Structure", icon: <ListTree size={13} />, content: <FeeStructureTab feeStructure={feeStructure} selectedIndex={selectedFeeIndex} onSelect={handleSelectFee} onChange={handleEditChange} onSubmit={handleEditSubmit} success={feeSuccess} /> },
            { id: "collection", label: "Fee Collection", icon: <Receipt size={13} />, content: <CollectionTab /> },
            { id: "accounts", label: "Student Accounts / Refunds", icon: <Users size={13} />, content: <StudentAccountsTab refundRequests={refundRequests} onApprove={handleApproveRefund} /> },
          ]}
        />
      )}
    </main>
  );
}
