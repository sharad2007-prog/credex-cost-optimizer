
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { leadStatusMessage } from "@/lib/confirmation-email";
import {
  selectableModelPricing,
  calculateMonthlyCost,
  calculateProviderAwareSavings,
} from "@/lib/cost-engine";
import { getRecommendation } from "@/lib/recommendation-engine";
import { calculateOptimization } from "@/lib/optimization-engine";

type Priority = "cost" | "balanced" | "quality" | "speed";

type CostResult = {
  name: string;
  totalCost: number;
  inputCost: number;
  outputCost: number;
};

type ParsedWorkload = {
  name: string;
  useCase: string;
  monthlyRequests: number;
  avgInputTokens: number;
  avgOutputTokens: number;
  taskType: string;
  qualityRequirement: string;
  modelHint: string;
  repeatedPrefixShare: number;
  batchEligibleShare: number;
  inferredFields: string[];
};

type ParsedWorkloads = { workloads: ParsedWorkload[] };

type WorkloadLine = {
  id: string;
  name: string;
  modelId: string;
  requests: string;
  inputTokens: string;
  outputTokens: string;
  taskType: string;
  qualityRequirement: string;
  repeatedPrefixShare: string;
  batchEligibleShare: string;
};

type ModelAlternative = { name: string; provider: string; tier: string; totalCost: number; reason: string };
type MultiLineResult = {
  currentTotal: number;
  comparison: { name: string; totalCost: number }[];
  lineCosts: { id: string; name: string; modelName: string; totalCost: number; cachingSavings: number; batchingSavings: number; optimizedCost: number; cachingSupported: boolean; batchingSupported: boolean; alternatives: ModelAlternative[]; taskType: string; qualityRequirement: string }[];
};


