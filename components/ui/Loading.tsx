"use client";

import { motion } from "framer-motion";
import { Loader2, BatteryCharging } from "lucide-react";

type Props = {
  text?: string;
  fullScreen?: boolean;
};

export default function Loading({
  text = "Loading dashboard...",
  fullScreen = false,
}: Props) {
  const Wrapper = fullScreen ? "min-h-screen" : "h-64";

  return (
    <div
      className={`${Wrapper} w-full flex items-center justify-center`}
    >
      <div className="card w-full max-w-md text-center">
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            repeat: Infinity,
            duration: 1.2,
            ease: "linear",
          }}
          className="mx-auto w-fit"
        >
          <Loader2
            size={34}
            className="text-emerald-400"
          />
        </motion.div>

        <motion.div
          initial={{
            scale: 0.9,
            opacity: 0,
          }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          transition={{
            duration: 0.4,
          }}
          className="mt-5 flex items-center justify-center gap-2"
        >
          <BatteryCharging
            size={18}
            className="text-green-400"
          />

          <span className="font-medium">
            {text}
          </span>
        </motion.div>

        <p className="text-sm text-slate-400 mt-2">
          Syncing live battery data...
        </p>

        <div className="mt-5 h-2 w-full rounded-full bg-slate-800 overflow-hidden">
          <motion.div
            animate={{
              x: ["-100%", "120%"],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.4,
              ease: "easeInOut",
            }}
            className="h-full w-1/3 bg-emerald-500 rounded-full"
          />
        </div>
      </div>
    </div>
  );
}