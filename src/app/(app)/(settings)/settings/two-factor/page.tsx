"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function TwoFactorPage() {
  return (
    <ModulePage
      title="Two Factor"
      description="Manage and track Two Factor operations. This module provides tools for Two Factor."
      icon={<Hammer size={22} />}
    />
  );
}
