"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function DepartmentsPage() {
  return (
    <ModulePage
      title="Departments"
      description="Manage and track Departments operations. This module provides tools for Departments."
      icon={<Hammer size={22} />}
    />
  );
}
