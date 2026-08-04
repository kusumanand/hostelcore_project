"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const legend = [
  { name: "Room Rent", value: 118000, color: "#E11D48" },
  { name: "Mess Dues", value: 52000, color: "#F5B544" },
  { name: "Security Deposit", value: 28000, color: "#4338CA" },
  { name: "Other Charges", value: 12000, color: "#94A3B8" },
];

export default function PendingFeeDistributionCard() {
  return (
    <div className="card p-4 flex flex-col">
      <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">
        Pending Fee Distribution
      </h3>
      <div style={{ height: 160 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={legend}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={42}
              outerRadius={64}
              paddingAngle={2}
              strokeWidth={0}
            >
              {legend.map((d) => (
                <Cell key={d.name} fill={d.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => `₹${Number(value).toLocaleString("en-IN")}`}
              contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="space-y-1.5 mt-2">
        {legend.map((d) => (
          <div key={d.name} className="flex items-center justify-between text-[12px]">
            <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: d.color }} />
              {d.name}
            </span>
            <span className="text-slate-600 dark:text-slate-300 font-medium">
              ₹{d.value.toLocaleString("en-IN")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
