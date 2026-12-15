# TokenWise — Model Tiers

## 1. Overview

TokenWise compares language models based on their configured API pricing.

The goal is to help developers understand the cost differences between models before selecting one for their workload.

## 2. Configured Model Catalogue

| Model | Input ($/1M tokens) | Output ($/1M tokens) | General Positioning |
|---|---:|---:|---|
| GPT-4o | 2.50 | 10.00 | General-purpose model |
| GPT-4o mini | 0.15 | 0.60 | Lower-cost option |
| Claude Sonnet 5.5 | 2.00 | 10.00 | General-purpose model |
| Gemini 3.8 Flash | 0.75 | 3.75 | Lower-cost, speed-oriented option |

**Note:** These are the values currently configured in TokenWise. Model availability, exact identifiers, capabilities, and prices must be verified against official provider documentation.

## 3. Model Selection Considerations

### Cost

A lower price per token can reduce estimated API spending, particularly for high-volume workloads.

### Quality

Model quality depends on the task, prompt, evaluation method, and expected output. TokenWise does not currently run quality benchmarks.

### Speed

Response latency varies by model, workload, provider, and network conditions. TokenWise does not currently collect live latency measurements.

### Workload Suitability

Different workloads may require different trade-offs:

- Customer support: response quality and predictable cost.
- Summarization: input volume and output length.
- Classification: cost efficiency and consistency.
- Coding assistance: task accuracy and reasoning capability.

These are general considerations, not benchmark-based model rankings.

## 4. Recommendation Logic

TokenWise uses configured pricing to support cost-oriented recommendations.

- **Cost priority:** favors lower estimated cost.
- **Balanced priority:** considers cost while keeping the recommendation practical.
- **Quality priority:** requires quality benchmarks that are not currently implemented.
- **Speed priority:** requires latency benchmarks that are not currently implemented.

The application should not claim a model is objectively best for quality or speed without supporting measurements.

## 5. Limitations

- Model comparisons use configured prices.
- No live provider pricing integration is currently implemented.
- No standardized quality benchmark is available.
- No live latency benchmark is available.
- Provider-specific discounts and special pricing may not be reflected.

## 6. Future Improvements

- Add more provider models.
- Verify and refresh pricing regularly.
- Introduce benchmark datasets for quality comparisons.
- Measure latency across representative workloads.
- Allow users to compare models using their own evaluation criteria.

---

**Project:** TokenWise — AI API Cost Optimizer