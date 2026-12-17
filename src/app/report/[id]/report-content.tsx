
"use client";

import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";

type ReportData = {
  model: string;
  useCase: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  priority: string;
  baselineCost: number;
  totalSavings: number;
  optimizedCost: number;
  savingsPercent: number;
  cachingPercent: number;
  batchingPercent: number;
  routingPercent: number;
  committedDiscountPercent: number;
  generatedAt: string;
};

function isReportData(value: unknown): value is ReportData {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const data = value as Record<string, unknown>;

  const stringFields = [
    "model",
    "useCase",
    "priority",
    "generatedAt",
  ];

  const numberFields = [
    "requests",
    "inputTokens",
    "outputTokens",
    "baselineCost",
    "totalSavings",
    "optimizedCost",
    "savingsPercent",
    "cachingPercent",
    "batchingPercent",
    "routingPercent",
    "committedDiscountPercent",
  ];

  return (
    stringFields.every(
      (field) => typeof data[field] === "string"
    ) &&
    numberFields.every(
      (field) =>
        typeof data[field] === "number" &&
        Number.isFinite(data[field])
    )
  );
}

export default function ReportContent() {
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();

  const id = params.id;
  const rawData = searchParams.get("data");

  let report: ReportData | null = null;
  let error = "";

  if (!rawData) {
    error = "Report data was not found in this link.";
  } else {
    try {
      const parsed: unknown = JSON.parse(rawData);

      if (isReportData(parsed)) {
        report = parsed;
      } else {
        error = "This report contains invalid data.";
      }
    } catch {
      error = "Unable to read this report. The link may be invalid.";
    }
  }

  return (
    <main className="min-h-screen bg-[#080D12] px-6 py-12 text-white">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="text-xl font-bold text-emerald-400"
        >
          TokenWise
        </Link>

        <div className="mt-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            TOKENWISE REPORT
          </p>

          <h1 className="mt-3 text-4xl font-bold">
            AI Cost Optimization Report
          </h1>

          <p className="mt-3 text-gray-400">
            Shareable AI workload cost analysis
          </p>
        </div>

        {error ? (
          <div className="mt-10 rounded-xl border border-red-400/30 bg-[#101820] p-6">
            <p className="text-red-400">{error}</p>
          </div>
        ) : report ? (
          <div className="mt-10 space-y-6">
            <div className="rounded-xl border border-white/10 bg-[#101820] p-6">
              <p className="text-sm text-gray-400">Report ID</p>
              <p className="mt-1 font-semibold">{id}</p>

              <p className="mt-5 text-sm text-gray-400">
                Selected AI model
              </p>
              <p className="mt-1 text-xl font-semibold">
                {report.model}
              </p>

              <p className="mt-5 text-sm text-gray-400">
                Workload description
              </p>
              <p className="mt-1">
                {report.useCase || "Not provided"}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-[#101820] p-6">
                <p className="text-sm text-gray-400">
                  Baseline monthly cost
                </p>
                <p className="mt-2 text-3xl font-bold">
                  ${report.baselineCost.toFixed(2)}
                </p>
              </div>

              <div className="rounded-xl border border-emerald-400/30 bg-[#101820] p-6">
                <p className="text-sm text-gray-400">
                  Estimated monthly savings
                </p>
                <p className="mt-2 text-3xl font-bold text-emerald-400">
                  ${report.totalSavings.toFixed(2)}
                </p>
              </div>

              <div className="rounded-xl border border-emerald-400/30 bg-[#101820] p-6">
                <p className="text-sm text-gray-400">
                  Annualized savings estimate
                </p>
                <p className="mt-2 text-3xl font-bold text-emerald-400">
                  ${(report.totalSavings * 12).toFixed(2)}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Assumes the same monthly workload and savings for 12 months.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#101820] p-6">
                <p className="text-sm text-gray-400">
                  Optimized monthly cost
                </p>
                <p className="mt-2 text-3xl font-bold">
                  ${report.optimizedCost.toFixed(2)}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#101820] p-6">
                <p className="text-sm text-gray-400">
                  Estimated savings percentage
                </p>
                <p className="mt-2 text-3xl font-bold text-emerald-400">
                  {report.savingsPercent.toFixed(1)}%
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#101820] p-6">
              <h2 className="text-xl font-bold">
                Workload details
              </h2>

              <div className="mt-5 space-y-3 text-sm">
                <p>
                  Monthly requests: {report.requests.toLocaleString()}
                </p>
                <p>
                  Input tokens per request: {report.inputTokens.toLocaleString()}
                </p>
                <p>
                  Output tokens per request: {report.outputTokens.toLocaleString()}
                </p>
                <p>Priority: {report.priority}</p>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#101820] p-6">
              <h2 className="text-xl font-bold">
                Optimization assumptions
              </h2>

              <div className="mt-5 space-y-3 text-sm text-gray-300">
                <p>Caching: {report.cachingPercent}%</p>
                <p>Batching: {report.batchingPercent}%</p>
                <p>Model routing: {report.routingPercent}%</p>
                <p>
                  Committed capacity: {report.committedDiscountPercent}%
                </p>
              </div>
            </div>

            <p className="text-xs text-gray-500">
              These figures are estimates based on user-defined
              assumptions. They are not guaranteed savings.
            </p>

            <p className="text-xs text-gray-500">
              Generated: {new Date(report.generatedAt).toLocaleString()}
            </p>
          </div>
        ) : null}

        <p className="mt-10 text-sm text-gray-500">
          Generated with TokenWise
        </p>
      </div>
    </main>
  );
}
