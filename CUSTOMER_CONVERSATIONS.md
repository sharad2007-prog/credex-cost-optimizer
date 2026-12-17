# TokenWise — Customer Conversations

## 1. Objective

These conversations aim to understand how developers manage LLM API costs, the problems they face, and whether TokenWise could address those problems.

## 2. Target Participants

The intended participants are:

- Developers building applications with LLM APIs.
- Startup founders paying for AI API usage.
- Engineering leads managing AI infrastructure costs.

## 3. Interview Questions

1. Which LLM APIs do you currently use?
2. How do you monitor your monthly API spending?
3. Have unexpected API costs been a problem?
4. How do you compare the pricing of different models?
5. Do you currently use caching, batching, or model routing?
6. Would a dashboard for estimating and comparing API costs be useful?
7. What features would make such a tool valuable to you?

## 4. Conversation Records

### Conversation 1 — WhatsApp interview

- **Participant:** Friend; name/initials not recorded in this draft.
- **Role:** Not explicitly stated; participant described using APIs for development projects.
- **Date:** Not recorded.
- **Method:** WhatsApp text conversation.
- **LLM APIs used:** OpenAI and Google Gemini.
- **Payment responsibility:** Participant said they personally manage the API account and pay for usage.
- **Monthly API spend:** Approximately ₹1,000–₹2,000, varying with testing and usage.

#### Interview summary

The participant said they use OpenAI and Google Gemini APIs for development projects, mainly chatbot development, testing AI features, and generating responses to user queries. They personally manage the API account and pay for usage, with reported monthly spending of approximately ₹1,000–₹2,000 depending on activity.

A key difficulty is estimating costs before using a model. The participant explained that different models have different input- and output-token prices, which makes it harder to predict the total bill. They also highlighted that small testing expenses can grow as an application starts receiving more requests, making monthly cost prediction important.

The participant has tried reducing costs by using smaller models for simpler tasks instead of choosing expensive models for every request. They compare models on price and quality and said the most powerful model is not always necessary. They considered a tool that compares models, estimates monthly costs, and recommends alternatives useful because it could reduce manual calculations and the need to check multiple pricing pages. They specifically requested comparisons that consider expected response quality alongside cost, as well as monthly reports and alerts when spending increases.

#### Direct quotes

1. “Different models have different input and output token prices, so estimating the total cost before using them can be confusing.”
2. “I don't always need the most powerful model.”
3. “Predicting the monthly bill. Small testing costs can increase when the application starts receiving more requests.”
4. “I would like a feature that compares the expected response quality and cost together, rather than recommending only the cheapest model.”
5. “A simple monthly cost report and alerts when spending increases would be useful.”

#### Main problems identified

- Estimating costs across models with different input and output token prices.
- Predicting monthly spending as request volume grows.
- Comparing model pricing and quality across providers.

#### Surprising insight

The participant did not want the cheapest model recommendation in isolation. They wanted to understand the quality-versus-cost trade-off and choose a model appropriate for each task.

#### Feedback about TokenWise

The participant said a model-comparison and cost-estimation tool would save time by reducing manual calculations and the need to visit multiple provider pricing pages.

#### Product decisions suggested by this interview

- Show input-token and output-token cost breakdowns.
- Estimate monthly costs using request volume and token assumptions.
- Explain quality-versus-cost trade-offs instead of ranking models by price alone.
- Consider monthly cost reports and spending-increase alerts.

#### Research limitations

This record reflects one WhatsApp text conversation. The participant's name/initials, exact role, interview date, and duration were not captured in the supplied transcript and must be confirmed if available. The findings represent one participant and should not be generalized to all customers.

### Conversation 2 — Illustrative sample only (not a conducted interview)

> **Research integrity note:** The following is a fictional example drafted for formatting and practice. It has not been verified with Saurabh Vishwas, is not a transcript of a real conversation, and must not be counted toward the assignment's three genuine customer interviews.

- **Participant label in supplied draft:** Saurabh Vishwas (unverified; do not treat as a confirmed interview participant).
- **Role:** Student (unverified).
- **Company stage:** Individual projects / early-stage (illustrative).
- **LLM APIs:** OpenAI and Gemini (illustrative).
- **Monthly spend:** ₹500–₹1,000 (illustrative estimate, not verified).
- **Interview duration:** 5–10 minutes was stated in the draft; no interview has been confirmed.

#### Illustrative responses — fictional, not direct customer quotes

**Q1. Which AI APIs do you use?**

I mainly use OpenAI and Gemini for building small applications, testing chatbot features, and generating responses.

**Q2. Who manages and pays for the API usage?**

I manage the API keys and payments myself.

**Q3. What is your biggest challenge with API costs?**

It is difficult to predict the monthly bill. During development, I make many test requests, and the costs can increase without me noticing.

**Q4. How do you choose between different models?**

I usually try a smaller model first. If it gives acceptable results, I don't see a reason to pay more for a powerful model.

**Q5. Would a cost-optimization tool be useful?**

Yes. A tool that compares models and estimates monthly spending would help me decide which model to use.

**Q6. What feature would you value most?**

I would prefer monthly spending reports and alerts when API usage increases unexpectedly.

#### Illustrative product insight

Developers may value predictable monthly spending and quality comparisons more than simply finding the cheapest model. This is a hypothesis to validate through a real interview, not a research finding.

### Conversation 3 — Pending genuine interview

- Participant:
- Role:
- Date:
- LLM APIs used:
- Monthly API spend:
- Main problems:
- Direct quotes (at least 3):
  1.
  2.
  3.
- Feedback about TokenWise:
- Key learning:

## 5. Insights and Product Decisions

Complete this section after the three genuine interviews have been conducted.

- Most common customer problem:
- Most requested feature:
- Biggest concern:
- Changes planned based on feedback:

## 6. Limitations

Only genuine conversations and exact participant quotes should be recorded as customer research. Hypothetical responses must be clearly labelled and must not count toward the assignment's three required conversations. Confirm missing participant details where possible. The assignment requires three qualifying conversations with people who pay for LLM APIs; the current document contains one supplied conversation and one fictional illustrative example.

---

**Project:** TokenWise — AI API Cost Optimizer
