# TokenWise — AI Prompt Documentation

## 1. Overview

TokenWise uses Google's Gemini API to convert natural-language workload descriptions into structured data.

Users can describe their LLM usage in plain English instead of manually calculating every input field.

## 2. Purpose of the AI Prompt

The prompt instructs Gemini to extract:

- `useCase`: Description of the workload.
- `monthlyRequests`: Number of API requests per month.
- `avgInputTokens`: Average input tokens per request.
- `avgOutputTokens`: Average output tokens per request.

The response is expected to follow a structured JSON format.

## 3. Example User Input

```text
I handle 50,000 API requests monthly, with 1,000 input tokens and 500 output tokens per request for a customer support chatbot.
```

## 4. Expected Structured Output

```json
{
  "useCase": "customer support chatbot",
  "monthlyRequests": 50000,
  "avgInputTokens": 1000,
  "avgOutputTokens": 500
}
```

## 5. Prompt Design Principles

The workload extraction prompt should instruct the model to:

1. Extract only information supported by the user's description.
2. Return valid structured JSON.
3. Use the required field names.
4. Represent missing numerical information as zero.
5. Avoid inventing request or token counts.
6. Keep the use case concise and meaningful.

## 6. Validation

Gemini output is not trusted automatically.

TokenWise validates the structured response before using it.

Validation includes:

- Checking that the response is an object.
- Checking that the use case is not empty.
- Ensuring numerical values are non-negative integers.
- Rejecting malformed or invalid data.

Missing numerical fields are tracked so the user can complete them manually.

## 7. API Integration

The AI extraction workflow uses:

`POST /api/parse-workload`

The API:

1. Receives the user's workload description.
2. Validates the description.
3. Sends the prompt to Gemini from the server.
4. Parses the model response.
5. Validates the extracted fields.
6. Returns structured data and missing-field information.

## 8. Security Considerations

- Gemini API calls are performed server-side.
- The API key is stored in `.env.local`.
- The API key must never be exposed in client-side code.
- `.env.local` must not be committed to GitHub.

## 9. Known Limitations

- AI extraction may occasionally misunderstand ambiguous descriptions.
- Gemini availability and response quality depend on the external service.
- Missing information must be completed or corrected by the user.
- AI extraction does not independently verify the user's workload figures.

## 10. Future Improvements

- Add retry handling for temporary provider failures.
- Improve handling of ambiguous workload descriptions.
- Add more structured validation and error reporting.
- Support additional workload formats.

---

**Project:** TokenWise — AI API Cost Optimizer