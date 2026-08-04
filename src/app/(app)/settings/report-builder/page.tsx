"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function ReportBuilderPage() {
  return (
    <ModulePage
      title="Report Builder"
      description="Manage and track Report Builder operations. This module provides tools for Report Builder."
      icon={<Hammer size={22} />}
    />
  );
}
