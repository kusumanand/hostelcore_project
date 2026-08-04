"use client";

import { Camera, FilePlus, ImageIcon, ShieldCheck } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";
import { OPS_PHOTO_UPLOADS, OPS_TICKETS } from "@/lib/data/ops-complaint-data";

export default function PhotoUploadPage() {
  const uploadsCount = OPS_PHOTO_UPLOADS.length;
  const ticketsWithPhotos = OPS_TICKETS.filter((ticket) => ticket.photoCount > 0).length;
  const latestUpload = OPS_PHOTO_UPLOADS[OPS_PHOTO_UPLOADS.length - 1]?.uploadedOn ?? "N/A";

  return (
    <ModulePage
      title="Photo Upload"
      description="Track complaint photo attachments, monitor upload history, and ensure evidence is available for faster issue resolution."
      icon={<Camera size={22} />}
      stats={[
        { label: "Photo Uploads", value: String(uploadsCount), delta: "Evidence captured", icon: <ImageIcon size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
        { label: "Tickets with Photos", value: String(ticketsWithPhotos), delta: "Improved diagnostics", icon: <FilePlus size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
        { label: "Latest Upload", value: latestUpload, delta: "Most recent image", icon: <ShieldCheck size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
      ]}
      features={[
        { label: "Ticket-based Attachments", description: "Attach photos directly to complaint tickets for verification and audit trails.", icon: <Camera size={18} /> },
        { label: "Proof of Issue", description: "Use images to validate repair requests, mess complaints, and facility issues.", icon: <ImageIcon size={18} /> },
        { label: "Quick Evidence Review", description: "Review latest uploaded photos without opening every ticket.", icon: <ShieldCheck size={18} /> },
      ]}
      quickLinks={[
        { label: "Complaint Tickets", href: "/complaints", icon: <Camera size={18} />, description: "View all complaint tickets and attachments." },
        { label: "Voice Complaints", href: "/ops/voice-complaint", icon: <FilePlus size={18} />, description: "Manage complaint audio notes and recordings." },
        { label: "Service Requests", href: "/ops/service-requests", icon: <ShieldCheck size={18} />, description: "Track related service request workflows." },
      ]}
    />
  );
}
