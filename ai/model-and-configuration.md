# AI model and configuration

The final text route is [`source/app/api/partner/route.ts`](../source/app/api/partner/route.ts). On 30 November 2026, the local server configuration selected `AI_PROVIDER=cloud`, a Groq API endpoint and `AI_MODEL=openai/gpt-oss-20b`. No credentials are published here; [`source/.env.example`](../source/.env.example) lists the same variables with placeholder values.

**What this check shows.** It confirms which route the server was configured to use. It is not a network trace of each demonstration, and other documents in this repository refer back to this page rather than repeating the caveat. The source's fallback default is a separate fact.

| Route | Selection and model |
| --- | --- |
| Current local configuration | `AI_PROVIDER=cloud`; Groq endpoint; `AI_MODEL=openai/gpt-oss-20b`. This is the configured conversational inference path. |
| Unused source branch | If `AI_PROVIDER` were absent or `ollama`, the code would call a local Ollama service. That fallback is retained in source but is **not the current configured path**. |
| Gemini | A separate inherited Gemini Live component and token route exist, but the inspected final `Partner.tsx` uses `/api/partner`. |

The team also discussed `llama-3.3-70b-versatile`, but it is not the model selected in the inspected local configuration. Kokoro's local speech model generates audio; it is not the conversational language model. A future installation may use different settings, so document its configuration separately without exposing credentials.

`lib/personalities.ts` supplies secure, anxious and avoidant instructions for one Nova character. These are prompt-conditioned fictional styles, with selected trigger phrases, not learned attachment categories. The model receives up to 40 recent messages with a system prompt. The browser holds histories during the page lifetime; no persistent cross-visit memory is shown in the inspected source. This distinction matters because the artwork asks who controls apparent continuity.

Never publish environment files, keys, private conversations or participant recordings. See [architecture](../documentation/system-architecture.md) and [journey](../process-journey.md).
