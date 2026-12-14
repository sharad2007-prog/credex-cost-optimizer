
export type OptimizationInput = {
  baselineMonthlyCost: number;
  cachingPercent: number;
  batchingPercent: number;
  routingPercent: number;
  committedDiscountPercent: number;
};

export type OptimizationResult = {
  baselineCost: number;
  cachingSavings: number;
  batchingSavings: number;
  routingSavings: number;
  committedCapacitySavings: number;
  totalSavings: number;
  optimizedCost: number;
  savingsPercent: number;
};

function isValidPercentage(value: number): boolean {
  return Number.isFinite(value) && value >= 0 && value <= 100;
}

export function calculateOptimization(
  input: OptimizationInput
): OptimizationResult {
  const {
    baselineMonthlyCost,
    cachingPercent,
    batchingPercent,
    routingPercent,
    committedDiscountPercent,
  } = input;

  if (
    !Number.isFinite(baselineMonthlyCost) ||
    baselineMonthlyCost < 0
  ) {
    throw new Error("Baseline cost must be a valid non-negative number.");
  }

  const percentages = [
    cachingPercent,
    batchingPercent,
    routingPercent,
    committedDiscountPercent,
  ];

  if (!percentages.every(isValidPercentage)) {
    throw new Error("Optimization percentages must be between 0 and 100.");
  }

  let remainingCost = baselineMonthlyCost;

  const cachingSavings = remainingCost * (cachingPercent / 100);
  remainingCost -= cachingSavings;

  const batchingSavings = remainingCost * (batchingPercent / 100);
  remainingCost -= batchingSavings;

  const routingSavings = remainingCost * (routingPercent / 100);
  remainingCost -= routingSavings;

  const committedCapacitySavings =
    remainingCost * (committedDiscountPercent / 100);
  remainingCost -= committedCapacitySavings;

  const totalSavings =
    cachingSavings +
    batchingSavings +
    routingSavings +
    committedCapacitySavings;

  return {
    baselineCost: baselineMonthlyCost,
    cachingSavings,
    batchingSavings,
    routingSavings,
    committedCapacitySavings,
    totalSavings,
    optimizedCost: remainingCost,
    savingsPercent:
      baselineMonthlyCost === 0
        ? 0
        : (totalSavings / baselineMonthlyCost) * 100,
  };
}
