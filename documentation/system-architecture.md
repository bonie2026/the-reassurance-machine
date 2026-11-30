# System architecture — inspected frontend

The inspected final frontend is `simli-partner-frontend-redesign`, a Next.js/React application. This describes source behaviour, not proof that every remote service was active during an exhibition.

```mermaid
flowchart TD
  A["SlotMachineEntry: space / lever"] --> B["80% matching reels"]
  B --> C["Partner: selected prompt mode"]
  C --> D["Typed text or browser speech recognition"]
  D --> E["/api/partner server route"]
  E --> F["Ollama or configured OpenAI-compatible cloud service"]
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
| `app/api/partner/route.ts` and `lib/ollama.ts` | Server-side text inference with local Ollama default and configurable cloud branch; streamed text and speech chunks. | Running environment determines the actual provider and model. |
| `lib/local-voice.ts`, `voice-service/worker.mjs` | Kokoro ONNX speech converted for the avatar audio path. | Requires local model/worker availability. |
| Simli token route and client | Session token and lip-synced video when configured; otherwise text fallback. | A configured face ID cannot independently prove a named face appeared in a demo. |

Recent messages are held in browser memory for the page lifetime and sent as bounded context. The inspected frontend has no durable cross-session memory database. The separate `SimliGemini.tsx` and Gemini token route are retained experimental/starter paths; `Partner.tsx` uses the server-backed partner route. A physical ESP32 input and programmable memory erasure remain proposals.

See [model configuration](../ai/model-and-configuration.md), [journey](../process-journey.md), and [main portfolio](../README.md).
