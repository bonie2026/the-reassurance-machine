# Website implementation status

The inspected final source is the local `simli-partner-frontend-redesign` Next.js/React project. It has **not yet been added here**: this directory documents how to run the inspected local source while asset and licence review continues.

## Local development

From that project directory:

```sh
npm ci
npm run dev
```

Its package script binds to `127.0.0.1:3003`; open `http://localhost:3003`. A full avatar session requires local server-side configuration for the selected inference provider and Simli, plus the Kokoro voice worker. The UI can fall back to text when Simli is not configured. Browser speech recognition requires compatible browser support and microphone permission. The separate Gemini starter route is not the inspected final conversation path.

Do not copy `.env.local`, service tokens, `node_modules`, `.next`, downloaded model weights, private conversations, or unlicensed fonts and avatar assets into this public repository. A clean, publishable source export and reproducible run test remain outstanding. See [configuration](../ai/model-and-configuration.md) and [architecture](../documentation/system-architecture.md).
