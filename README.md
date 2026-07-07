# Where2Go

First-version website skeleton for an AI travel planning product.

## Tech choice

- Next.js App Router
- TypeScript
- Tailwind CSS
- Local fallback rules and destination data
- Configurable LLM API integration

## Included in this skeleton

- Landing page with login gate placeholder
- Onboarding page for residence, passports, and visas
- Planner page with natural-language query input
- Onboarding data persisted to local storage
- Server-side LLM planner route with local fallback
- Country-boundary world map with highlighted candidates

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## LLM configuration

Copy `.env.example` to `.env.local`, then fill in:

```bash
LLM_API_URL=
LLM_API_KEY=
LLM_MODEL=
```

Notes:

- The current server route expects an OpenAI-compatible `chat/completions` API endpoint.
- If these variables are not filled, the planner automatically falls back to local rules.
