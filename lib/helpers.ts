import { BatteryData } from "@/types/battery";

/* Format Numbers */
export const formatNumber = (
  value: number,
  digits: number = 2
): string => {
  if (isNaN(value)) return "0";
  return value.toFixed(digits);
};

/* Status Color */
export const getStatusColor = (status: string): string => {
  switch (status) {
    case "OK":
      return "text-green-400";
    case "WARNING":
      return "text-yellow-400";
    case "FAULT":
      return "text-red-400";
    case "CHARGING":
      return "text-blue-400";
    default:
      return "text-slate-400";
  }
};

/* Badge Background */
export const getStatusBadge = (status: string): string => {
  switch (status) {
    case "OK":
      return "bg-green-500";
    case "WARNING":
      return "bg-yellow-500";
    case "FAULT":
      return "bg-red-500";
    case "CHARGING":
      return "bg-blue-500";
    default:
      return "bg-slate-500";
  }
};

/* Battery Level Color */
export const getBatteryColor = (soc: number): string => {
  if (soc > 60) return "bg-green-500";
  if (soc > 30) return "bg-yellow-500";
  return "bg-red-500";
};

/* Time Format */
export const formatTime = (
  timestamp: number = Date.now()
): string => {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
};

/* Relay Derived Logic */
export const isRelayOn = (data: BatteryData): boolean => {
  return data.status === "OK" && data.countdown === 0;
};

/* Safe Defaults */
export const defaultBatteryData = {
  voltage: 0,
  current: 0,
  power: 0,
  soc: 0,
  temperature: 0,
  status: "OFF",
  countdown: 0,
  device: "OFF",
  relay: "OFF",
  lastSeen: 0,
};