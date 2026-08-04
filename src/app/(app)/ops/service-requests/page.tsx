"use client";

import { CircleHelp, ListChecks, Clock, Users, CheckCircle2, AlertCircle } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";
import { OPS_SERVICE_REQUESTS } from "@/lib/data/ops-complaint-data";

export default function ServiceRequestsPage() {
  const newCount = OPS_SERVICE_REQUESTS.filter((request) => request.status === "New").length;
  const assignedCount = OPS_SERVICE_REQUESTS.filter((request) => request.status === "Assigned").length;
  const inProgressCount = OPS_SERVICE_REQUESTS.filter((request) => request.status === "In Progress").length;
  const resolvedCount = OPS_SERVICE_REQUESTS.filter((request) => request.status === "Resolved").length;

  return (
    <ModulePage
      title="Service Requests"
      description="Manage service-level requests across maintenance, inventory, administration, and resident support operations."
      icon={<CircleHelp size={22} />}
      stats={[
        { label: "New Requests", value: String(newCount), delta: "Awaiting assignment", icon: <Users size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
        { label: "Assigned", value: String(assignedCount), delta: "Ready for work", icon: <ListChecks size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
        { label: "In Progress", value: String(inProgressCount), delta: "Being handled", icon: <Clock size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
        { label: "Resolved", value: String(resolvedCount), delta: "Completed", icon: <CheckCircle2 size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
      ]}
      features={[
        { label: "Unified request queue", description: "Collect all service requests in one operational dashboard.", icon: <CircleHelp size={18} /> },
        { label: "Status management", description: "Track requests from submission to resolution with clear stages.", icon: <ListChecks size={18} /> },
        { label: "Cross-team coordination", description: "Assign requests to the right team quickly to reduce handoffs.", icon: <Users size={18} /> },
      ]}
      quickLinks={[
        { label: "Complaint Tickets", href: "/complaints", icon: <CircleHelp size={18} />, description: "Link service requests to resident complaint tickets." },
        { label: "Ticket Priority", href: "/ops/ticket-priority", icon: <AlertCircle size={18} />, description: "Prioritize high-impact service requests." },
        { label: "SLA Monitoring", href: "/ops/sla-monitoring", icon: <Clock size={18} />, description: "Ensure service requests meet response targets." },
      ]}
    />
  );
}