export default function AnalyzerPage() {
  const [useCase, setUseCase] = useState("");
  const [requests, setRequests] = useState("100000");
  const [inputTokens, setInputTokens] = useState("1000");
  const [outputTokens, setOutputTokens] = useState("500");
  const [currentModel, setCurrentModel] = useState("gpt-6-2-sol");
  const [priority, setPriority] = useState<Priority>("balanced");

  // Gemini AI workload intake
  const [workloadDescription, setWorkloadDescription] = useState("");
  const [isParsing, setIsParsing] = useState(false);
  const [parseError, setParseError] = useState("");
  const [parseMessage, setParseMessage] = useState("");

  const [cachingPercent, setCachingPercent] = useState(10);
  const [batchingPercent, setBatchingPercent] = useState(5);
  const [routingPercent, setRoutingPercent] = useState(20);
  // Assignment assumption: committed-capacity discount is fixed at 20%.
  const committedDiscountPercent = 20;

  const [results, setResults] = useState<CostResult[] | null>(null);

  const [recommendation, setRecommendation] = useState<{
    recommendedModel: string | null;
    reason: string;
    priority: Priority;
  } | null>(null);

  const [shareUrl, setShareUrl] = useState("");

  const [leadEmail, setLeadEmail] = useState("");
  const [leadCompany, setLeadCompany] = useState("");
  const [leadRole, setLeadRole] = useState("");
  const [leadSpendBand, setLeadSpendBand] = useState("100-1000");
  const [leadConsent, setLeadConsent] = useState(false);
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);
  const [leadStatus, setLeadStatus] = useState("");
  const [leadError, setLeadError] = useState("");


  const [workloadLines, setWorkloadLines] = useState<WorkloadLine[]>([]);
  const [multiLineResult, setMultiLineResult] = useState<MultiLineResult | null>(null);

  function addWorkloadLine() {
    setWorkloadLines((lines) => [...lines, {
      id: crypto.randomUUID(),
      name: `Workload ${lines.length + 2}`,
      modelId: "gpt-6-2-sol",
      requests: "10000",
      inputTokens: "1000",
      outputTokens: "500",
      taskType: "general",
      qualityRequirement: "balanced",
      repeatedPrefixShare: "0",
      batchEligibleShare: "0",
    }]);
    setMultiLineResult(null);
  }

  function updateWorkloadLine(id: string, field: keyof Omit<WorkloadLine, "id">, value: string) {
    setWorkloadLines((lines) => lines.map((line) => line.id === id ? { ...line, [field]: value } : line));
    setMultiLineResult(null);
  }

  function removeWorkloadLine(id: string) {
    setWorkloadLines((lines) => lines.filter((line) => line.id !== id));
    setMultiLineResult(null);
  }

  function calculateMultiLineCosts() {
    const allLines = [
      { id: "primary", name: useCase.trim() || "Primary workload", modelId: currentModel, requests, inputTokens, outputTokens },
      ...workloadLines,
    ];
    for (const line of allLines) {
      const values = [line.requests, line.inputTokens, line.outputTokens].map(Number);
      if (line.modelId === "other" || values.some((value) => !Number.isSafeInteger(value) || value <= 0)) {
        alert("Choose a catalogued model and enter positive whole numbers for every workload line.");
        return;
      }
    }
    const lineCosts = allLines.map((line) => {
      const model = selectableModelPricing.find((item) => item.id === line.modelId)!;
      const quality = "qualityRequirement" in line ? line.qualityRequirement : "balanced";
      const task = "taskType" in line ? line.taskType : "general";
      const alternatives = selectableModelPricing
        .filter((candidate) => quality !== "high" || candidate.tier !== "smallest")
        .map((candidate) => ({ name: candidate.name, provider: candidate.provider, tier: candidate.tier,
          totalCost: calculateMonthlyCost(Number(line.requests), Number(line.inputTokens), Number(line.outputTokens), candidate).totalCost,
          reason: candidate.id === model.id ? "Current model baseline" : candidate.tier + " candidate for " + task.replaceAll("-", " ") + "; validate quality on representative examples" }))
        .sort((a, b) => a.totalCost - b.totalCost)
        .slice(0, 3);
      const cost = calculateMonthlyCost(Number(line.requests), Number(line.inputTokens), Number(line.outputTokens), model);
      const providerSavings = calculateProviderAwareSavings({
        requests: Number(line.requests),
        inputTokens: Number(line.inputTokens),
        outputTokens: Number(line.outputTokens),
        repeatedPrefixShare: "repeatedPrefixShare" in line ? Number(line.repeatedPrefixShare) : 0,
        batchEligibleShare: "batchEligibleShare" in line ? Number(line.batchEligibleShare) : 0,
        pricing: model,
      });
      return {
        id: line.id, name: line.name, modelName: model.name,
        totalCost: cost.totalCost,
        cachingSavings: providerSavings.cachingSavings,
        batchingSavings: providerSavings.batchingSavings,
        optimizedCost: providerSavings.estimatedCostAfterProviderDiscounts,
        cachingSupported: providerSavings.cachingSupported,
        batchingSupported: providerSavings.batchingSupported,
        alternatives,
        taskType: task,
        qualityRequirement: quality,
      };
    });
    const comparison = selectableModelPricing.map((model) => ({
      name: model.name,
      totalCost: allLines.reduce((sum, line) => sum + calculateMonthlyCost(Number(line.requests), Number(line.inputTokens), Number(line.outputTokens), model).totalCost, 0),
    })).sort((a, b) => a.totalCost - b.totalCost);
    setMultiLineResult({
      currentTotal: lineCosts.reduce((sum, line) => sum + line.totalCost, 0),
      comparison,
      lineCosts,
    });
  }

  // Restore local draft asynchronously after mount to avoid hydration mismatch.
  const [draftRestored, setDraftRestored] = useState(false);

  useEffect(() => {
    const restoreDraft = () => {
      try {
        const rawDraft = window.localStorage.getItem("tokenwise-analyzer-draft-v1");
        if (rawDraft) {
          const draft: Record<string, unknown> = JSON.parse(rawDraft);
          if (typeof draft.useCase === "string") setUseCase(draft.useCase);
          if (typeof draft.requests === "string") setRequests(draft.requests);
          if (typeof draft.inputTokens === "string") setInputTokens(draft.inputTokens);
          if (typeof draft.outputTokens === "string") setOutputTokens(draft.outputTokens);
          if (typeof draft.currentModel === "string" && selectableModelPricing.some((model) => model.id === draft.currentModel)) setCurrentModel(draft.currentModel);
          if (typeof draft.priority === "string" && ["cost", "balanced", "quality", "speed"].includes(draft.priority)) {
            setPriority(draft.priority as Priority);
          }
          if (typeof draft.workloadDescription === "string") setWorkloadDescription(draft.workloadDescription);
          if (Array.isArray(draft.workloadLines)) setWorkloadLines(draft.workloadLines.filter((line): line is WorkloadLine => !!line && typeof line === "object" && typeof line.id === "string" && typeof line.name === "string" && typeof line.modelId === "string" && typeof line.requests === "string" && typeof line.inputTokens === "string" && typeof line.outputTokens === "string" && typeof line.taskType === "string" && typeof line.qualityRequirement === "string" && typeof line.repeatedPrefixShare === "string" && typeof line.batchEligibleShare === "string"));
          if (typeof draft.cachingPercent === "number") setCachingPercent(draft.cachingPercent);
          if (typeof draft.batchingPercent === "number") setBatchingPercent(draft.batchingPercent);
          if (typeof draft.routingPercent === "number") setRoutingPercent(draft.routingPercent);
        }
      } catch {
        window.localStorage.removeItem("tokenwise-analyzer-draft-v1");
      } finally {
        setDraftRestored(true);
      }
    };

    window.setTimeout(restoreDraft, 0);
  }, []);

  useEffect(() => {
    if (!draftRestored) return;
    try {
      window.localStorage.setItem(
        "tokenwise-analyzer-draft-v1",
        JSON.stringify({
          useCase,
          requests,
          inputTokens,
          outputTokens,
          currentModel,
          priority,
          workloadDescription,
          workloadLines,
          cachingPercent,
          batchingPercent,
          routingPercent,
        })
      );
    } catch {
      // Private browsing or storage limits may disable persistence; manual entry still works.
    }
  }, [
    draftRestored,
    useCase,
    requests,
    inputTokens,
    outputTokens,
    currentModel,
    priority,
    workloadDescription,
    workloadLines,
    cachingPercent,
    batchingPercent,
    routingPercent,
  ]);

  async function handleParseWorkload() {
    setParseError("");
    setParseMessage("");

    if (workloadDescription.trim().length < 10) {
      setParseError("Please describe your workload using at least 10 characters.");
      return;
    }

    setIsParsing(true);

    try {
      const response = await fetch("/api/parse-workload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          description: workloadDescription.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Unable to extract workload details."
        );
      }

      const data = result.data as ParsedWorkloads;
      const [primary, ...additional] = data.workloads;

      // Populate the primary manual form and add remaining extracted lines
      // to the existing editable multi-workload editor.
      setUseCase(primary.useCase);
      setRequests(primary.monthlyRequests > 0 ? String(primary.monthlyRequests) : "");
      setInputTokens(primary.avgInputTokens > 0 ? String(primary.avgInputTokens) : "");
      setOutputTokens(primary.avgOutputTokens > 0 ? String(primary.avgOutputTokens) : "");
      setWorkloadLines(additional.map((line, index) => ({
        id: crypto.randomUUID(),
        name: line.name || line.useCase || `Workload ${index + 2}`,
        modelId: selectableModelPricing.some((model) => model.name.toLowerCase() === line.modelHint.toLowerCase())
          ? selectableModelPricing.find((model) => model.name.toLowerCase() === line.modelHint.toLowerCase())!.id
          : "gpt-6-2-sol",
        requests: line.monthlyRequests > 0 ? String(line.monthlyRequests) : "",
        inputTokens: line.avgInputTokens > 0 ? String(line.avgInputTokens) : "",
        outputTokens: line.avgOutputTokens > 0 ? String(line.avgOutputTokens) : "",
        taskType: line.taskType,
        qualityRequirement: line.qualityRequirement,
        repeatedPrefixShare: String(line.repeatedPrefixShare),
        batchEligibleShare: String(line.batchEligibleShare),
      })));

      setResults(null);
      setRecommendation(null);
      setMultiLineResult(null);
      setShareUrl("");

      const inferred = [...new Set(data.workloads.flatMap((line) => line.inferredFields))];
      const modelHints = data.workloads.filter((line) => line.modelHint).map((line) => line.modelHint);
      const fallbackNote = inferred.length
        ? ` Missing or defaulted fields to verify: ${inferred.join(", ")}.`
        : "";
      const modelNote = modelHints.length ? ` Model hints found: ${modelHints.join(", ")}.` : " No model was assumed where none was named.";
      setParseMessage(
        `Extracted ${data.workloads.length} workload(s). Review and edit every populated value before calculating.${fallbackNote}${modelNote} The primary workload uses the main form; additional workloads are editable below.`
      );
    } catch (error) {
      setParseError(
        error instanceof Error
          ? error.message
          : "Unable to parse workload. Please enter details manually."
      );
    } finally {
      setIsParsing(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const monthlyRequests = Number(requests);
    const avgInput = Number(inputTokens);
    const avgOutput = Number(outputTokens);

    if (
      !Number.isSafeInteger(monthlyRequests) ||
      !Number.isSafeInteger(avgInput) ||
      !Number.isSafeInteger(avgOutput) ||
      monthlyRequests <= 0 ||
      avgInput <= 0 ||
      avgOutput <= 0
    ) {
      alert("Please enter valid positive whole numbers.");
      return;
    }

    if (!useCase.trim()) {
      alert("Please describe what you are building.");
      return;
    }

    const calculatedResults = selectableModelPricing.map((model) => {
      const cost = calculateMonthlyCost(
        monthlyRequests,
        avgInput,
        avgOutput,
        model
      );

      return {
        name: model.name,
        totalCost: cost.totalCost,
        inputCost: cost.inputCost,
        outputCost: cost.outputCost,
      };
    });

    setResults(calculatedResults);
    setRecommendation(getRecommendation(priority, calculatedResults));
    setShareUrl("");
  }

  const currentResult = results?.find(
    (result) =>
      selectableModelPricing.find((model) => model.name === result.name)?.id ===
      currentModel
  );

  const cheapestResult = results
    ? [...results].sort((a, b) => a.totalCost - b.totalCost)[0]
    : null;

  const savings =
    currentResult && cheapestResult
      ? currentResult.totalCost - cheapestResult.totalCost
      : 0;

  const baselineCost =
    currentResult?.totalCost ?? cheapestResult?.totalCost ?? 0;

  const optimization = results
    ? calculateOptimization({
        baselineMonthlyCost: baselineCost,
        cachingPercent,
        batchingPercent,
        routingPercent,
        committedDiscountPercent,
      })
    : null;

  async function handleLeadSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLeadError("");
    setLeadStatus("");
    setIsSubmittingLead(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: leadEmail,
          company: leadCompany,
          role: leadRole,
          spendBand: leadSpendBand,
          consent: leadConsent,
          reportUrl: shareUrl,
          website: String(new FormData(e.currentTarget).get("website") ?? ""),
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Unable to save your details. Please try again.");
      }
      setLeadStatus(leadStatusMessage(result));
      setLeadEmail("");
      setLeadCompany("");
      setLeadRole("");
      setLeadConsent(false);
    } catch (error) {
      setLeadError(error instanceof Error ? error.message : "Unable to save your details.");
    } finally {
      setIsSubmittingLead(false);
    }
  }

  function handleGenerateReport() {
    if (!optimization || !results) return;

    const reportData = {
      model: currentResult?.name ?? cheapestResult?.name ?? "Not specified",
      useCase,
      requests: Number(requests),
      inputTokens: Number(inputTokens),
      outputTokens: Number(outputTokens),
      priority,
      baselineCost: optimization.baselineCost,
      totalSavings: optimization.totalSavings,
      optimizedCost: optimization.optimizedCost,
      savingsPercent: optimization.savingsPercent,
      cachingPercent,
      batchingPercent,
      routingPercent,
      committedDiscountPercent,
      generatedAt: new Date().toISOString(),
    };

    const reportId = crypto.randomUUID().slice(0, 8);

    const params = new URLSearchParams({
      data: JSON.stringify(reportData),
    });

    const url = `${window.location.origin}/report/${reportId}?${params.toString()}`;

    setShareUrl(url);
  }

  async function handleCopyReport() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      alert("Report link copied!");
    } catch {
      alert("Unable to copy automatically. Please copy the link manually.");
    }
  }

  return (
    <main className="min-h-screen bg-[#080D12] px-6 py-12 text-white">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-xl font-bold text-emerald-400">
          TokenWise
        </Link>

        <div className="mt-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Workload analysis
          </p>

          <h1 className="mt-3 text-4xl font-bold">
            Tell us about your AI workload.
          </h1>

          <p className="mt-4 text-gray-400">
            Calculate your estimated monthly AI API costs and compare models.
          </p>
        </div>

        {/* AI workload intake */}
        <section className="mt-10 space-y-4 rounded-2xl border border-emerald-400/30 bg-[#101820] p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
              AI-powered workload intake
            </p>

            <h2 className="mt-2 text-xl font-bold">
              Describe your workload in plain English
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Gemini AI will extract your use case, monthly requests,
              input tokens and output tokens.
            </p>
          </div>

          <textarea
            value={workloadDescription}
            onChange={(e) => {
              setWorkloadDescription(e.target.value);
              setParseError("");
              setParseMessage("");
            }}
            maxLength={2000}
            rows={4}
            placeholder="Example: I handle 50,000 API requests monthly, with 1,000 input tokens and 500 output tokens per request for a customer support chatbot."
            className="w-full rounded-lg border border-white/10 bg-[#080D12] p-4 outline-none focus:border-emerald-400"
          />

          <div className="flex justify-between text-xs text-gray-500">
            <span>Maximum 2,000 characters</span>
            <span>{workloadDescription.length}/2000</span>
          </div>

          <button
            type="button"
            onClick={handleParseWorkload}
            disabled={isParsing}
            className="w-full rounded-lg bg-emerald-400 py-3 font-bold text-[#080D12] transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isParsing ? "Extracting workload..." : "Extract with AI →"}
          </button>

          {parseError && (
            <p role="alert" className="text-sm text-red-400">
              {parseError}
            </p>
          )}

          {parseMessage && (
            <p role="status" className="text-sm text-emerald-400">
              {parseMessage}
            </p>
          )}
        </section>

        {/* Additional workloads: additive calculator, independent of the original single-workload flow */}
        <section className="mt-8 space-y-5 rounded-2xl border border-white/10 bg-[#101820] p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">Multi-workload analysis</p>
            <h2 className="mt-2 text-xl font-bold">Add workloads using different models</h2>
            <p className="mt-2 text-sm text-gray-400">The main workload above is included automatically. Add more workloads to calculate a combined monthly total. Each line keeps its own model and token volume.</p>
          </div>
          {workloadLines.map((line, index) => (
            <div key={line.id} className="space-y-4 rounded-xl border border-white/10 p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{line.name || `Workload ${index + 2}`}</h3>
                <button type="button" onClick={() => removeWorkloadLine(line.id)} className="text-sm text-red-300 hover:text-red-200">Remove</button>
              </div>
              <label className="block text-sm text-gray-300">Workload name
                <input value={line.name} onChange={(e) => updateWorkloadLine(line.id, "name", e.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-[#080D12] p-3" />
              </label>
              <label className="block text-sm text-gray-300">Current model
                <select value={line.modelId} onChange={(e) => updateWorkloadLine(line.id, "modelId", e.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-[#080D12] p-3">
                  {selectableModelPricing.map((model) => <option key={model.id} value={model.id}>{model.provider} — {model.name} ({model.tier})</option>)}
                </select>
              </label>
              <div className="grid gap-4 sm:grid-cols-3">
                <label className="text-sm text-gray-300">Monthly requests
                  <input type="number" min="1" step="1" value={line.requests} onChange={(e) => updateWorkloadLine(line.id, "requests", e.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-[#080D12] p-3" />
                </label>
                <label className="text-sm text-gray-300">Input tokens/request
                  <input type="number" min="1" step="1" value={line.inputTokens} onChange={(e) => updateWorkloadLine(line.id, "inputTokens", e.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-[#080D12] p-3" />
                </label>
                <label className="text-sm text-gray-300">Output tokens/request
                  <input type="number" min="1" step="1" value={line.outputTokens} onChange={(e) => updateWorkloadLine(line.id, "outputTokens", e.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-[#080D12] p-3" />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm text-gray-300">Task type
                  <select value={line.taskType} onChange={(e) => updateWorkloadLine(line.id, "taskType", e.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-[#080D12] p-3">
                    <option value="general">General</option><option value="chatbot">Chatbot</option><option value="coding">Coding</option><option value="classification">Classification</option><option value="summarization">Summarization</option><option value="extraction">Data extraction</option>
                  </select>
                </label>
                <label className="text-sm text-gray-300">Quality requirement
                  <select value={line.qualityRequirement} onChange={(e) => updateWorkloadLine(line.id, "qualityRequirement", e.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-[#080D12] p-3">
                    <option value="economy">Economy</option><option value="balanced">Balanced</option><option value="high">High</option>
                  </select>
                </label>
                <label className="text-sm text-gray-300">Repeated-prefix share (%)
                  <input type="number" min="0" max="100" value={line.repeatedPrefixShare} onChange={(e) => updateWorkloadLine(line.id, "repeatedPrefixShare", e.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-[#080D12] p-3" />
                </label>
                <label className="text-sm text-gray-300">Batch-eligible traffic (%)
                  <input type="number" min="0" max="100" value={line.batchEligibleShare} onChange={(e) => updateWorkloadLine(line.id, "batchEligibleShare", e.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-[#080D12] p-3" />
                </label>
              </div>
            </div>
          ))}
          <button type="button" onClick={addWorkloadLine} className="w-full rounded-lg border border-emerald-400/50 py-3 font-semibold text-emerald-300 hover:bg-emerald-400/10">+ Add another workload</button>
          <button type="button" onClick={calculateMultiLineCosts} className="w-full rounded-lg bg-emerald-400 py-3 font-bold text-[#080D12] hover:bg-emerald-300">Calculate combined workload cost</button>
          {multiLineResult && (
            <div className="space-y-4 rounded-xl border border-emerald-400/30 p-5">
              <div><p className="text-sm text-gray-400">Combined current monthly cost</p><p className="mt-1 text-3xl font-bold text-emerald-400">${multiLineResult.currentTotal.toFixed(2)}</p></div>
              <div><h3 className="font-semibold">Per-workload cost breakdown</h3>
                {multiLineResult.lineCosts.map((line) => <div key={line.id} className="border-b border-white/10 py-4 text-sm">
                  <div className="flex justify-between gap-3"><span>{line.name} · {line.modelName}</span><strong>${line.totalCost.toFixed(2)}</strong></div>
                  <p className="mt-1 text-xs text-gray-500">Provider-aware estimate after cache/batch: ${line.optimizedCost.toFixed(2)} · Cache savings: ${line.cachingSavings.toFixed(2)} · Batch savings: ${line.batchingSavings.toFixed(2)}{!line.cachingSupported && !line.batchingSupported ? " · Provider rates not configured" : ""}</p>
                  <p className="mt-3 font-semibold">Top model options · {line.qualityRequirement} quality preference</p>
                  {line.alternatives.map((option, index) => <div key={option.name} className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white/5 p-3">
                    <span>{index + 1}. {option.provider} · {option.name} <span className="text-xs text-gray-400">({option.tier})</span></span>
                    <strong>${option.totalCost.toFixed(2)}/mo</strong>
                    <span className="w-full text-xs text-gray-500">{option.reason}</span>
                  </div>)}
                  <p className="mt-2 text-xs text-amber-300">Tier labels are price-positioning guidance, not verified quality benchmarks. Test task accuracy and latency before routing.</p>
                </div>)}
              </div>
              <div><h3 className="font-semibold">If all workloads used one model</h3>
                {multiLineResult.comparison.slice(0, 5).map((model) => <div key={model.name} className="flex justify-between gap-3 border-b border-white/10 py-3 text-sm"><span>{model.name}</span><strong>${model.totalCost.toFixed(2)}</strong></div>)}
              </div>
              <p className="text-xs text-gray-500">Comparison assumes every workload could use the same model. Validate task quality, latency, caching and batch eligibility before switching. Cache and batch estimates use provider-specific rates only where configured. Cache is applied to repeated-prefix traffic outside the batch-eligible share, so the same traffic is not discounted twice. Unsupported provider rates produce zero estimated savings.</p>
            </div>
          )}
        </section>

        {/* Manual form and cost analysis */}
        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-7 rounded-2xl border border-white/10 bg-[#101820] p-8"
        >
          <div>
            <h2 className="mb-5 text-xl font-bold">
              Review your workload details
            </h2>

            <label className="mb-2 block text-sm text-gray-300">
              What are you building?
            </label>

            <textarea
              required
              value={useCase}
              onChange={(e) => setUseCase(e.target.value)}
              placeholder="Example: An AI customer support chatbot..."
              className="w-full rounded-lg border border-white/10 bg-[#080D12] p-4 outline-none focus:border-emerald-400"
              rows={3}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Monthly API requests
            </label>

            <input
              type="number"
              min="1"
              step="1"
              required
              value={requests}
              onChange={(e) => setRequests(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#080D12] p-3 outline-none focus:border-emerald-400"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Average input tokens per request
              </label>

              <input
                type="number"
                min="1"
                step="1"
                required
                value={inputTokens}
                onChange={(e) => setInputTokens(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#080D12] p-3 outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Average output tokens per request
              </label>

              <input
                type="number"
                min="1"
                step="1"
                required
                value={outputTokens}
                onChange={(e) => setOutputTokens(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#080D12] p-3 outline-none focus:border-emerald-400"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Current AI model
            </label>

            <select
              value={currentModel}
              onChange={(e) => setCurrentModel(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#080D12] p-3 outline-none focus:border-emerald-400"
            >
              {selectableModelPricing.map((model) => (
                <option key={model.id} value={model.id}>
                  {model.provider} — {model.name} ({model.tier})
                </option>
              ))}
              <option value="other">Other / Not sure</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              What matters most to you?
            </label>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              className="w-full rounded-lg border border-white/10 bg-[#080D12] p-3 outline-none focus:border-emerald-400"
            >
              <option value="balanced">Balance cost and quality</option>
              <option value="cost">Minimize cost</option>
              <option value="quality">Maximize quality</option>
              <option value="speed">Improve response speed</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-400 py-4 font-bold text-[#080D12] transition hover:bg-emerald-300"
          >
            Analyze my workload →
          </button>
        </form>

        {results && (
          <section className="mt-10 space-y-6">
            <h2 className="text-2xl font-bold">Your cost analysis</h2>

            {recommendation && (
              <div className="rounded-xl border border-emerald-400/30 bg-[#101820] p-6">
                <p className="text-sm font-semibold text-emerald-400">
                  RECOMMENDATION · {recommendation.priority.toUpperCase()} PRIORITY
                </p>

                <h3 className="mt-3 text-2xl font-bold">
                  {recommendation.recommendedModel ?? "More data required"}
                </h3>

                <p className="mt-3 text-sm text-gray-400">
                  {recommendation.reason}
                </p>
              </div>
            )}

            {currentResult ? (
              <div className="rounded-xl border border-white/10 bg-[#101820] p-6">
                <p className="text-sm text-gray-400">
                  Estimated monthly cost with your current model
                </p>

                <p className="mt-2 text-4xl font-bold text-emerald-400">
                  ${currentResult.totalCost.toFixed(2)}
                </p>

                <p className="mt-3 text-sm text-gray-400">
                  Input: ${currentResult.inputCost.toFixed(2)} · Output: $
                  {currentResult.outputCost.toFixed(2)}
                </p>
              </div>
            ) : (
              <p className="text-gray-400">
                Your current model is not in our pricing catalogue. Compare
                the estimates below instead.
              </p>
            )}

            <div className="rounded-xl border border-white/10 bg-[#101820] p-6">
              <h3 className="mb-4 text-lg font-semibold">
                Model cost comparison
              </h3>

              {results
                .slice()
                .sort((a, b) => a.totalCost - b.totalCost)
                .map((result) => (
                  <div
                    key={result.name}
                    className="flex items-center justify-between border-b border-white/10 py-4 last:border-0"
                  >
                    <div>
                      <p className="font-medium">{result.name}</p>

                      <p className="text-xs text-gray-400">
                        Input ${result.inputCost.toFixed(2)} · Output $
                        {result.outputCost.toFixed(2)}
                      </p>
                    </div>

                    <p className="font-semibold text-emerald-400">
                      ${result.totalCost.toFixed(2)}
                    </p>
                  </div>
                ))}
            </div>

            {currentResult && cheapestResult && (
              <div className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-6">
                <p className="text-sm text-emerald-300">
                  Lowest estimated cost: {cheapestResult.name}
                </p>

                <p className="mt-2 text-3xl font-bold">
                  ${savings.toFixed(2)} savings/month
                </p>

                <p className="mt-2 text-sm text-gray-400">
                  Estimated difference compared with your selected model.
                  This comparison considers price only, not model quality or
                  latency.
                </p>
              </div>
            )}

            {optimization && (
              <div className="space-y-6 rounded-2xl border border-emerald-400/30 bg-[#101820] p-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
                    Optimization simulator
                  </p>

                  <h2 className="mt-2 text-2xl font-bold">
                    Reduce your AI API costs
                  </h2>

                  <p className="mt-2 text-sm text-gray-400">
                    Adjust the assumptions below to estimate potential savings.
                  </p>
                </div>

                {[
                  {
                    label: "Caching",
                    description: "Reuse responses for repeated prompts.",
                    value: cachingPercent,
                    setter: setCachingPercent,
                  },
                  {
                    label: "Batching",
                    description: "Group eligible requests for batch processing.",
                    value: batchingPercent,
                    setter: setBatchingPercent,
                  },
                  {
                    label: "Model routing",
                    description: "Route simpler tasks to lower-cost models.",
                    value: routingPercent,
                    setter: setRoutingPercent,
                  },
                ].map((strategy) => (
                  <div key={strategy.label}>
                    <div className="mb-2 flex items-center justify-between">
                      <label className="font-medium">
                        {strategy.label}
                      </label>

                      <span className="font-semibold text-emerald-400">
                        {strategy.value}%
                      </span>
                    </div>

                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="1"
                      value={strategy.value}
                      onChange={(e) =>
                        strategy.setter(Number(e.target.value))
                      }
                      className="w-full accent-emerald-400"
                    />

                    <p className="mt-1 text-xs text-gray-400">
                      {strategy.description}
                    </p>
                  </div>
                ))}

                <div className="rounded-xl border border-white/10 bg-[#080D12] p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Committed capacity</span>
                    <span className="font-semibold text-emerald-400">20% fixed assumption</span>
                  </div>
                  <p className="mt-1 text-xs text-gray-400">The assignment specifies a flat 20% committed-capacity discount; this value is not user-adjustable.</p>
                </div>

                <div className="rounded-xl bg-[#080D12] p-5">
                  <p className="text-sm text-gray-400">
                    Baseline monthly cost
                  </p>

                  <p className="mt-1 text-xl font-semibold">
                    ${optimization.baselineCost.toFixed(2)}
                  </p>

                  <div className="my-4 border-t border-white/10" />

                  <p className="text-sm text-gray-400">
                    Estimated monthly savings
                  </p>

                  <p className="mt-1 text-3xl font-bold text-emerald-400">
                    ${optimization.totalSavings.toFixed(2)}
                  </p>
                  <p className="mt-2 text-sm text-gray-400">
                    Annualized savings estimate
                  </p>
                  <p className="mt-1 text-xl font-semibold text-emerald-300">
                    ${(optimization.totalSavings * 12).toFixed(2)} / year
                  </p>

                  <p className="mt-2 text-sm text-gray-400">
                    {optimization.savingsPercent.toFixed(1)}% estimated
                    reduction
                  </p>

                  <div className="my-4 border-t border-white/10" />

                  <div className="space-y-3">
                    <h3 className="font-semibold">Estimated savings by optimization lever</h3>
                    {[
                      { label: "Prompt caching", value: optimization.cachingSavings },
                      { label: "Batch processing", value: optimization.batchingSavings },
                      { label: "Model routing", value: optimization.routingSavings },
                      { label: "Committed capacity (20%)", value: optimization.committedCapacitySavings },
                    ].map((item) => (
                      <div key={item.label}>
                        <div className="mb-1 flex justify-between gap-3 text-sm">
                          <span className="text-gray-300">{item.label}</span>
                          <strong>${item.value.toFixed(2)}</strong>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-white/10">
                          <div className="h-full rounded-full bg-emerald-400" style={{ width: `${optimization.totalSavings > 0 ? (item.value / optimization.totalSavings) * 100 : 0}%` }} />
                        </div>
                      </div>
                    ))}
                    <p className="text-xs text-gray-500">Sequential estimates: each lever is applied to the remaining cost, so savings are not double-counted.</p>
                  </div>

                  <div className="my-4 border-t border-white/10" />

                  <p className="text-sm text-gray-400">
                    Optimized monthly cost
                  </p>

                  <p className="mt-1 text-3xl font-bold">
                    ${optimization.optimizedCost.toFixed(2)}
                  </p>
                </div>

                <p className="text-xs text-gray-500">
                  These are user-defined assumptions, not guaranteed savings.
                  Actual results depend on workload characteristics, provider
                  eligibility, pricing terms and implementation. Discounts are
                  applied sequentially to avoid simply adding overlapping
                  percentages.
                </p>

                <button
                  type="button"
                  onClick={handleGenerateReport}
                  className="w-full rounded-lg bg-emerald-400 py-4 font-bold text-[#080D12] hover:bg-emerald-300"
                >
                  Generate shareable report →
                </button>

                {shareUrl && (
                  <div className="break-all rounded-xl border border-emerald-400/30 p-4">
                    <p className="mb-2 text-sm text-emerald-400">
                      Your report is ready!
                    </p>

                    <a
                      href={shareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-white underline"
                    >
                      {shareUrl}
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyReport}
                      className="mt-3 block rounded-lg border border-white/20 px-4 py-2 text-sm"
                    >
                      Copy report link
                    </button>
                  </div>
                )}
              </div>
            )}
            <section className="space-y-5 rounded-2xl border border-emerald-400/30 bg-[#101820] p-6">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
                  {savings >= 1000 ? "Meterline consultation" : savings < 50 ? "Price alerts" : "Get your cost report"}
                </p>
                <h2 className="mt-2 text-2xl font-bold">
                  {savings >= 1000
                    ? "Explore your optimization opportunity"
                    : savings < 50
                      ? "Register interest in price alerts"
                      : "Get updates about your AI costs"}
                </h2>
                <p className="mt-2 text-sm text-gray-400">
                  {savings >= 1000
                    ? "Your estimated monthly opportunity is significant. Leave your details to request a Meterline follow-up."
                    : savings < 50
                      ? "Your estimated savings are currently modest. Register your interest in future price-change notifications; alerts are not automated yet."
                      : "Leave your details to receive a copy of your cost-analysis follow-up."}
                </p>
              </div>
              <form onSubmit={handleLeadSubmit} className="space-y-4">
                <div className="hidden" aria-hidden="true">
                  <label>
                    Leave this field empty
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>
                <label className="block text-sm text-gray-300">
                  Work email
                  <input
                    type="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-lg border border-white/10 bg-[#080D12] p-3 outline-none focus:border-emerald-400"
                  />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm text-gray-300">
                    Company (optional)
                    <input
                      type="text"
                      maxLength={100}
                      value={leadCompany}
                      onChange={(e) => setLeadCompany(e.target.value)}
                      placeholder="Company name"
                      className="mt-2 w-full rounded-lg border border-white/10 bg-[#080D12] p-3"
                    />
                  </label>
                  <label className="block text-sm text-gray-300">
                    Role
                    <select
                      required
                      value={leadRole}
                      onChange={(e) => setLeadRole(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-white/10 bg-[#080D12] p-3"
                    >
                      <option value="">Select your role</option>
                      <option value="Founder / Owner">Founder / Owner</option>
                      <option value="Engineering">Engineering</option>
                      <option value="Product">Product</option>
                      <option value="Finance / Operations">Finance / Operations</option>
                      <option value="Other">Other</option>
                    </select>
                  </label>
                </div>
                <label className="block text-sm text-gray-300">
                  Monthly AI API spend
                  <select
                    required
                    value={leadSpendBand}
                    onChange={(e) => setLeadSpendBand(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-white/10 bg-[#080D12] p-3"
                  >
                    <option value="under-100">Under $100</option>
                    <option value="100-1000">$100–$1,000</option>
                    <option value="1000-10000">$1,000–$10,000</option>
                    <option value="10000-50000">$10,000–$50,000</option>
                    <option value="over-50000">Over $50,000</option>
                    <option value="unsure">Not sure</option>
                  </select>
                </label>
                <label className="flex items-start gap-3 text-xs text-gray-400">
                  <input
                    type="checkbox"
                    required
                    checked={leadConsent}
                    onChange={(e) => setLeadConsent(e.target.checked)}
                    className="mt-0.5 accent-emerald-400"
                  />
                  I agree to receive a confirmation and a follow-up about this AI cost analysis.
                </label>
                <button
                  type="submit"
                  disabled={isSubmittingLead}
                  className="w-full rounded-lg bg-emerald-400 py-3 font-bold text-[#080D12] hover:bg-emerald-300 disabled:opacity-50"
                >
                  {isSubmittingLead ? "Saving..." : savings >= 1000 ? "Request a Meterline follow-up →" : savings < 50 ? "Register interest →" : "Submit details →"}
                </button>
                {leadError && <p role="alert" className="text-sm text-red-400">{leadError}</p>}
                {leadStatus && <p role="status" className="text-sm text-emerald-300">{leadStatus}</p>}
              </form>
              <p className="text-xs text-gray-500">
                Your contact details are stored in Upstash for up to one year and are not included in public report links.
              </p>
            </section>
          </section>
        )}
      </div>
    </main>
  );
}
