"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function EmailSmsPage() {
  return (
    <ModulePage
      title="Email Sms"
      description="Manage and track Email Sms operations. This module provides tools for Email Sms."
      icon={<Hammer size={22} />}
    />
  );
}
