# Process journey

**Group 8 · Goldsmiths · November 2026**  
**Question:** How does AI shape users’ return for emotional reassurance, and who controls the continuity?

This chronology is drawn from the dated local research archive, handoff report, prototype folders and inspected final source. A screenshot records a design state, not a tested audience outcome. The [technical architecture](documentation/system-architecture.md) documents the final inspected path.

## Stage 01 — Initial research

**Investigating:** AI companionship, simulated memory, self-disclosure and perceived responsiveness. **Attempt:** a literature and reference board alongside questions about icebreakers, everyday conversation and follow-up. **Result:** the initial focus on whether a companion remembers felt too narrow to explain why someone might return. **Decision:** examine the conditions under which continuity *appears* possible. This moves the research question from personality alone to the design of an encounter.

![Research moodboard assembled from slot, zine, character and digital-human references](assets/research-board.jpg)

*Group 8 research board. These are third-party visual references collected during development, not original interface screens; their source credits and reuse permissions should be established before using individual images outside this contextual board.*

## Stage 02 — Research question development

The first formulation asked how simulated memory shapes return for reassurance. Discussion of trust, uncertainty and the fragile control of a relationship broadened it to the published question above. Attachment vocabulary offered three contrasting fictional scenarios, but there was no basis to classify participants or claim psychological effects. The three modes became properties of Nova's prompts.

## Stage 03 — Concept and installation exploration

A physical button, slot-machine action and sensor-driven encounter were considered. The slot made repeated attempts and uneven outcomes legible at a glance. A separate ESP32/Arduino trigger was discussed, but no hardware connection is present in the inspected final frontend. The working interface uses a clickable lever and space bar: a practical route to test the central interaction before building a physical enclosure.

## Stage 04 — Local AI model experiments

The team installed Ollama and investigated a Qwen-class 4B model to run inference locally. The website connection through an earlier local port proved unreliable during development; this is an integration difficulty, not evidence that local models cannot work. A hosted OpenAI-compatible path, often configured through Groq, provided another route. The final server preserves both: **Ollama is the source default; environment settings can select the cloud path**. The exact model in any live demonstration cannot be inferred from source defaults.

## Stage 05 — Early digital-human prototypes

The eight numbered folders in the local `Interface /` archive provide a clearer visual sequence than the source folder names alone. Each is a design snapshot, not necessarily a separate release. The screenshots below show how the group moved from a basic text exchange toward a character with a face, voice and a staged entrance.

| Interface | What the screenshot shows | What it taught us |
| --- | --- | --- |
| 01 · Chatbox | A plain text conversation. | Conversational content worked as a starting point, but did not make the system's control of the encounter visible. |
| 02 · Robot | A friendly illustrated robot beside chat. | A character made the exchange more legible, yet its visual language suggested a generic assistant. |
| 03 · Illustration | A stylised character and warm interface. | Persona and graphic identity could be designed together. |
| 04 · 3D model | A rendered human figure in a conversational page. | A more human face changed the apparent intimacy, while local modelling and animation remained a separate production challenge. |
| 05 · Video avatar | A human video face with input controls. | Video-based presence offered facial movement beyond a static 3D model. |
| 06 · Conversation layout | A larger video/character view with a dialogue panel. | The interface could put the face at the centre while keeping typed and spoken interaction visible. |
| 07 · Slot integration | Casino-inspired entry and dialogue experiments. | The arrival itself became an authored event: the visitor had to spin before speaking. |
| 08 · Printed final | Black-and-white reels and one female-presenting Nova face. | One face with three prompt modes made the system's variable behaviour the focus. |

### Eight interface snapshots

| 01 · Text chat | 02 · Robot |
| --- | --- |
| ![Early plain chatbox interface](assets/interface-01-chatbox.jpg) | ![Robot companion interface](assets/interface-02-robot.jpg) |
| 03 · Illustrated character | 04 · 3D character |
| ![Illustrated character and chat interface](assets/interface-03-illustration.jpg) | ![Rendered 3D human character interface](assets/interface-04-3d-avatar.jpg) |
| 05 · Video face | 06 · Expanded conversation |
| ![Video-based digital-human experiment](assets/interface-05-video-avatar.jpg) | ![Video and conversation interface experiment](assets/interface-06-conversation.jpg) |
| 07 · Casino entry | 08 · Final printed entry and Nova |
| ![Red slot-machine iteration](assets/interface-07-slot.jpg) | ![Final print-style entry and Nova conversation](assets/final-two-screen.jpg) |

