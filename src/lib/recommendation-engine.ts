

export type Priority = "cost" | "balanced" | "quality" | "speed";

export type Recommendation = {
  recommendedModel: string | null;
  reason: string;
  priority: Priority;
};

type ModelCost = {
  name: string;
  totalCost: number;
};

export function getRecommendation(
  priority: Priority,
  results: ModelCost[]
): Recommendation {
  if (results.length === 0) {
    return {
      recommendedModel: null,
      reason: "No model results are available.",
      priority,
    };
  }

  const cheapestModel = [...results].sort(
    (a, b) => a.totalCost - b.totalCost
  )[0];

  if (priority === "cost") {
    return {
      recommendedModel: cheapestModel.name,
      reason: "This model has the lowest estimated monthly cost.",
      priority,
    };
  }

  if (priority === "balanced") {
    return {
      recommendedModel: cheapestModel.name,
      reason:
        "This is the lowest-cost option in the catalogue. Validate its response quality against your workload before switching.",
      priority,
    };
  }

  if (priority === "quality") {
    return {
      recommendedModel: null,
      reason:
        "Quality cannot be ranked reliably without benchmark results for your specific workload.",
      priority,
    };
  }

  return {
    recommendedModel: null,
    reason:
      "Latency data is not available. Run response-time benchmarks before choosing a model for speed.",
    priority,
  };
}
