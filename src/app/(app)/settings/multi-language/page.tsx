"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function MultiLanguagePage() {
  return (
    <ModulePage
      title="Multi Language"
      description="Manage and track Multi Language operations. This module provides tools for Multi Language."
      icon={<Hammer size={22} />}
    />
  );
}
