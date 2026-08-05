"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function IntegrationsPage() {
  return (
    <ModulePage
      title="Integrations"
      description="Manage and track Integrations operations. This module provides tools for Integrations."
      icon={<Hammer size={22} />}
    />
  );
}
