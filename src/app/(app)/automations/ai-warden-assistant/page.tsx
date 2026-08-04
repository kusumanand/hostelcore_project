"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function AiWardenAssistantPage() {
  return (
    <ModulePage
      title="Ai Warden Assistant"
      description="Manage and track Ai Warden Assistant operations. This module provides tools for Ai Warden Assistant."
      icon={<Hammer size={22} />}
    />
  );
}
