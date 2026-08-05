"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function OccupancyPredictionPage() {
  return (
    <ModulePage
      title="Occupancy Prediction"
      description="Manage and track Occupancy Prediction operations. This module provides tools for Occupancy Prediction."
      icon={<Hammer size={22} />}
    />
  );
}
