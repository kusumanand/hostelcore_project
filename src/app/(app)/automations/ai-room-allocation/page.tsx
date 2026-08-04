"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function AiRoomAllocationPage() {
  return (
    <ModulePage
      title="Ai Room Allocation"
      description="Manage and track Ai Room Allocation operations. This module provides tools for Ai Room Allocation."
      icon={<Hammer size={22} />}
    />
  );
}
