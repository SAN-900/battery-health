"use client";

import { useMemo } from "react";

import {
  BatteryData,
  SuggestionItem,
} from "@/types/battery";

import {
  getRecommendations,
} from "@/lib/recommendations";

export const useSuggestions = (
  data: BatteryData
) => {
  const suggestions: SuggestionItem[] =
    useMemo(() => {
      return getRecommendations(data);
    }, [data]);

  const highPriority =
    suggestions.filter(
      (item) =>
        item.priority === "high"
    );

  const mediumPriority =
    suggestions.filter(
      (item) =>
        item.priority === "medium"
    );

  const lowPriority =
    suggestions.filter(
      (item) =>
        item.priority === "low"
    );

  const topSuggestion =
    suggestions[0] ?? null;

  return {
    suggestions,
    topSuggestion,
    total: suggestions.length,
    highPriority,
    mediumPriority,
    lowPriority,
  };
};