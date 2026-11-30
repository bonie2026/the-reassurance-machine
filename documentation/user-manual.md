# Website user manual

This guide describes the inspected `simli-partner-frontend-redesign` prototype. Its source remains in the local project archive; the public repository currently contains documentation and images.

## Open the site

From the local project directory, run `npm ci` and `npm run dev`. Its script serves `http://localhost:3003`. Keep the terminal running. The current local configuration uses Groq cloud inference with `openai/gpt-oss-20b`; the conversation requires working network access and a server-side API configuration. Never put credentials in the browser or a public issue.

## Spin and enter

Press **Space** while the entry page has focus, or click the illustrated lever. The reels show three suit symbols. In the inspected source, a match is deliberately selected on 80% of spins; a mixed result displays “MIXED / PRESS SPACE TO TRY AGAIN.” The winning suit selects a fictional Nova mode:

| Matching reels | Mode |
| --- | --- |
| ♠ ♠ ♠ | Secure |
| ♦ ♦ ♦ | Anxious |
| ♣ ♣ ♣ | Avoidant |

This is a mapping of interface symbols to response prompts, not a test of the visitor's attachment style.

## Converse with Nova

Type into the message field and send with the arrow button or Enter. In a supported browser, grant microphone access, **hold Space to speak and release to send**, or click the microphone control to start and stop listening. The page shows interim recognized words so you can tell what it heard. The Pause reply and End conversation buttons are available in the active session.

The current path separates four functions: browser speech recognition; Groq cloud text inference; local Kokoro speech synthesis; and optional Simli lip-synced video/audio. Kokoro is a voice model, **not** a local conversational language model. If the avatar is unconfigured, a text interface can still be available.

## If something does not work

- **Page does not load:** confirm `npm run dev` is running and the terminal shows port 3003.
- **Space does not spin:** click outside text inputs, then try again; the entry page ignores Space while an input or button has focus.
- **Microphone does not hear you:** check browser support, permission and input device; typing remains available.
- **No reply:** check the server log, network and server-side Groq configuration without revealing keys.
- **No video or speech:** check Simli and Kokoro separately; a text response helps isolate the failure.

## Memory and privacy

The page can retain recent conversation turns while open and send them again as context. This is not durable memory across visits. Avoid entering sensitive personal information into a prototype. Before public testing, the team should explain the service data flows and any retention rules.
