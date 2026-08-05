"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function AiOccupancyOptimizationPage() {
  return (
    <ModulePage
      title="Ai Occupancy Optimization"
      description="Manage and track Ai Occupancy Optimization operations. This module provides tools for Ai Occupancy Optimization."
      icon={<Hammer size={22} />}
    />
  );
}
