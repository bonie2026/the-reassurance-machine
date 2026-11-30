# Website user manual

This guide describes the final prototype, whose source is in [`source/`](../source/).

## Open the site

You need Node.js 20.9 or later.

1. In `source/`, run `npm ci`, then `cd voice-service && npm ci && cd ..` for the local speech worker.
2. Copy `.env.example` to `.env.local` and add your own `AI_API_KEY` and `SIMLI_API_KEY`. Keep `AI_PROVIDER=cloud`.
3. Run `npm run dev` and open `http://127.0.0.1:3003`. Keep the terminal running.
4. For the installation, plug the physical lever into the computer. It behaves like a keyboard and sends the Space key.

The first spoken reply is slower because Kokoro downloads its speech model on first use. The current local configuration uses Groq cloud inference with `openai/gpt-oss-20b`; the conversation requires working network access and a server-side API configuration. Never put credentials in the browser or a public issue.

## Spin and enter

Pull the physical lever, press **Space** while the entry page has focus, or click the illustrated lever. The physical lever simply sends Space, so all three do the same thing. The reels show three suit symbols. In the inspected source, a match is deliberately selected on 80% of spins; a mixed result displays “MIXED / PRESS SPACE TO TRY AGAIN.” The winning suit selects a fictional Nova mode:

| Matching reels | Mode |
| --- | --- |
| ♠ ♠ ♠ | Secure |
| ♦ ♦ ♦ | Anxious |
| ♣ ♣ ♣ | Avoidant |

This is a mapping of interface symbols to response prompts, not a test of the visitor's attachment style.

## Converse with Nova

**Speak (the main mode).** Once Nova's face appears, **hold Space to speak and release Space to send**. While you hold it, the page shows the words it is recognising, so you can tell what it heard.

**First use: allow the microphone.** The first time you speak, the browser asks for microphone permission; choose **Allow**. If the prompt was dismissed or blocked, click **Enable microphone**, or allow the microphone in the site settings next to the address bar, then reload.

**Type instead.** Typing is hidden by default. Open the conversation panel with the **chat icon in the top-right corner**, write in the message field and send with the arrow button or Enter. The panel also shows the conversation history; close it to return to the face.

The **Pause reply** and **End conversation** buttons below the subtitles are available throughout the session.

The current path separates four functions: browser speech recognition; Groq cloud text inference; local Kokoro speech synthesis; and optional Simli lip-synced video/audio. Kokoro is a voice model, **not** a local conversational language model. If the avatar is unconfigured, a text interface can still be available.

## If something does not work

- **Page does not load:** confirm `npm run dev` is running and the terminal shows port 3003.
- **Space does not spin:** click outside text inputs, then try again; the entry page ignores Space while an input or button has focus.
- **Physical lever does nothing:** check that it is plugged in and that the browser window is in front and focused. Test with the keyboard Space key first; if that works, the problem is the lever connection.
- **Microphone does not hear you:** check that the browser has microphone permission (see "First use" above), that you are holding Space rather than tapping it, and that the right input device is selected. You can still type through the chat panel in the top-right corner.
- **No reply:** check the server log, network and server-side Groq configuration without revealing keys.
- **No video or speech:** check Simli and Kokoro separately; a text response helps isolate the failure.

## Memory and privacy

The page can retain recent conversation turns while open and send them again as context. This is not durable memory across visits. Avoid entering sensitive personal information into a prototype. Before public testing, the team should explain the service data flows and any retention rules.
