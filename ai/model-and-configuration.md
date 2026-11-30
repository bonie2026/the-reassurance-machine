# AI model and configuration

The final inspected text route is `simli-partner-frontend-redesign/app/api/partner/route.ts`. Configuration is server-side; **source defaults do not establish the settings used for a particular demonstration**.

| Route | Selection and model |
| --- | --- |
| Local default | `AI_PROVIDER` absent or `ollama`; `lib/ollama.ts` calls `OLLAMA_BASE_URL` (default `http://127.0.0.1:11434/api/chat`) and defaults to the `nova-female` local model for Nova. A legacy `nova-male` branch remains in source. |
| Cloud | When `AI_PROVIDER` selects the non-Ollama branch, `AI_BASE_URL` defaults to `https://api.groq.com/openai/v1`, with `AI_API_KEY` required and `AI_MODEL` defaulting to `openai/gpt-oss-20b`. The endpoint is OpenAI-compatible. |
| Gemini | A separate inherited Gemini Live component and token route exist, but the inspected final `Partner.tsx` uses `/api/partner`. |

The team also discussed `llama-3.3-70b-versatile`; discussion does not confirm its use in a running session. An environment override may change the cloud model. Record actual runtime values without revealing credentials if documenting a specific installation.

`lib/personalities.ts` supplies secure, anxious and avoidant instructions for one Nova character. These are prompt-conditioned fictional styles, with selected trigger phrases, not learned attachment categories. The model receives up to 40 recent messages with a system prompt. The browser holds histories during the page lifetime; no persistent cross-visit memory is shown in the inspected source. This distinction matters because the artwork asks who controls apparent continuity.

Never publish environment files, keys, private conversations or participant recordings. See [architecture](../documentation/system-architecture.md) and [journey](../process-journey.md).
