"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function NutritionAnalysisPage() {
  return (
    <ModulePage
      title="Nutrition Analysis"
      description="Manage and track Nutrition Analysis operations. This module provides tools for Nutrition Analysis."
      icon={<Hammer size={22} />}
    />
  );
}
