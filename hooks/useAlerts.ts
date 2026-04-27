"use client";

import { useMemo } from "react";

import {
  AlertItem,
  BatteryData,
} from "@/types/battery";

import {
  getBatteryAlerts,
} from "@/lib/alerts";

export const useAlerts = (
  data: BatteryData
) => {
  const alerts: AlertItem[] =
    useMemo(() => {
      return getBatteryAlerts(data);
    }, [data]);

  const hasAlerts =
    alerts.length > 0;

  const dangerCount = alerts.filter(
    (item) =>
      item.level === "danger"
  ).length;

  const warningCount = alerts.filter(
    (item) =>
      item.level === "warning"
  ).length;

  const infoCount = alerts.filter(
    (item) =>
      item.level === "info"
  ).length;

  const topAlert =
    alerts[0] ?? null;

  return {
    alerts,
    hasAlerts,
    topAlert,
    dangerCount,
    warningCount,
    infoCount,
    total: alerts.length,
  };
};