"use client";

import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface StatsCardProps {
  label: string;
  value: string;
  subtitle?: string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  icon?: React.ReactNode;
  color?: string;
  bgColor?: string;
}

export default function StatsCard({
  label,
  value,
  subtitle,
  trend,
  trendValue,
  icon,
  color = "#4338CA",
  bgColor = "#EEF0FD",
}: StatsCardProps) {
  const TrendIcon =
    trend === "up"
      ? TrendingUp
      : trend === "down"
        ? TrendingDown
        : Minus;

  const trendColor =
    trend === "up"
      ? "text-emerald-600"
      : trend === "down"
        ? "text-rose-600"
        : "text-slate-400";

  return (
    <div className="card p-4 flex items-start gap-3">
      {icon && (
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
          style={{ backgroundColor: bgColor, color }}
        >
          {icon}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          {label}
        </p>
        <p className="text-lg font-bold text-slate-800 dark:text-slate-100 mt-0.5">
          {value}
        </p>
        {(subtitle || trendValue) && (
          <div className="flex items-center gap-1.5 mt-0.5">
            {trend && (
              <TrendIcon size={12} className={trendColor} />
            )}
            {trendValue && (
              <span className={`text-[11px] font-medium ${trendColor}`}>
                {trendValue}
              </span>
            )}
            {subtitle && (
              <span className="text-[11px] text-slate-400 dark:text-slate-500">
                {subtitle}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}