"use client";

import { motion } from "framer-motion";
import {
  AlertTriangle,
  ShieldAlert,
  Info,
} from "lucide-react";

type Props = {
  title: string;
  message: string;
  level: "info" | "warning" | "danger";
};

export default function AlertCard({
  title,
  message,
  level,
}: Props) {
  const styles = {
    info: {
      border:
        "border-blue-500/30",
      bg: "bg-blue-500/10",
      text: "text-blue-400",
      icon: <Info size={18} />,
    },
    warning: {
      border:
        "border-yellow-500/30",
      bg: "bg-yellow-500/10",
      text: "text-yellow-400",
      icon: (
        <AlertTriangle
          size={18}
        />
      ),
    },
    danger: {
      border:
        "border-red-500/30",
      bg: "bg-red-500/10",
      text: "text-red-400",
      icon: (
        <ShieldAlert
          size={18}
        />
      ),
    },
  }[level];

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.3,
      }}
      className={`rounded-2xl border p-4 ${styles.border} ${styles.bg}`}
    >
      <div className="flex gap-3">
        <div className={styles.text}>
          {styles.icon}
        </div>

        <div className="flex-1">
          <h4 className="font-semibold">
            {title}
          </h4>

          <p className="text-sm text-slate-300 mt-1 leading-relaxed">
            {message}
          </p>
        </div>
      </div>
    </motion.div>
  );
}