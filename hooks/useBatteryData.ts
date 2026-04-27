"use client";

import { useEffect, useState } from "react";
import { onValue, ref } from "firebase/database";

import { db } from "@/lib/firebase";
import {
  BatteryData,
  BatteryHistory,
} from "@/types/battery";

import {
  defaultBatteryData,
  formatTime,
} from "@/lib/helpers";

export const useBatteryData = () => {
  const [data, setData] =
    useState<BatteryData>(defaultBatteryData);

  const [history, setHistory] = useState<
    BatteryHistory[]
  >([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const batteryRef = ref(db, "battery");

    const unsubscribe = onValue(
      batteryRef,
      (snapshot) => {
        const value = snapshot.val();

        if (value) {
         const liveData: BatteryData = {
            voltage: Number(value.voltage ?? 0),
            current: Number(value.current ?? 0),
            power: Number(value.power ?? 0),
            soc: Number(value.soc ?? 0),
            temperature: Number(value.temperature ?? 0),

            status: value.status ?? "OFF",
            countdown: Number(value.countdown ?? 0),

            device: value.device ?? "OFF",
            relay: value.relay ?? "OFF",
            lastSeen: Number(value.lastSeen ?? 0),
          }; 

          setData(liveData);

          /* Save history (max 25 records) */
          setHistory((prev) => {
            const row: BatteryHistory = {
              id: Date.now().toString(),
              time: formatTime(),
              voltage: liveData.voltage,
              current: liveData.current,
              power: liveData.power,
              soc: liveData.soc,
              temperature:
                liveData.temperature,
              status: liveData.status,
            };

            const updated = [...prev, row];

            return updated.slice(-25);
          });
        }

        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  return {
    data,
    history,
    loading,
  };
};