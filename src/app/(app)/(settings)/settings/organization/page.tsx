"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function OrganizationPage() {
  return (
    <ModulePage
      title="Organization"
      description="Manage and track Organization operations. This module provides tools for Organization."
      icon={<Hammer size={22} />}
    />
  );
}
