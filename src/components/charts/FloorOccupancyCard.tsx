"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";

const data = [
  { floor: "Ground", occupancy: 95 },
  { floor: "1st", occupancy: 88 },
  { floor: "2nd", occupancy: 92 },
  { floor: "3rd", occupancy: 78 },
  { floor: "4th", occupancy: 65 },
];

function colorFor(v: number) {
  if (v >= 90) return "#059669";
  if (v >= 80) return "#0D9488";
  if (v >= 70) return "#F5B544";
  return "#E11D48";
}

export default function FloorOccupancyCard() {
  return (
    <div className="card p-4">
      <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">
        Floor-wise Occupancy
      </h3>
      <div style={{ height: 220 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
            <XAxis dataKey="floor" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fontSize: 11, fill: "#94A3B8" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v: number) => `${v}%`}
              domain={[0, 100]}
            />
            <Tooltip
              formatter={(value) => [`${value}%`, "Occupancy"]}
              contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }}
            />
            <Bar dataKey="occupancy" radius={[4, 4, 0, 0]}>
              {data.map((d) => (
                <Cell key={d.floor} fill={colorFor(d.occupancy)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
