"use client";

import { motion } from "framer-motion";
import { BatteryCharging } from "lucide-react";

type Props = {
  value: number;
};

export default function BatteryBar({
  value,
}: Props) {
  const safeValue = Math.max(
    0,
    Math.min(100, value)
  );

  const color =
    safeValue > 60
      ? "bg-green-500"
      : safeValue > 30
      ? "bg-yellow-500"
      : "bg-red-500";

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <BatteryCharging
            size={18}
            className="text-emerald-400"
          />

          <h3 className="section-title">
            Battery Charge
          </h3>
        </div>

        <span className="text-sm text-slate-300 font-medium">
          {safeValue}%
        </span>
      </div>

      <div className="w-full h-5 rounded-full bg-slate-800 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{
            width: `${safeValue}%`,
          }}
          transition={{
            duration: 0.6,
          }}
          className={`h-full ${color}`}
        />
      </div>

      <div className="mt-3 flex justify-between text-xs text-slate-500">
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
    </div>
  );
}