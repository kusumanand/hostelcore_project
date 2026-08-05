"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function DietManagementPage() {
  return (
    <ModulePage
      title="Diet Management"
      description="Manage and track Diet Management operations. This module provides tools for Diet Management."
      icon={<Hammer size={22} />}
    />
  );
}
