"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function NutritionReportPage() {
  return (
    <ModulePage
      title="Nutrition Report"
      description="Manage and track Nutrition Report operations. This module provides tools for Nutrition Report."
      icon={<Hammer size={22} />}
    />
  );
}
