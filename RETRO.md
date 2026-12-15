# TokenWise — Project Retrospective

## 1. Project Overview

TokenWise is an AI-powered LLM API cost optimization dashboard designed to help developers estimate monthly API spending and explore potential cost-saving strategies.

The project combines deterministic cost calculations with AI-powered workload extraction.

## 2. What Went Well

- Built a working dashboard using Next.js, React, and TypeScript.
- Implemented a reusable cost calculation engine.
- Added model comparisons using configured pricing data.
- Developed a recommendation engine for cost-oriented decisions.
- Implemented optimization simulations for caching, batching, model routing, and committed capacity.
- Integrated Gemini API for natural-language workload extraction.
- Added shareable report URLs.
- Created automated tests for important business logic.

## 3. Challenges Faced

### AI Integration

Integrating Gemini required handling API responses, JSON parsing, validation, and external API failures.

**Learning:** AI output should always be validated before being used in application logic.

### Cost Calculation

The application needed to calculate input and output token costs separately.

**Learning:** Keeping calculations in a separate utility module makes business logic easier to test and maintain.

### Optimization Logic

The application needed to estimate savings from multiple strategies without treating them as guaranteed results.

**Learning:** Optimization estimates should be transparent about their assumptions.

### Development Environment

PowerShell execution-policy restrictions caused problems when running npm and npx scripts.

**Learning:** Using `npm.cmd` and `npx.cmd` provided a practical workaround in the Windows environment.

## 4. What Could Be Improved

- Add live provider pricing integration.
- Introduce standardized model quality benchmarks.
- Measure real model latency.
- Add end-to-end browser tests.
- Store reports in a database.
- Improve report sharing and access controls.
- Add better error handling for temporary Gemini API failures.
- Conduct Lighthouse performance and accessibility audits.

## 5. Key Technical Learnings

During development, I gained practical experience with:

- Next.js App Router.
- React components and state management.
- TypeScript.
- API route development.
- Gemini API integration.
- Environment variable security.
- Unit testing with Vitest.
- Input validation.
- Git and GitHub workflows.
- Production builds and linting.

## 6. What I Would Do Differently

If I restarted this project, I would:

1. Define the architecture and data contracts before implementation.
2. Build and test the cost engine first.
3. Introduce automated tests alongside each feature.
4. Verify provider pricing before adding models.
5. Add end-to-end tests earlier.
6. Deploy an early version to identify production issues sooner.

## 7. Final Reflection

Building TokenWise helped me understand how to turn a product idea into a structured web application.

The most important lesson was separating deterministic calculations from AI-generated information. Gemini helps extract workload data, while validated application logic performs the actual cost calculations.

The project also taught me that estimated savings, model recommendations, and pricing comparisons must be presented transparently, with their assumptions and limitations clearly explained.

---

**Project:** TokenWise — AI API Cost Optimizer