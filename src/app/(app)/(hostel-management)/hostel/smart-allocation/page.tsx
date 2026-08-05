"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function SmartAllocationPage() {
  return (
    <ModulePage
      title="Smart Allocation"
      description="Manage and track Smart Allocation operations. This module provides tools for Smart Allocation."
      icon={<Hammer size={22} />}
    />
  );
}
