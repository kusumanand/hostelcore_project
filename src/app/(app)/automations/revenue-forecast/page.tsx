"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function RevenueForecastPage() {
  return (
    <ModulePage
      title="Revenue Forecast"
      description="Manage and track Revenue Forecast operations. This module provides tools for Revenue Forecast."
      icon={<Hammer size={22} />}
    />
  );
}
