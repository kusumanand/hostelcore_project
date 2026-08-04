"use client";

import { Truck, FileText, CheckCircle2, Building2, ClipboardList, Receipt, PlusCircle, Users } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function VendorAssignmentPage() {
  return (
    <ModulePage
      title="Vendor Assignment"
      description="Assign vendors, track work orders, and manage maintenance partners for hostel operations."
      icon={<Truck size={22} />}
      stats={[
        { label: "Active Vendors", value: "18", delta: "Updated today", icon: <Truck size={18} />, color: "#059669", bgColor: "#E6F7EF" },
        { label: "Pending Orders", value: "6", delta: "Needs follow-up", icon: <FileText size={18} />, color: "#B6852A", bgColor: "#FBF1DD" },
        { label: "Completed Tasks", value: "42", delta: "This week", icon: <CheckCircle2 size={18} />, color: "#4338CA", bgColor: "#EEF0FD" },
      ]}
      features={[
        { label: "Vendor Pool", description: "Centralize vendor contacts and service history.", icon: <Building2 size={20} /> },
        { label: "Work Order Tracking", description: "Track job status from request to completion.", icon: <ClipboardList size={20} /> },
        { label: "Contract Visibility", description: "View contract terms, renewal dates, and service levels.", icon: <Receipt size={20} /> },
      ]}
      quickLinks={[
        { label: "Create Vendor Request", href: "/hostel/vendor-assignment/create", icon: <PlusCircle size={18} />, description: "Open a new work order for hostel maintenance." },
        { label: "Vendor Directory", href: "/hostel/vendor-assignment/directory", icon: <Users size={18} />, description: "Browse and manage approved service providers." },
      ]}
    />
  );
}
