"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function ApiMarketplacePage() {
  return (
    <ModulePage
      title="Api Marketplace"
      description="Manage and track Api Marketplace operations. This module provides tools for Api Marketplace."
      icon={<Hammer size={22} />}
    />
  );
}
