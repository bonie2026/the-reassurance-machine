# System architecture — inspected frontend

The inspected final frontend is `simli-partner-frontend-redesign`, a Next.js/React application. This describes the inspected source and local configuration on 30 November 2026, not proof that every remote service completed a live request during an exhibition.

```mermaid
flowchart TD
  A["SlotMachineEntry: space / lever"] --> B["80% matching reels"]
  B --> C["Partner: selected prompt mode"]
  C --> D["Typed text or browser speech recognition"]
  D --> E["/api/partner server route"]
  E --> F["Groq cloud: openai/gpt-oss-20b"]
  F --> E
  E --> G["Kokoro local voice worker"]
  G --> H["PCM to Simli client"]
  H --> C
```

| Component | Verified behaviour | Limit |
| --- | --- | --- |
| `app/SlotMachineEntry.tsx` | `Math.random() < 0.8` chooses a matching result; the remaining branch forces a mismatch. Matching reel indices select secure, anxious and avoidant modes. Space or clickable lever spins. | Probability is authored, not measured. |
| `app/Partner.tsx` | Text and microphone input, interim recognition transcript, hold-space/release-to-send interaction, pause/end controls. | Speech recognition depends on browser support and permissions. |
| `lib/personalities.ts` | Three system-prompt variants for one Nova character, with example tones and trigger phrases. | No attachment classifier or model fine-tuning. |
| `app/api/partner/route.ts` | The inspected local configuration selects Groq's cloud endpoint with `openai/gpt-oss-20b` for text inference. | The source retains an unused Ollama fallback; no local conversational model is configured in this build. |
| `lib/local-voice.ts`, `voice-service/worker.mjs` | Kokoro generates speech locally and converts audio for the avatar path. | This is local text-to-speech, distinct from the cloud conversational model. |
| Simli token route and client | Session token and lip-synced video when configured; otherwise text fallback. | A configured face ID cannot independently prove a named face appeared in a demo. |

Recent messages are held in browser memory for the page lifetime and sent as bounded context. The inspected frontend has no durable cross-session memory database. The separate `SimliGemini.tsx` and Gemini token route are retained experimental/starter paths; `Partner.tsx` uses the server-backed partner route. A physical ESP32 input and programmable memory erasure remain proposals.

See [model configuration](../ai/model-and-configuration.md), [journey](../process-journey.md), and [main portfolio](../README.md).
