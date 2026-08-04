"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function IpTrackingPage() {
  return (
    <ModulePage
      title="Ip Tracking"
      description="Manage and track Ip Tracking operations. This module provides tools for Ip Tracking."
      icon={<Hammer size={22} />}
    />
  );
}
