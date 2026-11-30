# Website prototype evolution — eight interfaces

**The Reassurance Machine · Group 8**

These eight original screenshots come from the local project's numbered `Interface /` folders. Their order is the group's visual development sequence. A screenshot documents what the interface looked like; it does not prove that every service was connected at the moment of capture. “Creator recollection,” “source verified,” and “unconfirmed” are used deliberately below.

[Academic research](../research/academic-research.md) · [Process journey](../process-journey.md) · [System architecture](../documentation/system-architecture.md)

```mermaid
flowchart TD
  A["01–03 · Can we converse?"] --> B["04–05 · Can AI seem embodied?"]
  B --> C["06 · Can characters feel distinct?"]
  C --> D["07–08 · Who controls the encounter?"]
```

## V01 — The basic chatbox

![V01: minimal white chatbox with Chinese and English dialogue](../assets/prototypes/v01-chatbox.jpg)

*18 November screenshot: a text exchange before a designed companion identity emerged.*

**Attempt.** Test whether a visitor could converse with an AI through a simple interface, using [AI-LOVer](https://github.com/sunyujia0816/AI-LOVer) as a reference (creator record). **What changed.** The basic exchange established the question of conversation but offered little artistic identity or visible account of how a relationship is shaped. We moved toward giving the conversational system a body. **Technical boundary.** The screenshot and local archive do not verify which inference model served this particular version.

## V02 — The green robot

![V02: green robot alongside conversation controls](../assets/prototypes/v02-green-robot.jpg)

*20 November screenshot: a friendly character makes the encounter more legible, while the visible demonstration state was not connected to live AI.*

**Attempt.** ChatGPT-assisted development of a robot and conversation UI. The local `digital-human/` tree contains a procedural Three.js avatar experiment, but the image alone does not establish which exact code revision produced this frame. **What failed.** The cartoon-like assistant felt close to familiar companion products and the voice conversation was not reliably integrated at that point. The next question was whether a more expressive visual world could change the character of the encounter.

## V03 — The stylised companion

![V03: warm red and orange illustrated character and chat panel](../assets/prototypes/v03-stylised-companion.jpg)

*20 November screenshot: an illustrated, psychologically charged interface.*

**Attempt.** Explore a warm surreal style, with *Paprika* (2006) named by the creator as a visual reference. The `dream-redesign/` experiment explored an illustrated character and paper-like conversation layout. **What worked.** It made the site feel authored. **What changed.** A vivid drawing alone could not make the dynamics of apparent closeness and return legible, so the team tested a more human-like digital body.

## V04 — The open-source 3D human

![V04: realistic female 3D model in a light purple interface](../assets/prototypes/v04-3d-human.jpg)

*20 November screenshot: a locally rendered 3D figure and an earlier gender-selection direction.*

**Attempt.** Use Three.js and local GLB human models to connect a visible figure to conversation. The local `digital-human/` code and `ATTRIBUTION.md` identify Avaturn and Avatar SDK example GLB files, a GLTF loader, and audio-amplitude-driven mouth motion rather than phoneme-accurate lip sync. Its server provides browser recognition, a macOS `/usr/bin/say` voice route, and a configurable OpenAI-compatible chat endpoint that defaults to **DeepSeek** in the inspected code. **What failed.** Facial motion and speech still felt awkward; the creator also recalls Groq during development, but that specific screenshot's runtime endpoint is not established. The team turned to hosted digital-human systems.

## V05 — The commercial digital-human experiment

![V05: video-based female digital human with speech interface](../assets/prototypes/v05-duix-digital-human.jpg)

*20 November screenshot: moving video face and a more direct speech encounter.*

**Attempt.** Test an existing digital-human service rather than build all facial animation locally. The inspected `duix-partner/` source uses the **Duix H5 SDK** and a service-hosted conversation ID. Its own README says its model, recognition and voice are configured in Duix and that it did **not** automatically inherit the earlier Groq settings. The creator recalls testing another service as well, but the archive does not securely identify a second platform for this stage. **What changed.** Reported accent and fluency issues, limited trial time and feedback that the page felt corporate pushed the team to rethink both provider and visual identity. A screenshot alone cannot verify the quality of a live session.

## V06 — Personality-driven digital humans

![V06: Sofia and Kai shown side by side in the earlier interface](../assets/prototypes/v06-dual-character.jpg)

*Composite from the local `Interface /06/` folder: two earlier character presentations, Sofia and Kai. A visible Duix label is part of the evidence.*

**Attempt.** Move beyond visual realism by writing contradictory fictional characters. The creator describes a male Nova influenced by Dickie Greenleaf in *The Talented Mr. Ripley* and a female Nova influenced by Sophie in *Sophie's Choice*. Those are artistic inspirations, not diagnoses or claims of equivalence. A later `simli-partner/` branch investigates Simli, but **this screenshot is Duix-branded**. It cannot be labelled proof of a live Groq–Simli combination. **What changed.** Different personalities made the encounter less generic, yet choosing between two chat characters still left the slot metaphor disconnected from the conversation.

## V07 — Introducing the slot machine

![V07: red casino-style slot entry beside the human-avatar conversation](../assets/prototypes/v07-red-slot-machine.jpg)

*Composite from `Interface /07/`: the machine becomes an entry condition rather than a decorative motif.*

**Attempt.** Bring the physical installation idea into the website. A reel result would assign one of three fictional modes—secure, anxious, avoidant—to a single visible Nova instead of offering a gender choice. The modes are system prompts, not three fine-tuned models. The group also tested how far a persona could be sharp or contradictory within practical model constraints. **What changed.** The saturated red machine made randomness visible but felt too literal for the intended printed, critical-art atmosphere. The exact AI endpoint active in this screenshot is unconfirmed; later source supports a configurable cloud route and Simli avatar path.

## V08 — The Reassurance Machine

![V08: final print-style slot-machine entry and one video-based Nova](../assets/prototypes/v08-final-interface.jpg)

*Final two-screen composition: black ink on paper, playing-card suits, and one face carrying three prompt modes.*

**Attempt.** Give the encounter a coherent artistic form: pull the physical lever, press space or click the on-screen lever to spin, enter after a matching result, and speak or type to Nova. The final source ([`source/`](../source/)) sets an **80% per-spin match branch**; a mismatch asks for another attempt. The conversation component uses browser speech recognition with interim transcript feedback; the inspected local configuration selects Groq cloud inference with `openai/gpt-oss-20b`. An unused Ollama fallback remains in source. Kokoro generates local speech for Simli's audio/video path when configured. **Limit.** The source has no durable cross-visit memory. The physical lever is plugged in as a keyboard-style input that sends Space, so it needs no lever-specific code. For what the configuration check does and does not show, see [model configuration](../ai/model-and-configuration.md).

## Technical comparison

This table separates a saved code path from what was demonstrably running in each screenshot. “Not verified” is an evidence limit, not a claim that a feature never existed.

| Version | Frontend / concept | Text inference | Avatar | Voice input | Voice output | Limitation and next move |
| --- | --- | --- | --- | --- | --- | --- |
| V01 | Basic white chatbox; AI-LOVer reference | Model unverified | None shown | Text shown | None verified | Functional exchange, little project identity |
| V02 | Robot and chat; ChatGPT-assisted development | Screenshot shows demo state, live model unverified | Green robot; exact screenshot code revision uncertain | Voice not reliably integrated | Unverified | Familiar assistant aesthetic → illustration |
| V03 | Illustrated web interface; `dream-redesign/` direction | Configurable local prototype, exact runtime unverified | Drawn character | Browser microphone explored | System speech explored | Expressive image, weak relational structure → human face |
| V04 | Local Node web app, Three.js and GLB models | Source default DeepSeek `deepseek-chat`, overridable; creator recalls Groq in wider development | Avaturn / Avatar SDK sample GLBs | Browser SpeechRecognition | macOS `say` plus browser synthesis routes | Rough lip sync → hosted face |
| V05 | Duix SDK web client and local Node server | Duix service-side configuration; **Groq not established** | Duix video session | Duix session recognition | Duix session voice | Trial and aesthetic limits → character design |
| V06 | Two-character conversation UI | Screenshot-specific model unverified | Duix-branded Sofia/Kai screenshot; separate Simli experiments followed | Microphone control shown; provider for pictured session unverified | Device voices and streamed-service experiments existed in adjacent source, pictured route unverified | Persona differentiation, but conventional chat → slot |
| V07 | Red slot entry plus digital human | Creator reports Groq; pictured runtime unverified | Video avatar; precise screenshot session unverified | Voice and text explored | Service or system voice varies by revision | Literal casino styling → printed identity |
| V08 | Next.js/React final two-screen source | Local configuration: Groq cloud, `openai/gpt-oss-20b`; unused Ollama code branch | Simli when configured, text fallback | Browser SpeechRecognition with interim words | Kokoro local TTS to Simli | Physical lever sends Space; no durable memory or audience study |

### Voice transition, stated precisely

The 3D and earlier partner source experimented with the browser's `speechSynthesis` and named device voices; the local 3D server also invokes macOS `say` to generate WAV. These routes depend on the machine and browser. The Duix SDK instead manages a service-side voice session. The final inspected frontend separates browser transcription, server-side LLM inference, local Kokoro speech generation and Simli lip-synced video. **Simli is an avatar service, Groq is an inference provider, and ChatGPT-assisted coding is not evidence that the site called ChatGPT as its model.**

### The shift from V07 to V08

| Red casino prototype | Printed final interface |
| --- | --- |
| Saturated red machine and dark framing | Black ink, paper tone and restrained accents |
| Slot and video as a conspicuous pairing | One two-scene encounter with a paper-like transition |
| The casino image announced chance | Matching suits and weighted code expose authored chance |
| Character options still in flux | One Nova face; three prompt-conditioned modes |

## Evidence and permissions

The screenshots are original records of Group 8 interfaces, compressed for web display. Some depicted avatar models and service faces are third-party technology; their presence in documentation does not transfer rights to the underlying models. We have not uploaded model binaries, fonts, participant recordings or API configuration. See the [process journey](../process-journey.md) for the decisions between these screens and the [research archive](../research/academic-research.md) for the theoretical arguments.
