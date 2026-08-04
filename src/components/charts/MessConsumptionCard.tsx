"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { day: "Mon", breakfast: 270, lunch: 310, dinner: 295 },
  { day: "Tue", breakfast: 285, lunch: 320, dinner: 300 },
  { day: "Wed", breakfast: 265, lunch: 300, dinner: 288 },
  { day: "Thu", breakfast: 290, lunch: 330, dinner: 312 },
  { day: "Fri", breakfast: 300, lunch: 340, dinner: 320 },
  { day: "Sat", breakfast: 250, lunch: 280, dinner: 270 },
  { day: "Sun", breakfast: 240, lunch: 265, dinner: 255 },
];

export default function MessConsumptionCard() {
  return (
    <div className="card p-4">
      <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">
        Mess Consumption
      </h3>
      <div style={{ height: 220 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="breakfast" name="Breakfast" fill="#D6A53C" radius={[3, 3, 0, 0]} />
            <Bar dataKey="lunch" name="Lunch" fill="#4338CA" radius={[3, 3, 0, 0]} />
            <Bar dataKey="dinner" name="Dinner" fill="#0D9488" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
