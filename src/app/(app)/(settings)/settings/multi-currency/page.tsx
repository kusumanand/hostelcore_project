"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function MultiCurrencyPage() {
  return (
    <ModulePage
      title="Multi Currency"
      description="Manage and track Multi Currency operations. This module provides tools for Multi Currency."
      icon={<Hammer size={22} />}
    />
  );
}
