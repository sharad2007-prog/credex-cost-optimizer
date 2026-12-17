# TokenWise — Product Metrics

## 1. North Star Metric

**Weekly Activated Workloads (WAW):** the number of distinct workload analyses in a week that reach a completed cost report after a user has reviewed or confirmed the workload inputs.

This metric represents users receiving the core product value: a cost estimate they can inspect and share. Count a workload only once per report/workload identifier within the week. Do not count page views, incomplete forms, or AI extraction attempts as activation. Because production analytics are not currently configured, WAW is a metric definition and not a measured result.

## 2. Three Input Metrics

1. **Analyzer start rate:** unique visitors who begin entering a workload divided by unique visitors to the analyzer. This indicates whether the value proposition and entry point motivate users to try the product.
2. **Workload completion rate:** valid, user-confirmed workloads that generate a report divided by workload analyses started. This identifies friction in data entry, validation, and report generation.
3. **Report share rate:** completed reports for which the user copies or activates the share link divided by completed reports. This is an early signal that the analysis is useful enough to communicate to a teammate.

Supporting quality and reliability measures include AI extraction success/failure, validation failures, report-generation errors, and API response time. Estimated dollar savings should be tracked as estimates only, not as realized customer savings.

## 3. Instrumentation Plan

When privacy-conscious analytics are added, record events such as `analyzer_viewed`, `workload_started`, `ai_intake_succeeded`, `ai_intake_failed`, `workload_confirmed`, `report_generated`, and `report_shared`. Include timestamps, anonymous session identifiers, workload counts, source channel, and error categories where appropriate. Do not send email addresses, company names, raw prompts, API keys, or other sensitive user-entered content to analytics. Use server-side logs for operational errors and latency, with secrets and personal data redacted. Document retention and consent behavior before enabling tracking.

## 4. Initial Targets and Decision Thresholds

These are proposed early-stage targets, not current performance claims:
- At least 50% of analyzer starters complete a report.
- At least 20% of completed reports are shared.
- AI intake succeeds on at least 90% of valid test requests; manual entry remains available when it fails.
- Investigate any sustained increase in report-generation errors or p95 response time above three seconds for the user-facing analysis flow.

Review results weekly once enough traffic exists. If fewer than 30% of analyzer starters complete a report after 50 starts, prioritize onboarding and form simplification. If completion is healthy but fewer than 10% of reports are shared after 50 reports, interview users and improve report clarity or collaboration value. If users repeatedly report that estimates do not match their bills, prioritize pricing verification and input transparency over adding acquisition channels.

## 5. Measurement Status and Caveats

Production user analytics, retention tracking, and revenue instrumentation are not currently documented as implemented. Do not report targets as achieved metrics. TokenWise's cost and savings outputs are modelled estimates based on configured pricing and user-provided assumptions; they are not independently verified reductions in provider invoices.

## 6. Lighthouse Performance Audit

The existing project record reports a Chrome Incognito mobile audit dated 16 December 2026 for the production page: Performance 96, Accessibility 95, Best Practices 100, and SEO 100. These are recorded audit results for the tested page and environment, not ongoing performance guarantees. Re-run Lighthouse against the final deployed build before submission.

---

**Document status:** Metric definitions and measurement plan  
**Project:** TokenWise — AI API Cost Optimizer
