"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function FranchisePage() {
  return (
    <ModulePage
      title="Franchise"
      description="Manage and track Franchise operations. This module provides tools for Franchise."
      icon={<Hammer size={22} />}
    />
  );
}
