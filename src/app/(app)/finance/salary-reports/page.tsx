"use client";

import { FileText, BarChart3, DollarSign, ArrowRight, Clock } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function SalaryReportsPage() {
  return (
    <ModulePage
      title="Salary Reports"
      description="Generate payroll reports, payslip summaries, and salary analytics for your workforce."
      icon={<FileText size={22} />}
      stats={[
        { label: "Payslips Generated", value: "124", delta: "Complete", icon: <DollarSign size={18} />, color: "#4338CA", bgColor: "#EEF0FD" },
        { label: "Report Types", value: "5", delta: "Available", icon: <BarChart3 size={18} />, color: "#059669", bgColor: "#E6F7EF" },
        { label: "Last Updated", value: "Today", delta: "Live data", icon: <Clock size={18} />, color: "#B6852A", bgColor: "#FBF1DD" },
      ]}
      features={[
        { label: "Payslip Export", description: "Download employee payslips and payroll summaries.", icon: <FileText size={20} /> },
        { label: "Tax Breakup", description: "Review tax deductions and net salary calculations.", icon: <BarChart3 size={20} /> },
        { label: "Payroll History", description: "Access historic salary runs and payroll trends.", icon: <DollarSign size={20} /> },
      ]}
      quickLinks={[
        { label: "Download Payslips", href: "/finance/salary-reports/download", icon: <ArrowRight size={18} />, description: "Export payslips for the selected payroll period." },
        { label: "View Salary Trends", href: "/finance/salary-reports/trends", icon: <BarChart3 size={18} />, description: "Analyze salary distribution and cost patterns." },
      ]}
    />
  );
}
