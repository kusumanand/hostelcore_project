"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function AiVoiceAssistantPage() {
  return (
    <ModulePage
      title="Ai Voice Assistant"
      description="Manage and track Ai Voice Assistant operations. This module provides tools for Ai Voice Assistant."
      icon={<Hammer size={22} />}
    />
  );
}
