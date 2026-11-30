![Final two-screen prototype: printed slot machine and Nova's video conversation](assets/final-two-screen.jpg)

*Final prototype, shown side by side: the slot-machine entry and the Nova conversation.*

# The Reassurance Machine

**Group 8 · The Reassurance Machine · 2026**

> **Research question:** How does AI shape users’ return for emotional reassurance, and who controls the continuity?

An interactive artwork in two scenes: a visitor spins a printed slot machine, then meets Nova, an AI companion whose conversational manner is selected by the reels. Chance seems to decide the encounter, while the code sets its odds, prompt, voice, available context and ending. The work asks who authors the feeling of an ongoing relationship.

| Encounter | Critical question |
| --- | --- |
| Three playing-card symbols spin; a match enters the conversation, a mixed result invites another spin. | Who decides when another attempt is possible? |
| One face speaks in three attachment-informed modes. | How can the same interface appear steady, anxious or distant? |
| Recent turns are passed back to a model. | What looks like memory, and who can interrupt it? |

The **80% match probability** is an authored per-spin setting in the inspected frontend, not an observed audience result. The three modes are fictional behaviours shaped by prompts, not diagnoses or separately trained models.

## The experience

```mermaid
flowchart LR
  A["Space or click lever"] --> B["Three reels"]
  B -->|matching suits| C["Secure, anxious or avoidant Nova"]
  B -->|mixed suits| A
  C --> D["Type or hold space to speak"]
  D --> E["Reply, voice and optional avatar"]
```

The design moves from a paper-like black-and-white machine with restrained red ink to a darker conversation scene. Sound accompanies the spin; the user's action triggers the transition. The same female-presenting avatar carries all three modes. [Follow the illustrated development journey](process-journey.md).

## Explore the archive

| Document | What it records |
| --- | --- |
| [Academic Research](research/academic-research.md) | How the question developed, five studies from the original presentation, theoretical lenses and research limits |
| [Process Journey](process-journey.md) | Ten decisions from early research to the final critical encounter |
| [Website Prototype Evolution](development/website-evolution.md) | Eight original interface screenshots with a version-specific technical comparison |

## Research and artistic context

Attachment theory provides a vocabulary for expectations of closeness; **perceived partner responsiveness** describes the sense that another party understands and responds to us. We translate those ideas into contrasting scripted behaviours, without claiming that a chatbot has an attachment style. The variable reel outcome makes uncertainty visible, while the prompt and bounded message context expose how a platform can construct continuity. Foucault's account of power is a critical lens on who defines the rules, rather than evidence of audience effects. See [research framing](research/research-question.md) and [references](research/references.md).

| Mode | Authored conversational tendency | Design tension |
| --- | --- | --- |
| Secure | Consistent, comparatively steady replies | Reassurance can feel dependable even when mediated by rules. |
| Anxious | Sensitivity to pauses and shifts in closeness | Ambiguity may invite interpretation and a further turn. |
| Avoidant | More distance and emphasis on independence | Withholding can also shape a visitor's response. |

## Technical system

```mermaid
flowchart TD
  A["Next.js / React: reels and conversation"] --> B["Next.js server route /api/partner"]
  B --> C["Groq cloud inference: openai/gpt-oss-20b"]
  C --> B
  B --> D["Kokoro local speech worker"]
  D --> E["16 kHz PCM to Simli avatar"]
  A --> F["Browser speech recognition"]
  F --> A
  E --> A
```

The inspected local configuration of `simli-partner-frontend-redesign` selects the Groq cloud endpoint and `openai/gpt-oss-20b` for conversational text. Ollama remains as an unused alternative branch in source; the current configuration does not use a local conversation model. This is a configuration check, not a captured network trace from every demonstration. Gemini Live code remains from a starter experiment but is not the final conversation component. Browser speech recognition shows interim words; Kokoro supplies generated speech and Simli receives audio for the face when configured. A text-only fallback exists. There is **no verified durable memory across visits**, physical button integration or controlled audience study. [Architecture](documentation/system-architecture.md) · [Model configuration](ai/model-and-configuration.md) · [Voice and avatar](voice-and-avatar/integration-notes.md).

## Development at a glance

Research into AI companionship and responsiveness → physical button and sensor concepts → local Ollama experiment → chatbot, 3D and digital-human tests → one Nova with three prompt modes → printed slot-machine identity → browser voice, Kokoro and Simli integration. The [process journey](process-journey.md) records what changed and why, including unsuccessful integrations.

## Run the inspected website

The prototype source is in [`source/`](source/), a Next.js app. From that folder, install dependencies with `npm ci`, copy `.env.example` to `.env.local` and fill in your own keys, then run `npm run dev` (the project has been viewed at `http://localhost:3003`). The conversation route reads `AI_PROVIDER`, `AI_BASE_URL`, `AI_MODEL` and `AI_API_KEY` (the inspected setup used Groq with `openai/gpt-oss-20b`); the avatar needs `SIMLI_API_KEY` and `SIMLI_KAI_FACE_ID`. The full voice/avatar route additionally needs the local voice worker in `source/voice-service`; text-only mode is available when Simli is unconfigured. See [website notes](website/README.md) before attempting a clean deployment. Never commit `.env.local` or any keys.

## Critical reflection

The piece stages an encounter whose unpredictability is designed. It cannot show whether actual visitors become dependent or return in real life. Persona scripts, the match probability and the amount of context passed to the model are choices made by the authors and the services they use. Future work would test this encounter with consent, document data handling, and consider a physical control and explicit interruption of conversational context.

**Read further:** [project statement](project-statement.md) · [academic research](research/academic-research.md) · [website evolution](development/website-evolution.md) · [research references](research/references.md) · [system architecture](documentation/system-architecture.md) · [user manual](documentation/user-manual.md)

## AI use and acknowledgements

The Group 8 team conducted the research, selected and interpreted the sources, and developed the artwork's question, concept and creative direction. ChatGPT and Gemini assisted with technical work, including coding, debugging and exploring implementation options. ChatGPT also assisted in editing this repository's documentation. The team reviewed the decisions and published materials; using these tools to write code does not mean ChatGPT or Gemini was the conversation model in a given prototype. [Version-specific model evidence](development/website-evolution.md) is documented separately.

We thank Goldsmiths, University of London, and the Critical Practice in Creative Technology course for the context in which this group project was developed. Third-party reference imagery and avatar services remain the work of their respective creators; inclusion here does not assert ownership.
