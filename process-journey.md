# Process Journey — The Reassurance Machine

Group 8 · Critical Practice in Creative Technology · Goldsmiths · November 2026

## Research question and method

**How does AI shape users’ return for emotional reassurance, and who controls the continuity?**

This is a critical, exploratory artwork. Its slot machine makes uncertain response and the wish to try again tangible; it does not measure addiction, diagnose attachment styles, or prove that a particular interface causes dependency. This account combines dated project notes and the source folders in the Group 8 workspace. Folder names describe experiments, not necessarily successive production releases. The final prototype described below is the locally run `simli-partner-frontend-redesign` implementation; whether every external service worked during a public demonstration cannot be established from source alone.

## 1. Research before the machine (9–21 November)

The starting question concerned an AI companion's simulated memory: how might remembered details and apparently responsive language encourage someone to return, and who can preserve or interrupt that apparent relationship? The research board considered self-disclosure and perceived partner responsiveness, longitudinal accounts of chatbot relationships, companion updates and loss, temporal continuity, emotional capitalism, and Foucault's discussion of power and surveillance. These are lenses for asking questions, not experimental validation of our installation.

Early sketches asked how a companion might establish rapport through icebreakers, everyday conversation, and contextual follow-up. We then shifted the focus from whether an AI seems human to the conditions designers control: response style, remembered context, availability, and the interface that invites another turn. The final question broadened the earlier emphasis on memory to include uncertainty, emotional reassurance, and the competing control of visitor and system.

The three attachment-inspired modes—**secure, anxious, avoidant**—are fictional response scenarios assigned to Nova, never classifications of visitors. The current prompts explicitly tell Nova not to invent shared memories or claim real human feelings. The prototype passes recent messages as context within a session; it does not demonstrate durable, cross-session memory or an actual memory-loss experiment.

## 2. Turning the question into interaction (16–24 November)

Concept proposals included a physical button attached to a screen, a slot-machine action, and a sensor-based alternative. A button would let an audience member initiate an encounter directly; the slot machine gave the repeated action a recognizable visual form. A separate ESP32 or Arduino input was discussed as a future way to activate the website wirelessly. The inspected final frontend listens for the **space bar** and also offers a clickable lever; no hardware input is present in that frontend.

At the 24 November handoff, the website and installation concept were still apart: an earlier site could converse with two Nova presentations, but had neither a slot entry nor three attachment modes. The handoff report describes variable response and memory interruption as design ambitions. Those should not be mistaken for implemented features.

## 3. Early conversation and avatar prototypes

The workspace preserves several routes explored before the final two-screen interface:

| Folder | What it tested | Why the direction changed |
| --- | --- | --- |
| `digital-human/` | Local Node site with a procedural Three.js robot, text chat, browser speech recognition and device speech synthesis. Without configured inference it identifies a preset demonstration. | A generated robot and approximate talking animation did not provide the desired human-faced encounter. |
| `realistic-redesign/` | Realistic 3D-avatar experiment with local GLB models, Three.js loader code, and attribution. | Another test of presence and visual credibility before using a streamed face. |
| `dream-redesign/` | An illustrated, surreal character and paper-like chat layout with voice and local UI preferences. | Tested a more expressive image language, but the later installation needed the slot action as its first scene. |
| `partner-redesign/` | A clearer two-panel conversational design with text, browser microphone recognition, and avatar artwork. | Continued interface and voice exploration before the more immersive full-screen conversation. |
| `duix-partner/` | A separate Duix SDK experiment for a human video avatar and service-hosted speech/model configuration. | This route required a distinct hosted session and account setup; its README says it did not inherit the earlier Groq configuration. It was not the final frontend. |
| `simli-partner/` | A Simli/Gemini starter adapted for conversational partner experiments. | Its video stream and later server-side text/voice pipeline became the basis of the frontend redesign. |

Early character writing included female and male Nova variants, with separate histories in the earlier handoff description. The final interface removes gender selection: one visible female Nova face carries all three attachment-inspired modes. Some older `kai`/male code and starter files remain in the tree; their presence does not imply that visitors can choose a male character in the final UI. A proposed replacement face called Kate was discussed, but the inspected code only establishes a configurable Simli face, not proof that a particular replacement image was successfully deployed.

## 4. Model and voice experiments (23–30 November)

Ollama with a local Qwen-class 4B model was investigated to avoid dependence on a paid hosted text service. The project notes record a local installation but difficulty connecting the website to the local service on port 3002. Hosted OpenAI-compatible inference, especially Groq, was then explored. This was an integration problem, not evidence that local inference itself failed. The current `lib/ollama.ts` and `app/api/partner/route.ts` retain both routes: **Ollama is the code's default provider**, and a configured cloud branch uses an OpenAI-compatible chat-completions endpoint (defaulting to Groq) and a configurable model. Thus the actual provider of a running demonstration depends on server configuration; it cannot be inferred from the page alone.

