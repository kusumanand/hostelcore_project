"use client";

import { useState, useMemo } from "react";
import { Download, Eye, Search, Calendar, DollarSign, TrendingUp, TrendingDown, FileText, Printer } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

interface SalarySlip {
  id: string;
  month: string;
  year: string;
  basicPay: number;
  hra: number;
  da: number;
  conveyance: number;
  medical: number;
  specialAllowance: number;
  grossPay: number;
  pf: number;
  tax: number;
  insurance: number;
  otherDeductions: number;
  totalDeductions: number;
  netPay: number;
  status: "Paid" | "Processing" | "Pending";
  paidDate: string;
}

const SALARY_SLIPS: SalarySlip[] = [
  { id: "SLP-0726", month: "July", year: "2026", basicPay: 25000, hra: 12500, da: 5000, conveyance: 2000, medical: 1500, specialAllowance: 4000, grossPay: 50000, pf: 3000, tax: 2500, insurance: 1500, otherDeductions: 1000, totalDeductions: 8000, netPay: 42000, status: "Paid", paidDate: "01 Jul 2026" },
  { id: "SLP-0626", month: "June", year: "2026", basicPay: 25000, hra: 12500, da: 5000, conveyance: 2000, medical: 1500, specialAllowance: 4000, grossPay: 50000, pf: 3000, tax: 2500, insurance: 1500, otherDeductions: 1000, totalDeductions: 8000, netPay: 42000, status: "Paid", paidDate: "01 Jun 2026" },
  { id: "SLP-0526", month: "May", year: "2026", basicPay: 25000, hra: 12500, da: 5000, conveyance: 2000, medical: 1500, specialAllowance: 4000, grossPay: 50000, pf: 3000, tax: 2500, insurance: 1500, otherDeductions: 1000, totalDeductions: 8000, netPay: 42000, status: "Paid", paidDate: "01 May 2026" },
  { id: "SLP-0426", month: "April", year: "2026", basicPay: 25000, hra: 12500, da: 5000, conveyance: 2000, medical: 1500, specialAllowance: 4000, grossPay: 50000, pf: 3000, tax: 2500, insurance: 1500, otherDeductions: 1000, totalDeductions: 8000, netPay: 42000, status: "Paid", paidDate: "01 Apr 2026" },
  { id: "SLP-0326", month: "March", year: "2026", basicPay: 25000, hra: 12500, da: 5000, conveyance: 2000, medical: 1500, specialAllowance: 4000, grossPay: 50000, pf: 3000, tax: 2500, insurance: 1500, otherDeductions: 1000, totalDeductions: 8000, netPay: 42000, status: "Paid", paidDate: "01 Mar 2026" },
  { id: "SLP-0226", month: "February", year: "2026", basicPay: 25000, hra: 12500, da: 5000, conveyance: 2000, medical: 1500, specialAllowance: 4000, grossPay: 50000, pf: 3000, tax: 2500, insurance: 1500, otherDeductions: 1000, totalDeductions: 8000, netPay: 42000, status: "Paid", paidDate: "01 Feb 2026" },
  { id: "SLP-0126", month: "January", year: "2026", basicPay: 25000, hra: 12500, da: 5000, conveyance: 2000, medical: 1500, specialAllowance: 4000, grossPay: 50000, pf: 3000, tax: 2500, insurance: 1500, otherDeductions: 1000, totalDeductions: 8000, netPay: 42000, status: "Paid", paidDate: "01 Jan 2026" },
];

const statusColors: Record<string, string> = {
  Paid: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Processing: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Pending: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
};

