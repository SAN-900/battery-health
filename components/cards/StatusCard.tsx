"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  PlugZap,
  WifiOff,
} from "lucide-react";

type Props = {
  status: string;
  countdown?: number;
};

export default function StatusCard({
  status,
  countdown = 0,
}: Props) {
  const map = {
    OK: {
      title: "System Healthy",
      text: "All battery parameters are within safe limits.",
      color: "text-green-400",
      bg: "bg-green-500/10",
      border: "border-green-500/20",
      icon: <CheckCircle2 size={22} />,
    },

    WARNING: {
      title: "Warning Active",
      text:
        countdown > 0
          ? `Protection may activate in ${countdown}s if issue continues.`
          : "Battery warning detected. Please inspect system.",
      color: "text-yellow-400",
      bg: "bg-yellow-500/10",
      border: "border-yellow-500/20",
      icon: <AlertTriangle size={22} />,
    },

    FAULT: {
      title: "Fault Protection",
      text: "Unsafe condition detected. Load may be disconnected.",
      color: "text-red-400",
      bg: "bg-red-500/10",
      border: "border-red-500/20",
      icon: <ShieldAlert size={22} />,
    },

    CHARGING: {
      title: "Charging Mode",
      text: "Battery charging is in progress.",
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
      icon: <PlugZap size={22} />,
    },

    DISCONNECTED: {
      title: "No Connection",
      text: "Waiting for ESP32 live battery data.",
      color: "text-slate-400",
      bg: "bg-slate-500/10",
      border: "border-slate-500/20",
      icon: <WifiOff size={22} />,
    },
  } as const;

  const item =
    map[status as keyof typeof map] ??
    map.DISCONNECTED;

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 12,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.35,
      }}
      className={`rounded-3xl border p-5 ${item.bg} ${item.border}`}
    >
      <div className="flex gap-4">
        <div className={item.color}>
          {item.icon}
        </div>

        <div className="flex-1">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-semibold">
              {item.title}
            </h3>

            <span
              className={`text-xs font-medium px-3 py-1 rounded-full ${item.bg} ${item.color}`}
            >
              {status}
            </span>
          </div>

          <p className="text-sm text-slate-300 mt-2 leading-relaxed">
            {item.text}
          </p>

          {status === "WARNING" &&
            countdown > 0 && (
              <div className="mt-4">
                <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                  <motion.div
                    initial={{
                      width: "100%",
                    }}
                    animate={{
                      width: `${(countdown / 30) * 100}%`,
                    }}
                    className="h-full bg-yellow-400"
                  />
                </div>

                <p className="text-xs text-slate-400 mt-2">
                  Countdown protection timer
                </p>
              </div>
            )}
        </div>
      </div>
    </motion.div>
  );
}