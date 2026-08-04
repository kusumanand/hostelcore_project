"use client";

import { Video } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function CctvLogsPage() {
  return (
    <ModulePage
      title="CCTV Logs"
      description="Review camera footage and access logs."
      icon={<Video size={22} />}
    />
  );
}