export default function SalarySlipPage() {
  const [selectedSlipId, setSelectedSlipId] = useState(SALARY_SLIPS[0].id);
  const [query, setQuery] = useState("");

  const selectedSlip = SALARY_SLIPS.find((s) => s.id === selectedSlipId) || SALARY_SLIPS[0];

  const filteredSlips = useMemo(() => {
    return SALARY_SLIPS.filter((s) => `${s.month} ${s.year} ${s.id}`.toLowerCase().includes(query.toLowerCase()));
  }, [query]);

  const ytdEarnings = SALARY_SLIPS.reduce((acc, s) => acc + s.grossPay, 0);
  const ytdDeductions = SALARY_SLIPS.reduce((acc, s) => acc + s.totalDeductions, 0);
  const ytdNet = SALARY_SLIPS.reduce((acc, s) => acc + s.netPay, 0);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="Employee Self Service · Salary Slip" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<DollarSign size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Monthly Net Pay" value={`₹${(selectedSlip.netPay / 1000).toFixed(1)}K`} delta={selectedSlip.month} deltaTone="up" />
        <StatCard icon={<TrendingUp size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="YTD Earnings" value={`₹${(ytdEarnings / 1000).toFixed(0)}K`} delta="Year to date" deltaTone="up" />
        <StatCard icon={<TrendingDown size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="YTD Deductions" value={`₹${(ytdDeductions / 1000).toFixed(0)}K`} delta="Total deducted" deltaTone="down" />
        <StatCard icon={<DollarSign size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="YTD Net Pay" value={`₹${(ytdNet / 1000).toFixed(0)}K`} delta="Net received" deltaTone="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Salary Slip Detail */}
        <section className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-navy-700/60 pb-4">
            <div>
              <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Salary Slip · {selectedSlip.month} {selectedSlip.year}</h2>
              <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{selectedSlip.id} · Paid on {selectedSlip.paidDate}</p>
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-1.5 border border-slate-200 text-slate-600 text-[12px] font-semibold px-3 py-2 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-800 transition">
                <Printer size={14} /> Print
              </button>
              <button className="flex items-center gap-1.5 gold-gradient text-navy-950 text-[12px] font-semibold px-3 py-2 rounded-lg hover:brightness-105 transition">
                <Download size={14} /> Download
              </button>
            </div>
          </div>

          {/* Employee Info */}
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 pb-4 border-b border-slate-100 dark:border-navy-700/60">
            <ProfileField label="Employee Name" value="Vikram Sharma" />
            <ProfileField label="Employee ID" value="STF-2001" />
            <ProfileField label="Department" value="Administration" />
            <ProfileField label="Designation" value="Warden" />
            <ProfileField label="PAN" value="ABCDE1234F" />
            <ProfileField label="Bank Account" value="XXXX-XXXX-1234" />
          </div>

          {/* Earnings */}
          <div className="mt-4">
            <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 mb-3">Earnings</h3>
            <div className="space-y-2">
              {[
                { label: "Basic Pay", amount: selectedSlip.basicPay },
                { label: "House Rent Allowance (HRA)", amount: selectedSlip.hra },
                { label: "Dearness Allowance (DA)", amount: selectedSlip.da },
                { label: "Conveyance Allowance", amount: selectedSlip.conveyance },
                { label: "Medical Allowance", amount: selectedSlip.medical },
                { label: "Special Allowance", amount: selectedSlip.specialAllowance },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between py-1.5 text-[12px]">
                  <span className="text-slate-600 dark:text-slate-300">{item.label}</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">₹{item.amount.toLocaleString()}</span>
                </div>
              ))}
              <div className="flex items-center justify-between py-2 border-t border-slate-100 dark:border-navy-700/60 mt-2">
                <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">Gross Pay</span>
                <span className="text-[13px] font-bold text-emerald-600">₹{selectedSlip.grossPay.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Deductions */}
          <div className="mt-4">
            <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 mb-3">Deductions</h3>
            <div className="space-y-2">
              {[
                { label: "Provident Fund (PF)", amount: selectedSlip.pf },
                { label: "Income Tax (TDS)", amount: selectedSlip.tax },
                { label: "Health Insurance", amount: selectedSlip.insurance },
                { label: "Other Deductions", amount: selectedSlip.otherDeductions },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between py-1.5 text-[12px]">
                  <span className="text-slate-600 dark:text-slate-300">{item.label}</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">₹{item.amount.toLocaleString()}</span>
                </div>
              ))}
              <div className="flex items-center justify-between py-2 border-t border-slate-100 dark:border-navy-700/60 mt-2">
                <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">Total Deductions</span>
                <span className="text-[13px] font-bold text-rose-600">₹{selectedSlip.totalDeductions.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Net Pay */}
          <div className="mt-4 p-4 rounded-lg gold-gradient/10 border border-gold/20 dark:border-gold/30">
            <div className="flex items-center justify-between">
              <span className="text-[15px] font-bold text-slate-800 dark:text-white">Net Pay</span>
              <span className="text-xl font-bold text-navy-950 dark:text-white">₹{selectedSlip.netPay.toLocaleString()}</span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">Amount credited to your account</p>
          </div>
        </section>

        {/* Salary Slip History */}
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Salary History</h2>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
          </div>
          <div className="divide-y divide-slate-100 dark:divide-navy-700/60">
            {filteredSlips.map((slip) => (
              <div
                key={slip.id}
                onClick={() => setSelectedSlipId(slip.id)}
                className={`p-4 cursor-pointer hover:bg-gold/5 dark:hover:bg-navy-700/30 transition ${selectedSlip.id === slip.id ? "bg-gold/10" : ""}`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">{slip.month} {slip.year}</p>
                    <p className="text-[11px] text-slate-400">{slip.id}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[13px] font-bold text-slate-700 dark:text-slate-200">₹{slip.netPay.toLocaleString()}</p>
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${statusColors[slip.status]}`}>{slip.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}