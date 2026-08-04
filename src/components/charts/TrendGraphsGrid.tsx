"use client";

import { AreaChart, Area, ResponsiveContainer, Tooltip } from "recharts";

interface TrendConfig {
  title: string;
  color: string;
  data: { x: string; y: number }[];
  suffix?: string;
}

const trends: TrendConfig[] = [
  {
    title: "Admission Trend",
    color: "#4338CA",
    data: [
      { x: "Feb", y: 18 },
      { x: "Mar", y: 22 },
      { x: "Apr", y: 19 },
      { x: "May", y: 27 },
      { x: "Jun", y: 31 },
      { x: "Jul", y: 24 },
    ],
  },
  {
    title: "Complaint Trend",
    color: "#E11D48",
    data: [
      { x: "Feb", y: 34 },
      { x: "Mar", y: 29 },
      { x: "Apr", y: 31 },
      { x: "May", y: 22 },
      { x: "Jun", y: 18 },
      { x: "Jul", y: 15 },
    ],
  },
  {
    title: "Visitor Trend",
    color: "#0369A1",
    data: [
      { x: "Feb", y: 210 },
      { x: "Mar", y: 240 },
      { x: "Apr", y: 225 },
      { x: "May", y: 260 },
      { x: "Jun", y: 280 },
      { x: "Jul", y: 265 },
    ],
  },
  {
    title: "Revenue Trend",
    color: "#059669",
    data: [
      { x: "Feb", y: 620 },
      { x: "Mar", y: 655 },
      { x: "Apr", y: 640 },
      { x: "May", y: 700 },
      { x: "Jun", y: 735 },
      { x: "Jul", y: 760 },
    ],
    suffix: "k",
  },
  {
    title: "Occupancy Trend",
    color: "#7C3AED",
    data: [
      { x: "Feb", y: 82 },
      { x: "Mar", y: 84 },
      { x: "Apr", y: 83 },
      { x: "May", y: 86 },
      { x: "Jun", y: 89 },
      { x: "Jul", y: 88 },
    ],
    suffix: "%",
  },
  {
    title: "Mess Trend",
    color: "#D6A53C",
    data: [
      { x: "Feb", y: 880 },
      { x: "Mar", y: 905 },
      { x: "Apr", y: 890 },
      { x: "May", y: 915 },
      { x: "Jun", y: 932 },
      { x: "Jul", y: 920 },
    ],
  },
];

export default function TrendGraphsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {trends.map((trend) => (
        <div key={trend.title} className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">
            {trend.title}
          </h3>
          <div style={{ height: 110 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trend.data} margin={{ top: 4, right: 4, left: 4, bottom: 0 }}>
                <defs>
                  <linearGradient id={`fill-${trend.title.replace(/\s+/g, "")}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={trend.color} stopOpacity={0.35} />
                    <stop offset="95%" stopColor={trend.color} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Tooltip
                  formatter={(value) => [`${value}${trend.suffix ?? ""}`, ""]}
                  contentStyle={{ fontSize: 11, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }}
                  labelStyle={{ fontSize: 11 }}
                />
                <Area
                  type="monotone"
                  dataKey="y"
                  stroke={trend.color}
                  strokeWidth={2}
                  fill={`url(#fill-${trend.title.replace(/\s+/g, "")})`}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      ))}
    </div>
  );
}
