# TokenWise — AI API Cost Optimizer

TokenWise is an AI API cost optimization dashboard that helps developers estimate monthly LLM API expenses, compare model pricing, and explore potential cost-saving strategies.

It combines AI-powered workload intake with a deterministic cost calculation engine to make API cost estimation easier and more transparent.

## Features

### 1. AI-Powered Workload Intake
- Describe your application workload in plain English.
- Uses Google's Gemini API to extract structured workload information.
- Extracts monthly API requests, average input tokens, average output tokens, and use case.
- Validates AI-generated data before using it.
- Supports manual entry and editing as a fallback.

### 2. Cost Estimation Engine
- Calculates estimated monthly input and output costs separately.
- Uses model-specific input and output pricing.
- Displays total estimated monthly API expenditure.
- Provides a breakdown of the cost calculation.

### 3. Model Comparison
- Compares estimated costs across supported LLM models.
- Highlights lower-cost alternatives.
- Shows potential price-based savings compared with the selected model.

### 4. Optimization Simulator
Explore four optimization strategies:
- Prompt caching
- Request batching
- Model routing
- Committed capacity

Adjust the percentage sliders to simulate potential savings and see the resulting estimated cost.

**Note:** These are scenario-based estimates. The current implementation does not directly configure provider-side optimization features or guarantee savings.

### 5. Shareable Reports
- Generates a shareable report URL.
- Displays workload details, baseline cost, estimated savings, and optimized cost.
- Encodes report data in the URL rather than storing it in a database.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Google Gemini API | Natural-language workload extraction |
| `@google/genai` | Gemini SDK |
| Vitest | Automated testing |

## Project Structure

```text
credex-cost-optimizer/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── parse-workload/
│   │   │       └── route.ts
│   │   ├── analyzer/
│   │   │   └── page.tsx
│   │   ├── report/
│   │   │   └── [id]/
│   │   └── page.tsx
│   └── lib/
│       ├── cost-engine.ts
│       ├── cost-engine.test.ts
│       ├── recommendation-engine.ts
│       ├── recommendation-engine.test.ts
│       ├── optimization-engine.ts
│       ├── optimization-engine.test.ts
│       ├── workload-validation.ts
│       └── workload-validation.test.ts
├── .env.local
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- A Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/sharad2007-prog/credex-cost-optimizer.git
cd credex-cost-optimizer
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Get your API key from [Google AI Studio](https://aistudio.google.com/).

Keep this key private. Never commit `.env.local` or expose the key through client-side environment variables.

### 4. Start the development server

```bash
npm run dev
```

On Windows PowerShell, you can use:

```powershell
npm.cmd run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Running Tests

Run the automated test suite:

```bash
npm test
```

Run TypeScript checks:

```bash
npx tsc --noEmit
```

Run ESLint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

## Cost Calculation

TokenWise calculates estimated monthly costs using:

**Input cost:**

`(Monthly requests × Average input tokens × Input price per million tokens) / 1,000,000`

**Output cost:**

`(Monthly requests × Average output tokens × Output price per million tokens) / 1,000,000`

**Total monthly cost:**

`Input cost + Output cost`

The calculation engine is deterministic: the same workload and pricing inputs produce the same cost estimate.

## Current Limitations

- Cost estimates depend on the pricing information maintained in the model catalogue.
- Model comparisons are based primarily on price; comprehensive quality and latency benchmarks are not yet implemented.
- Optimization sliders simulate assumed savings rather than executing provider-side optimizations.
- Shareable reports encode their data in URL query parameters and are not backed by persistent database storage.
- Gemini-powered workload extraction requires a valid API key and an available API service.
- AI-extracted workload values should be reviewed by the user before analysis.

## Future Improvements

- Expand the model catalogue and improve pricing verification.
- Add model quality and latency benchmarks.
- Integrate real provider-side optimization capabilities.
- Introduce persistent report storage.
- Improve report sharing and social previews.
- Add usage monitoring and optimization recommendations based on real workloads.

## Project

**TokenWise — AI API Cost Optimizer**

Repository: https://github.com/sharad2007-prog/credex-cost-optimizer

Built as part of the Credex Web Development Internship Assignment.