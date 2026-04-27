"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

type Item = {
  time: string;
  power: number;
};

type Props = {
  data: Item[];
};

export default function PowerChart({
  data,
}: Props) {
  return (
    <div className="card min-h-[320px]">
      <div className="mb-4">
        <h3 className="section-title">
          Power Usage
        </h3>

        <p className="text-sm text-slate-400 mt-1">
          Live battery power consumption
        </p>
      </div>

      <ResponsiveContainer
        width="100%"
        height="85%"
      >
        <AreaChart data={data}>
          <CartesianGrid
            stroke="#334155"
            strokeDasharray="3 3"
          />

          <XAxis
            dataKey="time"
            tick={{
              fill: "#94a3b8",
              fontSize: 12,
            }}
          />

          <YAxis
            tick={{
              fill: "#94a3b8",
              fontSize: 12,
            }}
          />

          <Tooltip
            contentStyle={{
              background:
                "#0f172a",
              border:
                "1px solid #1e293b",
              borderRadius:
                "14px",
            }}
          />

          <Area
            type="monotone"
            dataKey="power"
            stroke="#a855f7"
            fill="#a855f7"
            fillOpacity={0.2}
            strokeWidth={3}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}