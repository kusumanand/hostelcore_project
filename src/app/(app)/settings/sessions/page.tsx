"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function SessionsPage() {
  return (
    <ModulePage
      title="Sessions"
      description="Manage and track Sessions operations. This module provides tools for Sessions."
      icon={<Hammer size={22} />}
    />
  );
}
