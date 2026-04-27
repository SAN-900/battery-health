"use client";

import {
  Battery,
  Zap,
  Activity,
  Thermometer,
} from "lucide-react";

import MetricCard from "@/components/cards/MetricCard";
import StatusCard from "@/components/cards/StatusCard";
import AlertCard from "@/components/cards/AlertCard";

import BatteryBar from "@/components/ui/BatteryBar";
import SuggestionBox from "@/components/ui/SuggestionBox";
import SectionCard from "@/components/ui/SectionCard";
import Loading from "@/components/ui/Loading";

import VoltageChart from "@/components/charts/VoltageChart";
import CurrentChart from "@/components/charts/CurrentChart";
import PowerChart from "@/components/charts/PowerChart";
import TempChart from "@/components/charts/TempChart";

import { useBatteryData } from "@/hooks/useBatteryData";
import { useAlerts } from "@/hooks/useAlerts";
import { useSuggestions } from "@/hooks/useSuggestions";

import { formatNumber } from "@/lib/helpers";

export default function DashboardClient() {
  const { data, history, loading } =
    useBatteryData();

  const { alerts, total } =
    useAlerts(data);

  const { suggestions } =
    useSuggestions(data);

  if (loading) {
    return <Loading fullScreen />;
  }

  // =========================
  // DEVICE LIVE CHECK
  // =========================
  const now = Math.floor(
    Date.now() / 1000
  );

  const deviceOn =
  data.device === "ON";

  const systemRunning =
    data.current > 0.1 &&
    data.power > 0.5;

  return (
    <main className="min-h-screen bg-slate-950 text-white p-4 md:p-6 space-y-6">

      {/* HEADER */}
      <section className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl md:text-4xl font-bold">
            Smart EV Battery Dashboard
          </h1>

          <p className="text-slate-400 mt-2">
            Live monitoring and protection system
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm">

          <span
            className={
              deviceOn
                ? "badge-ok"
                : "badge-danger"
            }
          >
            📶 Device:{" "}
            {deviceOn
              ? "ON"
              : "OFF"}
          </span>

          <span className="badge-warning">
            ⚙ System:{" "}
            {systemRunning
              ? "Running"
              : "Idle"}
          </span>

          <span
            className={
              data.relay ===
              "ON"
                ? "badge-ok"
                : "badge-danger"
            }
          >
            🔌 Relay:{" "}
            {data.relay}
          </span>

          <span className="badge-ok">
            🔋 Status:{" "}
            {data.status}
          </span>

        </div>
      </section>

      {/* METRIC CARDS */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Voltage"
          value={formatNumber(
            data.voltage
          )}
          unit="V"
          icon={
            <Battery size={20} />
          }
          color="text-green-400"
        />

        <MetricCard
          title="Current"
          value={formatNumber(
            data.current
          )}
          unit="A"
          icon={<Zap size={20} />}
          color="text-blue-400"
        />

        <MetricCard
          title="Power"
          value={formatNumber(
            data.power
          )}
          unit="W"
          icon={
            <Activity size={20} />
          }
          color="text-purple-400"
        />

        <MetricCard
          title="Temp"
          value={formatNumber(
            data.temperature
          )}
          unit="°C"
          icon={
            <Thermometer size={20} />
          }
          color="text-orange-400"
        />
      </section>

      {/* STATUS + BATTERY */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <StatusCard
          status={
            deviceOn
              ? data.status
              : "OFF"
          }
          countdown={
            data.countdown
          }
        />

        <BatteryBar
          value={data.soc}
        />
      </section>

      {/* CHARTS */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <VoltageChart
          data={history}
        />

        <CurrentChart
          data={history}
        />

        <PowerChart
          data={history}
        />

        <TempChart
          data={history}
        />
      </section>

      {/* ALERTS */}
      <SectionCard
        title="System Alerts"
        subtitle="Live safety warnings and faults"
        rightContent={
          <span className="badge-warning">
            {total} Active
          </span>
        }
      >
        <div className="space-y-3">
          {!deviceOn ? (
            <AlertCard
              title="Device Offline"
              message="ESP32 is not sending recent data."
              level="danger"
            />
          ) : alerts.length === 0 ? (
            <AlertCard
              title="Healthy"
              message="No active alerts. Battery operating normally."
              level="info"
            />
          ) : (
            alerts.map(
              (item) => (
                <AlertCard
                  key={
                    item.id
                  }
                  title={
                    item.title
                  }
                  message={
                    item.message
                  }
                  level={
                    item.level
                  }
                />
              )
            )
          )}
        </div>
      </SectionCard>

      {/* SUGGESTIONS */}
      <SectionCard
        title="Smart Suggestions"
        subtitle="Battery recommendations"
      >
        <SuggestionBox
          items={
            suggestions
          }
        />
      </SectionCard>

      {/* HISTORY */}
      <SectionCard
        title="Recent History"
        subtitle="Latest battery values"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="text-left py-3">
                  Time
                </th>
                <th className="text-left py-3">
                  Voltage
                </th>
                <th className="text-left py-3">
                  Current
                </th>
                <th className="text-left py-3">
                  Power
                </th>
                <th className="text-left py-3">
                  Temp
                </th>
                <th className="text-left py-3">
                  SOC
                </th>
                <th className="text-left py-3">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {history
                .slice(-10)
                .reverse()
                .map(
                  (
                    item
                  ) => (
                    <tr
                      key={
                        item.id
                      }
                      className="border-b border-slate-900"
                    >
                      <td className="py-3">
                        {
                          item.time
                        }
                      </td>

                      <td>
                        {
                          item.voltage
                        }{" "}
                        V
                      </td>

                      <td>
                        {
                          item.current
                        }{" "}
                        A
                      </td>

                      <td>
                        {
                          item.power
                        }{" "}
                        W
                      </td>

                      <td>
                        {
                          item.temperature
                        }
                        °C
                      </td>

                      <td>
                        {
                          item.soc
                        }
                        %
                      </td>

                      <td>
                        {
                          item.status
                        }
                      </td>
                    </tr>
                  )
                )}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </main>
  );
}