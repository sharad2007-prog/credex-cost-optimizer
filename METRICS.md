# TokenWise — Product Metrics

## 1. Purpose

This document defines the key metrics that can be used to evaluate TokenWise's product performance, reliability, and business potential.

These are proposed metrics. They are not actual production results because the application does not currently have production analytics configured.

## 2. Product Metrics

| Metric | What it measures |
|---|---|
| Workload Analysis Completion Rate | Percentage of users who successfully complete workload analysis |
| AI Extraction Success Rate | Percentage of successful AI-powered workload extractions |
| Report Generation Rate | Percentage of users who generate a cost report |
| Report Sharing Rate | Percentage of generated reports that are shared |
| Optimization Adoption Rate | Percentage of users who apply an optimization recommendation |

## 3. Cost Optimization Metrics

- Estimated monthly API cost before optimization.
- Estimated monthly API cost after optimization.
- Estimated cost savings in dollars.
- Estimated percentage of cost reduction.
- Cost difference between available AI models.

**Important:** These are estimates based on configured model pricing and user-provided optimization assumptions. They are not verified real-world savings.

## 4. Reliability Metrics

| Metric | Measurement |
|---|---|
| API Success Rate | Successful API requests / total API requests |
| AI Extraction Failure Rate | Failed AI extraction requests / total extraction requests |
| Response Time | Time taken to complete workload extraction |
| Validation Failure Rate | Invalid workload submissions / total submissions |

## 5. Business Metrics

Potential business metrics include:

- Monthly Active Users (MAU)
- Number of completed workload analyses
- Number of generated reports
- User retention rate
- Conversion rate from free to paid users
- Monthly Recurring Revenue (MRR)

## 6. Current Measurement Status

Currently, TokenWise provides cost calculations, model comparisons, optimization estimates, and shareable reports.

Production analytics, user tracking, and real-world customer usage measurements have not yet been implemented.

Therefore, no actual user growth, retention, revenue, or customer savings figures are claimed.

## 7. Lighthouse Performance Audit

**Audit date:** 16 December 2026  
**Environment:** Chrome Incognito, Mobile  
**Target:** Production deployment

| Category | Score | Target | Status |
|---|---:|---:|---|
| Performance | 96 | 85+ | Passed |
| Accessibility | 95 | 90+ | Passed |
| Best Practices | 100 | 90+ | Passed |
| SEO | 100 | Informational | Excellent |

**Note:** The audit was conducted in Chrome Incognito to avoid interference from browser extensions. Scores reflect the tested production page and environment.

## 8. Future Improvements

1. Integrate privacy-conscious product analytics.
2. Track workload analysis completion and report generation.
3. Monitor AI extraction errors and response times.
4. Collect feedback from developers using the product.
5. Compare estimated savings against actual API spending.
6. Build a dashboard for monitoring product performance.

---

**Document status:** Proposed metrics and measurement plan  
**Project:** TokenWise — AI API Cost Optimizer