The Simli starter also contains a **Gemini Live** component and token route. Its inherited README describes Gemini speech, while the later `VOICE.md` describes Groq text replies, local Kokoro speech, and Simli video. These documents reflect different stages. The final `Partner.tsx` imports the server-backed `/api/partner` conversation path, not the standalone `SimliGemini` component. Kokoro's local ONNX model generates speech; audio is converted to 16 kHz PCM for Simli lip-synced video. If Simli is not configured, `partner-config` selects a text-chat fallback. Browser speech recognition transcribes microphone input and shows an interim transcript; text typing remains available. These features depend on browser and service availability and should be tested in the exhibition environment.

## 5. Visual and interaction iterations (24–30 November)

The interface moved from a conventional chat layout toward tactile, black-and-white printed slot artwork, paper grain, sparse red accents, and a darker conversation scene. The team's notes describe linocut or screenprint references and a critical, zine-like tone. The first screen became a two-dimensional illustrated machine rather than a Three.js mechanical lever. Ambient playing-card symbols drift behind it; two audio files provide reel and transition sounds. A paper-turn transition connects entry and conversation, replacing an earlier zoom-like change.

Visible combinations initially discussed as **111/222/333** became matching playing-card symbols. The code maps three matching reel indices to secure, anxious, and avoidant respectively. A mixed result asks the visitor to spin again. `SlotMachineEntry.tsx` chooses a matching triple on 80% of spins and deliberately chooses a different second symbol on 20%; therefore the 80% figure is a design probability per spin, not a measured user outcome. This behavior was revised from earlier proposals around 70%. The outcome is random on each spin, while the machine's matching probability and persona mapping are authored rules.

On the second screen the same Nova face responds through different system prompts. The visitor can type, click the microphone, or **hold space to record and release to send**. Interim recognized words and a listening state address an earlier ambiguity: visitors could not tell whether the microphone had captured anything. The conversation panel shows the current transcript, and controls pause a reply or end the session. Persona-specific conversation histories are held in browser memory during the page lifetime, with recent messages sent as context. The prompts contain example tones and selected trigger phrases for anxious and avoidant scenarios; these are authored behavior cues, not a trained attachment classifier.

## 6. Architecture of the inspected final frontend

```mermaid
flowchart TD
  A["Space or lever: 3 reels"] --> B["Match: choose one of 3 personas"]
  B --> C["Nova conversation UI"]
  C --> D["Browser recognition or typed text"]
  D --> E["Next.js /api/partner"]
  E --> F["Ollama or configured cloud chat model"]
  F --> G["Local Kokoro voice"]
  G --> H["Simli avatar video and audio"]
```

The frontend is Next.js/React. The route keeps model requests and service configuration on the server. Its chat branch includes a bounded recent-message context and can stream partial replies and voice chunks; the client feeds the resulting PCM to Simli. A separate Simli token route establishes the video session. When avatar service configuration is absent, the frontend starts a text-only conversation. Session routes have production access checks in the source; this is a local prototype, not evidence of a deployed multi-user service.

The final asset trail includes `references/slot-machine-reference.gif`, `public/sounds/reels-spin.mp3`, `public/sounds/slot-stop.mp3`, print-like CSS/SVG drawing, font files, and local Kokoro model files. Earlier visual experiments include SVG/Three.js scenes and GLB avatar assets. These are development materials, not a claim that every asset appears in the final page.

## 7. What remains unresolved

The inspected frontend contains no completed physical-button integration, long-term memory database, controlled participant study, or programmed memory erasure. A random persona and in-session conversational context can *suggest* continuity, but they cannot establish how real users feel or why they return. Documentation and source also preserve multiple provider paths, so the exact model used in a given demo requires checking that running server's configuration without publishing its secrets.

The journey from research to prototype is therefore a series of deliberate translations: perceived responsiveness became authored persona prompts; uncertainty became a weighted reel outcome; continuity became a bounded conversation history; and platform control became visible in the code that chooses, stores, voices, and ends each encounter. A later evaluation should explain the fictional AI character to participants, seek consent for any study, allow easy exit, and decide explicitly how conversation data is handled.

## Source trail

- Local project handoff report, `group8_presentation_handoff_report.md` (24 November snapshot; some features subsequently implemented).
- Prototype folders listed above, especially `simli-partner-frontend-redesign/app/SlotMachineEntry.tsx`, `app/Partner.tsx`, `app/api/partner/route.ts`, `lib/personalities.ts`, `lib/ollama.ts`, `lib/local-voice.ts`, `VOICE.md`, and `OLLAMA.md`.
- Dated design discussions and presentation notes, 9–30 November 2026. Some research references in the handoff remain to be checked against the original publications before using exact empirical claims.

No configuration files, credentials, conversation transcripts, or private participant information are reproduced here.
