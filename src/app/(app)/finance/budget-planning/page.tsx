"use client";

import { PieChart, FileText, ArrowRight, BarChart3, Briefcase } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function BudgetPlanningPage() {
  return (
    <ModulePage
      title="Budget Planning"
      description="Plan and monitor your annual and monthly finance budgets for hostel operations."
      icon={<PieChart size={22} />}
      stats={[
        { label: "Annual Budget", value: "₹3.2 Cr", delta: "Planned", icon: <BarChart3 size={18} />, color: "#4338CA", bgColor: "#EEF0FD" },
        { label: "Spent YTD", value: "₹1.1 Cr", delta: "34% used", icon: <Briefcase size={18} />, color: "#059669", bgColor: "#E6F7EF" },
        { label: "Remaining", value: "₹2.1 Cr", delta: "66% available", icon: <FileText size={18} />, color: "#B6852A", bgColor: "#FBF1DD" },
      ]}
      features={[
        { label: "Budget Forecasting", description: "Project expenses and allocate resources by category.", icon: <BarChart3 size={20} /> },
        { label: "Approval Workflow", description: "Route budget proposals for review and authorization.", icon: <ArrowRight size={20} /> },
        { label: "Expense Allocation", description: "Track budget usage for departments and programs.", icon: <Briefcase size={20} /> },
      ]}
      quickLinks={[
        { label: "Create Budget Plan", href: "/finance/budget-planning/create", icon: <FileText size={18} />, description: "Set up a new monthly or annual budget plan." },
        { label: "Review Budgets", href: "/finance/budget-planning/reports", icon: <ArrowRight size={18} />, description: "View current budget approvals and spending summaries." },
      ]}
    />
  );
}
