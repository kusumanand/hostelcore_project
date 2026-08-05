"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function WhiteLabelPage() {
  return (
    <ModulePage
      title="White Label"
      description="Manage and track White Label operations. This module provides tools for White Label."
      icon={<Hammer size={22} />}
    />
  );
}
