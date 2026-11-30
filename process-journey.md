# Process journey — from question to encounter

**The Reassurance Machine · Group 8 · November 2026**  
**Research question:** How does AI shape users’ return for emotional reassurance, and who controls the continuity?

This is a chronology of making and reconsidering, drawn from the Group 8 research presentation, the 24 November handoff report, dated screenshots and local source folders. A screenshot records an interface state; it does not confirm that every API was live. [Academic research](research/academic-research.md) develops the theory and five presentation studies. [Website prototype evolution](development/website-evolution.md) gives the eight full-size interface screenshots and source-checked comparison.

## 01 — Initial research: what makes a response feel personal?

**Question.** Why might someone seek another response from an AI companion? The earliest work looked at icebreakers, disclosure, simulated memory and the feeling of being remembered. The 21-page `critical pre1.pdf` presentation asked about emotional reassurance, interrupted continuity and control over an AI companion relationship.

**Attempt and outcome.** We gathered research on longitudinal chatbot use, changes to companion platforms and users' mixed feelings about artificial empathy. The image below records visual references, while the [academic archive](research/academic-research.md) identifies the five papers actually shown in the presentation. We learned that “remembering” alone could not account for trust, waiting or an unsettling response. That moved the project toward *the conditions of return*.

![Group 8's research board of slot-machine, zine and digital-human references](assets/research-board.jpg)

*Research board assembled from third-party references; the images are contextual research material, not original interface work. Individual source credits and reuse permissions remain to be established.*

## 02 — Research question development: from memory to control

**Question.** Does a sense of continuity depend only on what a chatbot recalls? The early question centred on simulated memory. The later wording—“How does AI shape users’ return for emotional reassurance, and who controls the continuity?”—also makes room for uncertainty, intermittent response and unequal agency.

**Change of direction.** We treated reassurance as a question rather than a promised benefit. A return might be associated with familiarity or perceived responsiveness; it might also involve ambivalence. The group did not measure these motives in its own audience. This shift required an artwork in which the system's rules could be *encountered*, not only explained on a slide.

## 03 — Installation concepts: giving repetition a physical form

**Question.** How could a visitor feel the difference between initiating an encounter and controlling its outcome? A physical button and screen, a slot-machine action, and a sensor-based alternative were considered in the 16–24 November concept records.

**Attempt and constraint.** The slot gave another try a recognizable gesture and made chance visible. An ESP32 or Arduino button was discussed. The installation instead uses a physical lever plugged into the computer as a keyboard-style input that sends the Space key, so the web app needs no lever-specific code. The space bar and a clickable on-screen lever do the same thing in the web prototype. We retained the slot because it exposes the designed invitation to repeat; we do not claim that the artwork reproduces gambling behaviour.

![Earlier printed slot-machine concept, before the final suit-symbol interface](assets/early-slot-sketch.jpg)

*An early 24 November machine image from the local archive. Its numerals and imagery were later revised.*

## 04 — Local AI experiments: who runs the conversation?

**Question.** Could the character run locally without a hosted inference service? We installed Ollama and explored a Qwen-class 4B model. The project record describes difficulty connecting the earlier website to the local service around port 3002. That was an integration obstacle, not proof that local inference itself was impossible.

**Change of direction.** We explored a hosted OpenAI-compatible endpoint, often described in team notes as Groq. The final source retains an Ollama fallback, but the inspected local configuration selects Groq cloud inference with `openai/gpt-oss-20b`. The local conversation model was an earlier experiment, not part of this configured final route. The choice of provider became another example of control over availability and continuity.

## 05 — Digital humans and early websites: a body is not yet a relationship

**Question.** How much does the visible body change a text exchange? The eight numbered interface records start with a white chatbox, then a green robot, a surreal illustrated character, a locally rendered human model and a video face. Their full-size images, captions and technical comparison are in [Website Prototype Evolution](development/website-evolution.md).

**Experiments.** The plain chatbox checked basic conversation but had little character. A green robot offered friendliness, yet its captured demo was not connected to live AI and its cartoon style resembled familiar assistants. A *Paprika*-influenced illustration gave the interface a distinctive atmosphere. The local Three.js/GLB human model sought intimacy through realism; its mouth motion was approximate and its source's default inference endpoint was DeepSeek, despite the group's broader Groq experiments. A Duix SDK experiment supplied a service-hosted video session but had trial and voice limitations. The technical lesson was that a realistic face does not itself reveal who sets the terms of an encounter.

![Locally rendered human-avatar experiment](assets/prototypes/v04-3d-human.jpg)

*V04, a 3D body in a light purple interface. The image documents appearance; see the evolution page for model and voice qualifications.*

## 06 — Character and persona: what changes when the face stays the same?

**Question.** Could an AI character seem contradictory rather than invariably agreeable? The group wrote female and male Nova variants, later shown in a two-character Sofia/Kai interface. Film characters inspired aspects of this writing, as creative references rather than diagnoses. The screenshot's **Duix label** is evidence of that interface's branding; it cannot verify a Groq–Simli runtime.

**Limitation and decision.** Distinct characters made the responses more varied, but a conventional gender choice directed attention to two faces rather than to the system's ability to alter a relationship. We removed that choice and kept one female-presenting Nova face. Three attachment-informed fictional prompt modes—secure, anxious and avoidant—could then vary its response style. No participant is classified, and no separate model is trained for each mode.

![Earlier two-character interface with Sofia and Kai](assets/prototypes/v06-dual-character.jpg)

*V06 shows the personality experiment before a single Nova carried all three prompt modes.*

## 07 — Slot and interface redesign: making the rules visible

**Question.** Could the installation concept structure the visitor's first action? The red casino-style V07 joined a slot entry to the video conversation. It made chance immediately legible, but the graphic treatment felt too literal and commercial for a critical artwork.

**Iteration.** Numerals such as 111/222/333 became playing-card suits. The final two-dimensional machine uses paper tone, black printed marks and restrained accents. A paper-turn transition replaces a zoom-like shift. In the inspected `SlotMachineEntry.tsx`, `Math.random() < 0.8` chooses a matching triple; the other branch forces a mismatch and asks for another spin. This is an **authored probability per spin**, not a user-study finding. The visitor activates the machine, while its code decides the available outcomes.

![Red slot-machine and digital-human iteration](assets/prototypes/v07-red-slot-machine.jpg)

*V07 put the machine before the conversation. The later print-like redesign changed how that rule felt.*

## 08 — Voice and avatar integration: separating four systems

**Question.** Would hearing and seeing Nova intensify the sense of responsiveness? Early source tried browser `speechSynthesis` and device voices. The local 3D server also used macOS `say` to make WAV speech. Duix provided a distinct service-side session. A Simli/Gemini starter was then adapted; its inherited Gemini component remains in the tree, but the final inspected `Partner.tsx` calls `/api/partner` instead.

**Iteration and result.** The final route separates browser speech recognition, text inference, local Kokoro speech and Simli lip-synced video when configured. Holding space and releasing sends a spoken message; interim recognized words help a visitor see whether anything was heard. A text fallback exists if Simli is unavailable. The inspected local text-model setting is `openai/gpt-oss-20b` through Groq. The face used in any exhibition session and successful remote requests still require runtime evidence. Voice made the encounter more immediate, and exposed another dependency: the apparent presence relies on a chain of services that can fail or change.

## 09 — Final prototype: a designed uncertainty

![Final two-screen slot entry and Nova conversation](assets/prototypes/v08-final-interface.jpg)

*V08: the same visible Nova is reached through a weighted reel result; its conversation style comes from one of three authored prompts.*

The final source, published in [`source/`](source/), implements a two-scene Next.js/React prototype. A matching reel selects secure, anxious or avoidant Nova; a mismatch invites another spin. A visitor can type or use supported browser voice input. The server sends a system prompt and up to 40 recent messages to the selected inference path. Browser-held histories provide continuity during the page lifetime. In the installation the reels are started by a physical lever that sends the Space key. **There is no verified durable memory across visits**, programmed memory erasure or controlled participant study. The [system architecture](documentation/system-architecture.md) covers the source path in detail.

```mermaid
flowchart LR
  A["Spin"] --> B{"Matching suits?"}
  B -->|No| A
  B -->|Yes| C["One Nova, three prompt modes"]
  C --> D["Text or speech"]
  D --> E["Recent context and model reply"]
```

## 10 — Reflection and further development

The making changed the question. The first prototypes asked whether a user could speak to an AI; the next asked how a face and voice alter that exchange. The final interface asks **who defines its odds, responsiveness and continuity**. The machine may appear uncertain to a visitor, yet the 80% threshold is stable in the code. Nova may seem to remember, yet the context is bounded and temporary.

We cannot infer actual attachment, dependency or return from a functioning prototype. Further work could stage an explicit interruption of context and study audience interpretation with consent. It should also explain service data flows and distinguish the user's decision to continue from the platform's power to keep the character available. The encounter remains a critical question made tangible, not an intervention designed to cultivate emotional reliance.

## Evidence trail

- `Report and slides/critical pre1.pdf`: the early research question, five-study slide and references.
- `Report and slides/new group8_presentation_handoff_report.docx`: 24 November account of concepts and what was then still planned.
- `Interface /01`–`08`: original screenshots, documented individually in [Website Prototype Evolution](development/website-evolution.md).
- `Code/digital-human/`, `Code/duix-partner/`, `Code/simli-partner/` and the final `simli-partner-frontend-redesign/` (published here as [`source/`](source/)): version-specific experiments and the final source.
- [Academic Research](research/academic-research.md) distinguishes literature findings from the group's interpretations.
