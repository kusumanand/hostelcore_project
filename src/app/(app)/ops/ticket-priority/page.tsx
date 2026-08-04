"use client";

import { AlertTriangle, Layers, CircleDot, Zap } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";
import { OPS_TICKETS } from "@/lib/data/ops-complaint-data";

export default function TicketPriorityPage() {
  const criticalCount = OPS_TICKETS.filter((ticket) => ticket.priority === "Critical").length;
  const highCount = OPS_TICKETS.filter((ticket) => ticket.priority === "High").length;
  const mediumCount = OPS_TICKETS.filter((ticket) => ticket.priority === "Medium").length;
  const lowCount = OPS_TICKETS.filter((ticket) => ticket.priority === "Low").length;

  return (
    <ModulePage
      title="Ticket Priority"
      description="Set priority levels and focus on high-impact complaint tickets to maintain service efficiency and SLA compliance."
      icon={<AlertTriangle size={22} />}
      stats={[
        { label: "Critical", value: String(criticalCount), delta: "Highest impact", icon: <Zap size={18} />, color: "text-red-800", bgColor: "bg-red-100" },
        { label: "High", value: String(highCount), delta: "Urgent issues", icon: <Layers size={18} />, color: "text-orange-800", bgColor: "bg-orange-100" },
        { label: "Medium", value: String(mediumCount), delta: "Action required", icon: <CircleDot size={18} />, color: "text-blue-800", bgColor: "bg-blue-100" },
        { label: "Low", value: String(lowCount), delta: "Maintenance", icon: <CircleDot size={18} />, color: "text-slate-800", bgColor: "bg-slate-100" },
      ]}
      features={[
        { label: "Priority mapping", description: "Classify tickets by impact, urgency, and service area.", icon: <Layers size={18} /> },
        { label: "Escalation triggers", description: "Automatically elevate overdue high-priority issues.", icon: <Zap size={18} /> },
        { label: "Focus dashboard", description: "Review the most critical tickets first for fast remediation.", icon: <AlertTriangle size={18} /> },
      ]}
      quickLinks={[
        { label: "Escalation", href: "/ops/escalation", icon: <Zap size={18} />, description: "Manage escalated tickets and thresholds." },
        { label: "SLA Monitoring", href: "/ops/sla-monitoring", icon: <Layers size={18} />, description: "Track priority outcomes against SLA." },
        { label: "Resolution Tracking", href: "/ops/resolution-tracking", icon: <CircleDot size={18} />, description: "View resolved and pending tickets." },
      ]}
    />
  );
}
