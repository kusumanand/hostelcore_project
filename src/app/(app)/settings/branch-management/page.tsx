"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function BranchManagementPage() {
  return (
    <ModulePage
      title="Branch Management"
      description="Manage and track Branch Management operations. This module provides tools for Branch Management."
      icon={<Hammer size={22} />}
    />
  );
}
