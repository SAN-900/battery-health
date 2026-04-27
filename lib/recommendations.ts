import { BatteryData, SuggestionItem } from "@/types/battery";

/* Generate Smart Suggestions */
export const getRecommendations = (
  data: BatteryData
): SuggestionItem[] => {
  const tips: SuggestionItem[] = [];

  /* Low Voltage */
  if (data.voltage <= 6.8) {
    tips.push({
      id: "charge-now",
      title: "Charge Battery",
      message:
        "Battery voltage is low. Connect charger soon to avoid deep discharge.",
      priority: "high",
    });
  }

  /* Critical Voltage */
  if (data.voltage <= 6.4) {
    tips.push({
      id: "critical-charge",
      title: "Immediate Charging Required",
      message:
        "Battery is critically low. Disconnect load and charge immediately.",
      priority: "high",
    });
  }

  /* High Temperature */
  if (data.temperature >= 45) {
    tips.push({
      id: "cool-battery",
      title: "Reduce Temperature",
      message:
        "Battery temperature is high. Reduce load and allow cooling.",
      priority: "high",
    });
  }

  /* Critical Temperature */
  if (data.temperature >= 55) {
    tips.push({
      id: "stop-system",
      title: "Stop Usage",
      message:
        "Critical temperature detected. Stop operation immediately.",
      priority: "high",
    });
  }

  /* High Current */
  if (data.current >= 5) {
    tips.push({
      id: "reduce-load",
      title: "Reduce Load",
      message:
        "Current consumption is high. Disconnect extra devices.",
      priority: "medium",
    });
  }

  /* Low SOC */
  if (data.soc <= 20) {
    tips.push({
      id: "low-charge",
      title: "Low Battery Reserve",
      message:
        "Battery percentage is low. Plan charging soon.",
      priority: "medium",
    });
  }

  /* Countdown */
  if (data.countdown > 0) {
    tips.push({
      id: "warning-countdown",
      title: "Protection Countdown Running",
      message: `Issue must be resolved within ${data.countdown} sec.`,
      priority: "high",
    });
  }

  /* Fault */
  if (data.status === "FAULT") {
    tips.push({
      id: "fault-active",
      title: "Inspect System",
      message:
        "Fault mode active. Check battery, load, and sensor conditions.",
      priority: "high",
    });
  }

  /* Healthy State */
  if (
    tips.length === 0 &&
    data.status === "OK"
  ) {
    tips.push({
      id: "healthy",
      title: "Battery Healthy",
      message:
        "All battery parameters are within safe range.",
      priority: "low",
    });
  }

  return tips;
};