"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function PermissionsPage() {
  return (
    <ModulePage
      title="Permissions"
      description="Manage and track Permissions operations. This module provides tools for Permissions."
      icon={<Hammer size={22} />}
    />
  );
}
