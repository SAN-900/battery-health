"use client";

import { motion } from "framer-motion";
import {
  Lightbulb,
  CircleAlert,
  CheckCircle2,
} from "lucide-react";

type Item = {
  id: string;
  title: string;
  message: string;
  priority: "low" | "medium" | "high";
};

type Props = {
  items: Item[];
};

export default function SuggestionBox({
  items,
}: Props) {
  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb
          size={18}
          className="text-yellow-400"
        />

        <h3 className="section-title">
          Smart Suggestions
        </h3>
      </div>

      <div className="space-y-3">
        {items.length === 0 && (
          <div className="rounded-2xl bg-slate-800 p-4 text-sm text-slate-400">
            No suggestions available.
          </div>
        )}

        {items.map((item, index) => {
          const style =
            item.priority === "high"
              ? {
                  bg: "bg-red-500/10",
                  border:
                    "border-red-500/20",
                  icon: (
                    <CircleAlert
                      size={18}
                      className="text-red-400"
                    />
                  ),
                }
              : item.priority ===
                "medium"
              ? {
                  bg: "bg-yellow-500/10",
                  border:
                    "border-yellow-500/20",
                  icon: (
                    <Lightbulb
                      size={18}
                      className="text-yellow-400"
                    />
                  ),
                }
              : {
                  bg: "bg-green-500/10",
                  border:
                    "border-green-500/20",
                  icon: (
                    <CheckCircle2
                      size={18}
                      className="text-green-400"
                    />
                  ),
                };

          return (
            <motion.div
              key={item.id}
              initial={{
                opacity: 0,
                y: 8,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay:
                  index * 0.05,
              }}
              className={`rounded-2xl border p-4 ${style.bg} ${style.border}`}
            >
              <div className="flex gap-3">
                {style.icon}

                <div>
                  <h4 className="font-medium">
                    {item.title}
                  </h4>

                  <p className="text-sm text-slate-300 mt-1">
                    {item.message}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}