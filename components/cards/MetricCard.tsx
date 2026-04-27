"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type Props = {
  title: string;
  value: number | string;
  unit?: string;
  icon?: ReactNode;
  color?: string;
};

export default function MetricCard({
  title,
  value,
  unit = "",
  icon,
  color = "text-emerald-400",
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -4 }}
      className="card"
    >
      <div className="flex items-center justify-between">
        <p className="metric-label">
          {title}
        </p>

        <div className={color}>
          {icon}
        </div>
      </div>

      <div className="mt-4 flex items-end gap-1">
        <h3 className="metric-value">
          {value}
        </h3>

        {unit && (
          <span className="text-sm text-slate-400 pb-1">
            {unit}
          </span>
        )}
      </div>
    </motion.div>
  );
}