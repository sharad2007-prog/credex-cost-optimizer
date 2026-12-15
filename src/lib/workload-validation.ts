
export type ParsedWorkload = {
  useCase: string;
  monthlyRequests: number;
  avgInputTokens: number;
  avgOutputTokens: number;
};

export function validateParsedWorkload(
  value: unknown
): value is ParsedWorkload {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const data = value as Record<string, unknown>;

  return (
    typeof data.useCase === "string" &&
    data.useCase.trim().length > 0 &&
    Number.isSafeInteger(data.monthlyRequests) &&
    Number.isSafeInteger(data.avgInputTokens) &&
    Number.isSafeInteger(data.avgOutputTokens) &&
    (data.monthlyRequests as number) >= 0 &&
    (data.avgInputTokens as number) >= 0 &&
    (data.avgOutputTokens as number) >= 0
  );
}
