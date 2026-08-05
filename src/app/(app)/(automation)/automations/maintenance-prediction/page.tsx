"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function MaintenancePredictionPage() {
  return (
    <ModulePage
      title="Maintenance Prediction"
      description="Manage and track Maintenance Prediction operations. This module provides tools for Maintenance Prediction."
      icon={<Hammer size={22} />}
    />
  );
}
