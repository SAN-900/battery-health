import { AlertItem, BatteryData } from "@/types/battery";

/* Thresholds */
export const LIMITS = {
  lowVoltage: 6.8,
  criticalVoltage: 6.4,

  highTemp: 45,
  criticalTemp: 55,

  highCurrent: 5.0,

  lowSoc: 20,
};

/* Generate Alerts */
export const getBatteryAlerts = (
  data: BatteryData
): AlertItem[] => {
  const alerts: AlertItem[] = [];

  const now = Date.now();

  /* Critical Voltage */
  if (data.voltage <= LIMITS.criticalVoltage) {
    alerts.push({
      id: "critical-voltage",
      title: "Critical Voltage",
      message:
        "Battery voltage is dangerously low. Load should be disconnected immediately.",
      level: "danger",
      active: true,
      createdAt: now,
    });
  }

  /* Low Voltage */
  else if (data.voltage <= LIMITS.lowVoltage) {
    alerts.push({
      id: "low-voltage",
      title: "Low Battery",
      message:
        "Battery voltage is low. Please charge soon.",
      level: "warning",
      active: true,
      createdAt: now,
    });
  }

  /* Critical Temp */
  if (data.temperature >= LIMITS.criticalTemp) {
    alerts.push({
      id: "critical-temp",
      title: "Critical Temperature",
      message:
        "Battery temperature is too high. System protection activated.",
      level: "danger",
      active: true,
      createdAt: now,
    });
  }

  /* High Temp */
  else if (data.temperature >= LIMITS.highTemp) {
    alerts.push({
      id: "high-temp",
      title: "High Temperature",
      message:
        "Battery temperature rising. Reduce load and cool battery.",
      level: "warning",
      active: true,
      createdAt: now,
    });
  }

  /* Over Current */
  if (data.current >= LIMITS.highCurrent) {
    alerts.push({
      id: "over-current",
      title: "Over Current",
      message:
        "Current draw is above safe threshold.",
      level: "danger",
      active: true,
      createdAt: now,
    });
  }

  /* Low SOC */
  if (data.soc <= LIMITS.lowSoc) {
    alerts.push({
      id: "low-soc",
      title: "Low Charge",
      message:
        "Battery charge is low. Recharge recommended.",
      level: "warning",
      active: true,
      createdAt: now,
    });
  }

  /* Countdown Warning */
  if (data.countdown > 0) {
    alerts.push({
      id: "countdown",
      title: "Protection Countdown",
      message: `Relay cutoff in ${data.countdown} sec if issue continues.`,
      level: "warning",
      active: true,
      createdAt: now,
    });
  }

  /* Fault State */
  if (data.status === "FAULT") {
    alerts.push({
      id: "fault",
      title: "System Fault",
      message:
        "Protection mode active. Load may be disconnected.",
      level: "danger",
      active: true,
      createdAt: now,
    });
  }

  return alerts;
};