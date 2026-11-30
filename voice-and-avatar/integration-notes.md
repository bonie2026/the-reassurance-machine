# Voice and avatar integration

This page describes the inspected final `simli-partner-frontend-redesign` source and its local configuration on 30 November 2026. The conversational model is configured through **Groq** (`openai/gpt-oss-20b`); no local conversational language model is used in that configuration. Kokoro is a separate, locally run **speech synthesis** model.

```mermaid
flowchart LR
  A["Microphone"] --> B["Browser speech recognition"]
  B --> C["Typed or transcribed text"]
  C --> D["Next.js /api/partner"]
  D --> E["Groq cloud text response"]
  E --> F["Kokoro speech synthesis"]
  F --> G["16 kHz PCM to Simli"]
  G --> H["Avatar video and audio"]
```

| Layer | What the inspected code does | Dependency |
| --- | --- | --- |
| Voice input | `Partner.tsx` uses `SpeechRecognition` or `webkitSpeechRecognition` with interim results; holding space records and releasing sends. | Browser support and microphone permission. |
| Conversation | `/api/partner` adds a persona prompt and recent history; the current local configuration chooses Groq cloud inference. | Network and valid server-side configuration. |
| Speech output | A local Kokoro worker produces audio for the model's reply. | Local voice worker and its speech model. |
| Video face | A Simli token route and client accept 16 kHz PCM and present synchronized avatar video/audio. | Simli configuration and service availability. |
| Fallback | The interface can continue as text when avatar configuration is absent. | Text inference must still be available. |

Earlier versions tried browser `speechSynthesis`, device voices and macOS `say`; the Duix experiment used its own service-side session. The inherited `SimliGemini.tsx` file is a separate Gemini Live experiment and is not the final `Partner.tsx` conversation path. These paths should not be combined into one provider claim. See the [eight-version comparison](../development/website-evolution.md) and [model configuration](../ai/model-and-configuration.md).

The browser displays when it is listening and shows recognized words. The project should explain third-party data flows before audience testing; do not commit private recordings, transcripts or service credentials.
