"use client";

import { Sparkles } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function AiModulesPage() {
  return (
    <ModulePage
      title="AI Modules"
      description="AI-powered insights and automation."
      icon={<Sparkles size={22} />}
    />
  );
}
