"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

type Item = {
  time: string;
  temperature: number;
};

type Props = {
  data: Item[];
};

export default function TempChart({
  data,
}: Props) {
  return (
    <div className="card min-h-[320px]">
      <div className="mb-4">
        <h3 className="section-title">
          Temperature Trend
        </h3>

        <p className="text-sm text-slate-400 mt-1">
          Live battery temperature history
        </p>
      </div>

      <ResponsiveContainer
        width="100%"
        height="85%"
      >
        <LineChart data={data}>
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

          <Line
            type="monotone"
            dataKey="temperature"
            stroke="#f97316"
            strokeWidth={3}
            dot={false}
            activeDot={{
              r: 5,
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}