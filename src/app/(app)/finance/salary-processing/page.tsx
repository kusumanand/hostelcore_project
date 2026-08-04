"use client";

import { Wallet, Clock, Users, ArrowRight, FileText } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function SalaryProcessingPage() {
  return (
    <ModulePage
      title="Salary Processing"
      description="Process employee salaries, generate payroll runs, and manage monthly salary disbursements."
      icon={<Wallet size={22} />}
      stats={[
        { label: "Employees", value: "124", delta: "Active payroll", icon: <Users size={18} />, color: "#4338CA", bgColor: "#EEF0FD" },
        { label: "Pending Payroll", value: "9", delta: "Awaiting approval", icon: <Clock size={18} />, color: "#059669", bgColor: "#E6F7EF" },
        { label: "Net Payout", value: "₹42.7L", delta: "This cycle", icon: <FileText size={18} />, color: "#B6852A", bgColor: "#FBF1DD" },
      ]}
      features={[
        { label: "Bulk Salary Runs", description: "Process payroll for multiple departments in one step.", icon: <Wallet size={20} /> },
        { label: "Approval Tracking", description: "Monitor payroll status and approvals in real-time.", icon: <ArrowRight size={20} /> },
        { label: "Employee Payments", description: "View salary disbursement history by employee.", icon: <Users size={20} /> },
      ]}
      quickLinks={[
        { label: "Start Payroll Run", href: "/finance/salary-processing/start", icon: <Clock size={18} />, description: "Begin a new salary processing cycle." },
        { label: "Payroll Settings", href: "/finance/salary-processing/settings", icon: <FileText size={18} />, description: "Update salary components and payroll rules." },
      ]}
    />
  );
}
