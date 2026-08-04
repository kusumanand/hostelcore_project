import { type CSSProperties, type ReactNode } from "react";

interface StatCardProps {
  icon: ReactNode;
  iconColor: string;
  iconBg: string;
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "up" | "down" | "neutral" | "warning";
  sub?: string;
}

export default function StatCard({
  icon,
  iconColor,
  iconBg,
  label,
  value,
  delta,
  deltaTone = "up",
  sub,
}: StatCardProps) {
  const toneClass =
    deltaTone === "up"
      ? "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300"
      : deltaTone === "down"
        ? "bg-rose-500/15 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300"
        : "bg-slate-500/10 text-slate-600 dark:bg-white/10 dark:text-slate-300";

  // Purple is not part of the HostelCore navy-and-gold visual language.
  const accentColor = iconColor === "#7C3AED" ? "#B6852A" : iconColor;
  const accentBg = iconColor === "#7C3AED" ? "#FBF1DD" : iconBg;

  const cardStyle = {
    "--kpi-accent": accentColor,
    "--kpi-surface": accentBg,
  } as CSSProperties;

  return (
    <div className="card kpi-card p-4 flex flex-col min-w-0" style={cardStyle}>
      <div className="flex items-center justify-between gap-3">
        <div
          className="kpi-card__icon w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
          style={{ backgroundColor: accentBg, color: accentColor }}
        >
          {icon}
        </div>
        {(delta || sub) && (
          <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap ${toneClass}`}>
            {delta ?? sub}
          </span>
        )}
      </div>
      <div className="mt-4">
        <p className="text-xl leading-none font-semibold tracking-tight text-slate-900 dark:text-white">
          {value}
        </p>
        <p className="mt-2 text-[12px] text-slate-600 dark:text-slate-300">{label}</p>
      </div>
    </div>
  );
}

