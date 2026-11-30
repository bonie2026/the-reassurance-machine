# Website implementation status

The final Next.js/React source is published in [`source/`](../source/). It was developed locally as `simli-partner-frontend-redesign`. Earlier experiments (`digital-human/`, `duix-partner/`, `simli-partner/`) remain in the group's local archive and are not needed to run it; they are described in the [website evolution](../development/website-evolution.md).

## Local development

Requires Node.js 20.9 or later. From `source/`:

```sh
npm ci
cd voice-service && npm ci && cd ..
cp .env.example .env.local   # then add your own AI_API_KEY and SIMLI_API_KEY
npm run dev
```

The dev script binds to `127.0.0.1:3003`; open `http://127.0.0.1:3003`. The configuration uses Groq cloud inference with `openai/gpt-oss-20b` (`AI_PROVIDER=cloud`), plus Simli and a local Kokoro speech worker for the full avatar path. Kokoro downloads its speech model on first use. The UI falls back to text when Simli is not configured. Browser speech recognition requires compatible browser support and microphone permission. The unused Ollama and Gemini Live code paths are not needed for this setup.

## Physical lever

In the installation, a physical lever is plugged into the computer as a keyboard-style input that sends the Space key. The web app only listens for Space, so the lever needs no extra code.

## Not included in this repository

`.env.local`, service tokens, `node_modules`, `.next`, downloaded Kokoro model weights, private conversations and recordings are excluded. See [configuration](../ai/model-and-configuration.md) and [architecture](../documentation/system-architecture.md).
