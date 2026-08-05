"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function MultiHostelPage() {
  return (
    <ModulePage
      title="Multi Hostel"
      description="Manage and track Multi Hostel operations. This module provides tools for Multi Hostel."
      icon={<Hammer size={22} />}
    />
  );
}
