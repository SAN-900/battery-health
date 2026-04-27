export type BatteryStatus =
  | "OK"
  | "WARNING"
  | "FAULT"
  | "CHARGING"
  | "DISCONNECTED";

export interface BatteryData {
  voltage: number;
  current: number;
  power: number;
  soc: number;
  temperature: number;

  status: string;
  countdown: number;

  device: string;
  relay: string;
  lastSeen: number;
}

export interface BatteryHistory {
  id: string;
  time: string;
  voltage: number;
  current: number;
  power: number;
  soc: number;
  temperature: number;
  status: string;
}

export interface AlertItem {
  id: string;
  title: string;
  message: string;
  level: "info" | "warning" | "danger";
  active: boolean;
  createdAt: number;
}

export interface SuggestionItem {
  id: string;
  title: string;
  message: string;
  priority: "low" | "medium" | "high";
}

export interface DashboardStats {
  avgVoltage: number;
  avgCurrent: number;
  avgPower: number;
  maxTemp: number;
  minVoltage: number;
}