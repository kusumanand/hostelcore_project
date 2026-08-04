"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function DeviceHistoryPage() {
  return (
    <ModulePage
      title="Device History"
      description="Manage and track Device History operations. This module provides tools for Device History."
      icon={<Hammer size={22} />}
    />
  );
}
