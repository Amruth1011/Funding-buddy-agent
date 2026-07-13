---
name: Browser-to-Anthropic proxy hardening
description: Adapting a spec that calls an LLM API directly from the browser into a safe Replit backend proxy.
---

Specs that call `api.anthropic.com` directly from the browser expose the API key and must be adapted to a backend proxy route on the api-server artifact, called from the frontend via `${import.meta.env.BASE_URL}api/...` (BASE_URL has a trailing slash; never root-relative `/api`).

**Why:** A public LLM proxy is a token-burn / DoS abuse vector. The original browser-direct call was worse (leaked key), but a naive proxy that passes `maxTokens` through and returns upstream error bodies is still exploitable.

**How to apply:** On the proxy route — cap `max_tokens` server-side, bound message count and total payload chars, reject empty message arrays, and return a generic error to the client while logging the real one via `req.log.error`. Use the generated Zod body schema (`SendMessageBody`) for input validation. Full auth/rate-limiting is usually over-scope for an MVP demo, but the caps above are cheap and always worth adding.
