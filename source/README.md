# The Reassurance Machine — submission source

This is the final website source. The older experiments elsewhere in the group project folder are not needed to run this version.

## Structure

- `app/`: slot machine, conversation interface, styles, fonts, and API routes
- `lib/`: three attachment personas, reply prompts, server configuration, optional local voice and legacy Ollama adapter
- `public/sounds/`: slot machine audio
- `voice-service/`: Kokoro text-to-speech worker (model downloaded on first use)
- `media/`: assets retained for the included Simli components

The active page is `app/page.tsx`, which renders `app/Partner.tsx`. The three matching symbols select secure, anxious, or avoidant. The current cloud reply path uses a Groq compatible API (`AI_PROVIDER=cloud`); Simli handles the avatar, while Kokoro produces speech locally. Earlier Ollama and Gemini Live code remains as optional/inactive code paths and is not required for the normal cloud setup.

## Run locally

Requires Node.js 20.9+ and an internet connection for the model/remote services.

1. In this folder, run `npm ci` and `cd voice-service && npm ci && cd ..`.
2. Copy `.env.example` to `.env.local` and set `AI_API_KEY` and `SIMLI_API_KEY`. Keep `.env.local` private and out of submissions.
3. Run `npm run dev`, then open http://127.0.0.1:3003/.

If Simli is not configured, the site can still show text replies. The first speech request may take longer while Kokoro downloads its model. The source includes no API keys or installed dependencies.

For the cloud setup, use `AI_PROVIDER=cloud`. The example's `AI_MODEL` is a fallback; set it to the model actually available to your Groq account. The project requires your own service keys to demonstrate live AI and avatar responses.

## Physical lever

The slot machine is started by the Space key (or by clicking the on-screen lever). For installations, a physical lever is plugged into the computer as a keyboard-style input that sends the Space key. There is no lever-specific code in this project; the web app only listens for the Space key.

## How the slot machine decides

`app/SlotMachineEntry.tsx` picks a first symbol at random (spade, diamond or club). In about 80% of pulls the three reels match; otherwise they do not match and the visitor pulls again. A match opens a mode: spade = secure, diamond = anxious, club = avoidant. The 80% value is an authored setting, not a measured audience result.

## The three modes

`lib/personalities.ts` holds one shared Nova prompt plus one attachment-informed style per mode. The shared prompt tells the character to accept disagreement and departures, and not to demand exclusivity or use guilt to keep attention. The modes are fictional prompt-conditioned styles, not diagnoses. The model receives at most the last 40 messages (within a character budget) held in the browser for the life of the page; nothing is stored across visits.

## Fonts and third-party assets

This public copy uses the open-licence fonts Inter and Space Mono through `next/font/google`. Simli component assets in `media/` come from the Simli starter template; slot-machine audio is in `public/sounds/`.

## Data and privacy

Typed or spoken messages are sent to the configured model provider (Groq) to generate replies. Browser speech recognition may send audio to the browser vendor's speech service. The project does not store conversations. Use it with informed consent.
