import { CheckCircle2, AlertTriangle, Info } from "lucide-react";

type BannerTone = "success" | "error" | "info";

const TONE_STYLES: Record<BannerTone, { bg: string; text: string; icon: React.ReactNode }> = {
  success: {
    bg: "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20",
    text: "text-emerald-700 dark:text-emerald-300",
    icon: <CheckCircle2 size={16} />,
  },
  error: {
    bg: "bg-rose-50 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/20",
    text: "text-rose-700 dark:text-rose-300",
    icon: <AlertTriangle size={16} />,
  },
  info: {
    bg: "bg-sky-50 dark:bg-sky-500/10 border-sky-200 dark:border-sky-500/20",
    text: "text-sky-700 dark:text-sky-300",
    icon: <Info size={16} />,
  },
};

export default function InlineBanner({ tone, message }: { tone: BannerTone; message: string }) {
  const s = TONE_STYLES[tone];
  return (
    <div className={`flex items-center gap-2 px-3.5 py-2.5 rounded-lg border text-[12px] font-medium ${s.bg} ${s.text}`}>
      {s.icon}
      {message}
    </div>
  );
}
