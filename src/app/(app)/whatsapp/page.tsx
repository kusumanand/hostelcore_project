"use client";

import { MessageCircle } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function WhatsappPage() {
  return (
    <ModulePage
      title="WhatsApp"
      description="Automated WhatsApp notifications and alerts."
      icon={<MessageCircle size={22} />}
    />
  );
}
