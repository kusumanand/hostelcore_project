"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function DisasterRecoveryPage() {
  return (
    <ModulePage
      title="Disaster Recovery"
      description="Manage and track Disaster Recovery operations. This module provides tools for Disaster Recovery."
      icon={<Hammer size={22} />}
    />
  );
}
