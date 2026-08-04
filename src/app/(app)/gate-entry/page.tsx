"use client";

import { LogIn } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function GateEntryPage() {
  return (
    <ModulePage
      title="Gate Entry"
      description="Track entries and exits at the main gate."
      icon={<LogIn size={22} />}
    />
  );
}
