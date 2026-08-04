"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function DefaulterPredictionPage() {
  return (
    <ModulePage
      title="Defaulter Prediction"
      description="Manage and track Defaulter Prediction operations. This module provides tools for Defaulter Prediction."
      icon={<Hammer size={22} />}
    />
  );
}
