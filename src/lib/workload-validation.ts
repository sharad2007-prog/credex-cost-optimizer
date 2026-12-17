export const TASK_TYPES = ["general", "chatbot", "classification", "extraction", "summarization", "coding", "rag", "agentic"] as const;
export const QUALITY_REQUIREMENTS = ["economy", "balanced", "high"] as const;

export type ParsedWorkloadLine = {
  name: string;
  useCase: string;
  monthlyRequests: number;
  avgInputTokens: number;
  avgOutputTokens: number;
  taskType: (typeof TASK_TYPES)[number];
  qualityRequirement: (typeof QUALITY_REQUIREMENTS)[number];
  modelHint: string;
  repeatedPrefixShare: number;
  batchEligibleShare: number;
  inferredFields: string[];
};

export type ParsedWorkloads = { workloads: ParsedWorkloadLine[] };

function isNonNegativeSafeInteger(value: unknown): value is number {
  return Number.isSafeInteger(value) && (value as number) >= 0;
}

export function validateParsedWorkload(value: unknown): value is ParsedWorkloads {
  if (typeof value !== "object" || value === null) return false;
  const workloads = (value as Record<string, unknown>).workloads;
  if (!Array.isArray(workloads) || workloads.length < 1 || workloads.length > 10) return false;

  return workloads.every((item) => {
    if (typeof item !== "object" || item === null) return false;
    const line = item as Record<string, unknown>;
    return (
      typeof line.name === "string" && line.name.trim().length > 0 && line.name.length <= 80 &&
      typeof line.useCase === "string" && line.useCase.trim().length > 0 && line.useCase.length <= 160 &&
      isNonNegativeSafeInteger(line.monthlyRequests) &&
      isNonNegativeSafeInteger(line.avgInputTokens) &&
      isNonNegativeSafeInteger(line.avgOutputTokens) &&
      typeof line.taskType === "string" && TASK_TYPES.includes(line.taskType as (typeof TASK_TYPES)[number]) &&
      typeof line.qualityRequirement === "string" && QUALITY_REQUIREMENTS.includes(line.qualityRequirement as (typeof QUALITY_REQUIREMENTS)[number]) &&
      typeof line.modelHint === "string" && line.modelHint.length <= 100 &&
      isNonNegativeSafeInteger(line.repeatedPrefixShare) && line.repeatedPrefixShare <= 100 &&
      isNonNegativeSafeInteger(line.batchEligibleShare) && line.batchEligibleShare <= 100 &&
      Array.isArray(line.inferredFields) && line.inferredFields.every((field) => typeof field === "string")
    );
  });
}