The source folders supply technical detail behind those screens. `digital-human/` used a procedural Three.js robot; `realistic-redesign/` tested GLB models; `dream-redesign/` and `partner-redesign/` explored illustrated and conventional conversation layouts. Earlier voice experiments used the browser's `speechSynthesis` API and selectable system voices, including familiar macOS voice names where available. Those voices depended on the visitor's device and browser. `duix-partner/` explored a separately hosted, video-streamed digital human through its SDK; it did not inherit the final Groq/Ollama route. `simli-partner/` then supplied the streamed avatar route adapted into the final two-screen frontend. This sequence explains the move from text, through locally rendered figures and device speech, to an externally streamed face with a separate model and voice pipeline. It does not imply every provider was simultaneously active in the final build.

## Stage 06 — Character and persona development

Earlier writing gave female and male Nova variants separate personalities and histories. The later design uses one visible female-presenting Nova with **secure, anxious and avoidant** prompt modes. This change directs attention from choosing a character's gender to noticing how the same apparent person changes behaviour. Trigger phrases and example tones are authored cues, not training data or an attachment classifier. The prompts avoid claiming real feelings or invented shared memories.

## Stage 07 — Visual identity and interface redesign

A conventional light chat view gave way to a black-and-white, print-like slot machine, restrained red accents, drifting playing-card symbols and a darker conversation scene. Design discussions moved from numeric triples (111/222/333) to matching suits. A paper-turn transition replaced a zoom-like scene change. Matching odds were revised from an earlier 70% proposal to `Math.random() < 0.8` in `SlotMachineEntry.tsx`: 80% of spins deliberately match; the other branch deliberately mismatches. The visible chance is thus governed by an authored rule.

## Stage 08 — Voice and avatar integration

The Simli/Gemini starter included a Gemini Live route. The final inspected `Partner.tsx` instead calls the server-backed `/api/partner` text route, uses browser speech recognition for input and local Kokoro for speech output. Speech is converted to PCM for Simli's lip-synced face when the service is configured; text-only fallback remains available. Holding space records and releasing sends, with interim recognized words visible. This addressed a concrete interface problem: without feedback, a visitor could not tell whether the microphone had heard them. A proposed Kate face cannot be confirmed from a named source asset or runtime capture.

The final pipeline replaced device-dependent speech output with locally generated Kokoro audio fed to Simli for the avatar. This keeps text inference, speech synthesis and video presentation distinct. The exact face and model used in a demonstration still depend on service configuration.

## Stage 09 — Final prototype

```mermaid
flowchart LR
  A["Spin"] --> B{"Match?"}
  B -->|No| A
  B -->|Yes| C["One of three Nova modes"]
  C --> D["Text or voice turn"]
  D --> E["Prompt + up to 40 recent messages"]
  E --> F["Model reply; optional speech/avatar"]
```

The final two-scene source is in the local `simli-partner-frontend-redesign` folder. The same face carries different prompt-conditioned responses. Histories are held during the browser page lifetime; no durable cross-session memory store was found. We could not capture a clean current-site screenshot in this environment because the development server could not bind to port 3003. The final source is not yet in this public repository, so these claims are traceable to the inspected local code rather than a reproducible checkout here.

## Stage 10 — Critical reflection and future development

The project translates perceived responsiveness into prompt design, uncertainty into a weighted reel, and continuity into bounded recent context. It does **not** demonstrate attachment or prove that people return. The visitor can initiate and end an encounter; the application and its providers control the prompt, probability, context window, available voice and session. Future iterations could connect the physical button, stage a deliberate interruption of context, document service data handling and evaluate audience interpretation with consent. Any third-party imagery, avatar assets, fonts or recordings require publication permission before inclusion in this public portfolio.

## Source trail

- Local `Research/` archive and November screenshots; Group 8 handoff report.
- Local prototype folders named above; `simli-partner-frontend-redesign/app/SlotMachineEntry.tsx`, `app/Partner.tsx`, `app/api/partner/route.ts`, `lib/personalities.ts`, `lib/ollama.ts`, `lib/local-voice.ts` and `voice-service/worker.mjs`.
- [Research bibliography](research/references.md). Interpretive links between theory and interface are arguments made by the group, not empirical findings of this artwork.
