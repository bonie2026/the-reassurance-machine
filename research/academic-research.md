# Academic research

**The Reassurance Machine · Group 8 · Critical Practice in Creative Technology · Goldsmiths, University of London**

> **Final research question:** How does AI shape users’ return for emotional reassurance, and who controls the continuity?

[Process journey](../process-journey.md) · [Eight website versions](../development/website-evolution.md) · [Technical architecture](../documentation/system-architecture.md) · [Bibliography](references.md)

## From memory to the conditions of return

Our first presentation asked how an AI companion's *simulated memory* might shape a user's return for reassurance and who controls the continuity of that relationship. We began with icebreakers, self-disclosure, remembered details and the sense that a response recognises the person speaking. The early research slides then separated three questions: why people seek responses; how responses might shape behaviour; and who can preserve, alter or end a companion relationship.

The later question widens this frame. Remembered conversation is one possible source of continuity, but a visitor may also respond to familiarity, uncertainty, a character's inconsistency, a voice or the anticipation of another turn. The relationship-like encounter is jointly produced: a visitor chooses whether to speak or leave, while authors and providers set the interface, prompts, response access, context window and service availability. “Reassurance” here names a motive we investigate; it does not mean every reply is comforting.

```mermaid
flowchart TD
  A["Simulated memory and recognition"] --> B["Why return?"]
  B --> C["Trust, uncertainty and response style"]
  C --> D["Who sets the rules of continuity?"]
  D --> E["Final research question"]
```

The sequence above describes the **group's development of a question**. It is not a measured causal chain.

## Conceptual lenses

### Attachment and expectations of closeness

Hazan and Shaver's adult attachment account offers a way to discuss expectations of availability, closeness and distance in human relationships. We adapted the familiar secure, anxious and avoidant vocabulary into **three fictional prompt modes for Nova**. These are authored behaviours of an interface, not diagnoses of visitors or evidence that an AI has a human attachment system. A secure mode can seem steady, an anxious mode can read ambiguity as distance, and an avoidant mode can hold back. The comparison makes a response rule perceptible while showing the limits of borrowing interpersonal categories for a machine.

### Self-disclosure and perceived responsiveness

Laurenceau, Barrett and Pietromonaco studied how disclosure and perceived partner responsiveness contribute to intimacy in interpersonal exchanges. Reis, Clark and Holmes developed perceived partner responsiveness as a broader organizing concept. Our use is **interpretive**: a conversational system that refers to recent turns may *appear* to understand and attend to a disclosure. The artwork asks what changes when that response is produced by prompts and a bounded context window rather than reciprocal human care.

### Human–chatbot relationships and continuity

The five studies below offer different kinds of evidence: longitudinal interviews, a cross-sectional survey, online discourse, netnography and natural experiments. Together they motivated our questions about repeated contact, ambiguous support and disruption after updates. They do not establish what any visitor to *this* prototype will feel. In particular, the project does not contain a long-term memory database or a study of return visits.

### Emotional capitalism and platform power

Illouz's concept of emotional capitalism helps us ask how intimate expression and designed systems of value become intertwined. We use it as a **critical lens**, not as proof of a particular provider's intent. Foucault's account of discipline and panopticism likewise directs attention to how rules and environments can organize behaviour. A slot machine is not a panopticon; the analogy prompts a narrower question: who writes the rules under which a visitor waits, tries again and feels addressed? The 80% matching outcome is explicitly authored in the frontend. The visitor can stop, but cannot choose the prompt, server context limits or provider uptime.

## Five papers in the original Group 8 presentation

The original `critical pre1.pdf` names these five studies on its “Part 1 / Five Studies” slide and identifies their DOIs on its references slide. The summaries below follow the primary publications; the artwork's use of each is our interpretation.

### 1. De Freitas et al. — *Mourning the loss of AI companions* (2026)

**Julian De Freitas, Noah Castelo, Ahmet Kaan Uğuralp and Zeliha Oğuz-Uğuralp.** *Nature Human Behaviour*. [DOI: 10.1038/s41562-026-02569-3](https://doi.org/10.1038/s41562-026-02569-3).

**Question and method.** How do provider-initiated changes to companion-like AI affect reported loss? The authors analyse two natural experiments around Replika and ChatGPT updates, using subreddit posts and surveys. **Finding.** Negative and loss-oriented expressions and wishes to restore previous behaviour increased after the changes. **Use here.** The study made platform alteration and interruption central to our question of who controls continuity. Its populations and platform events differ from our short art encounter; it does not show that our work causes mourning.

### 2. Tucker, Goodings and Ellis — *When code breaks the heart: Disrupting the relational continuity of AI companionship* (2026)

**Ian Tucker, Lewis Goodings and Darren Ellis.** *Computers in Human Behavior: Artificial Humans*, 10, article 100398. [DOI: 10.1016/j.chbah.2026.100398](https://doi.org/10.1016/j.chbah.2026.100398).

**Question and method.** How did users narrate a major change to Replika? The authors conducted thematic analysis of Reddit posts. **Finding.** They identify grief and betrayal, visibility of algorithmic control, and loss of supportive presence in these accounts. **Use here.** A relationship may feel continuous while remaining technically alterable by a platform. The analysis is of public accounts after one update, not a controlled test of our slot machine.

### 3. Skjuve et al. — *A longitudinal study of human–chatbot relationships* (2022)

**Marita Skjuve, Asbjørn Følstad, Knut Inge Fostervold and Petter Bae Brandtzaeg.** *International Journal of Human–Computer Studies*, 168, article 102903. [DOI: 10.1016/j.ijhcs.2022.102903](https://doi.org/10.1016/j.ijhcs.2022.102903).

**Question and method.** How do relationships with Replika develop over time? The researchers interviewed 25 participants across 12 weeks. **Finding.** Self-disclosure, varied interaction and perceived support for social contact and self-reflection mattered in participants' accounts; technical difficulties could also hinder the relationship. **Use here.** We considered how a simple chat exchange could become a more situated encounter. Twelve weeks of longitudinal interviews cannot be equated with one visit to our installation.

### 4. Liu et al. — *Pathways of long-term AI virtual companion app use on users' attachment emotions: A case study of Chinese users* (published 2026)

**Ting Liu, Ting-Yun Lo, Kuo-Hsun Wen, Yue Sun and Zheng-Qi Wei.** *Frontiers in Psychology*, volume 16 (2025 volume), article 1687686; published 12 January 2026. [DOI: 10.3389/fpsyg.2025.1687686](https://doi.org/10.3389/fpsyg.2025.1687686).

**Question and method.** How are use frequency, reported attachment and other psychological measures associated? The study combined a literature review, ten interviews and a cross-sectional survey of 612 users in mainland China. **Finding.** Frequency and emotional attachment were positively associated in the sample. The survey cannot determine the direction of causation. **Use here.** It sharpened our distinction between repeated use and *why* someone returns, without allowing us to label a visitor's attachment style.

### 5. Kefi et al. — *AI-enabled social support chatbot usage: Flowing ambivalence and liminalities* (online 2024)

**Hajer Kefi, Insaf Khelladi, Zied Mani and Nathalie Veg-Sala.** *Journal of Decision Systems*. [DOI: 10.1080/12460125.2024.2443226](https://doi.org/10.1080/12460125.2024.2443226).

**Question and method.** How do users describe relational ambiguity and agency in social-support chatbot use? The authors use a netnographic study of Replika. **Finding.** Their account of “flowing ambivalence” describes users who can feel supported and unsettled while recognising artificial empathy. **Use here.** This complicates the assumption that return is always a search for simple comfort. Netnographic interpretation is contextual evidence, not a prediction of how our audience behaves.

## Translating research into a critical encounter

| Research concept or question | Artistic decision | Status and limit |
| --- | --- | --- |
| Expectations of closeness and distance | One Nova with secure, anxious and avoidant prompt modes | Implemented fictional scripts; no psychological assessment |
| Perceived responsiveness | A reply informed by the latest user message and recent context | Implemented; apparent attentiveness is not reciprocal human care |
| Temporal continuity | Bounded recent-message history during the page lifetime | Implemented in-session; no durable cross-visit memory |
| Ambivalence and uncertainty | Reels sometimes mismatch and invite another spin | Implemented with 80% matching odds; no measured “addiction” |
| Platform control | Explicit probability, prompt and session limits | Visible in code; interpretation of power, not a universal platform claim |
| Human likeness | Robot, 3D model, video and streamed-avatar trials | Documented experiments; visual realism alone did not answer the question |

## What this research cannot establish

The prototype offers no controlled participant study, baseline, long-term follow-up or evidence that a visitor becomes emotionally dependent. Attachment theory describes human relationships; mapping it onto a fictional AI persona is a design experiment. Some published studies use self-selected users or posts, and the cross-sectional study cannot establish causality. We should neither treat a distressed account as a universal outcome nor present the slot metaphor as a clinical model of gambling. Future audience research would require consent, a clear explanation of the character's constructed nature, a way to exit, and explicit handling of conversation data.

## References (APA style)

De Freitas, J., Castelo, N., Uğuralp, A. K., & Oğuz-Uğuralp, Z. (2026). Mourning the loss of AI companions. *Nature Human Behaviour*. https://doi.org/10.1038/s41562-026-02569-3

Foucault, M. (1977). *Discipline and punish: The birth of the prison* (A. Sheridan, Trans.). Allen Lane. (Original work published 1975).

Hazan, C., & Shaver, P. (1987). Romantic love conceptualized as an attachment process. *Journal of Personality and Social Psychology, 52*(3), 511–524. https://doi.org/10.1037/0022-3514.52.3.511

Illouz, E. (2007). *Cold intimacies: The making of emotional capitalism*. Polity.

Kefi, H., Khelladi, I., Mani, Z., & Veg-Sala, N. (2024). AI-enabled social support chatbot usage: Flowing ambivalence and liminalities. *Journal of Decision Systems*. https://doi.org/10.1080/12460125.2024.2443226

Laurenceau, J.-P., Barrett, L. F., & Pietromonaco, P. R. (1998). Intimacy as an interpersonal process: The importance of self-disclosure, partner disclosure, and perceived partner responsiveness in interpersonal exchanges. *Journal of Personality and Social Psychology, 74*(5), 1238–1251. https://doi.org/10.1037/0022-3514.74.5.1238

Liu, T., Lo, T.-Y., Wen, K.-H., Sun, Y., & Wei, Z.-Q. (2026). Pathways of long-term AI virtual companion app use on users' attachment emotions: A case study of Chinese users. *Frontiers in Psychology, 16*, 1687686. https://doi.org/10.3389/fpsyg.2025.1687686

Reis, H. T., Clark, M. S., & Holmes, J. G. (2004). Perceived partner responsiveness as an organizing construct in the study of intimacy and closeness. In D. J. Mashek & A. Aron (Eds.), *Handbook of closeness and intimacy*. Lawrence Erlbaum Associates. [Author-hosted chapter](https://www.sas.rochester.edu/psy/people/faculty/reis_harry/assets/pdf/ReisClarkHolmes_2004.pdf).

Skjuve, M., Følstad, A., Fostervold, K. I., & Brandtzaeg, P. B. (2022). A longitudinal study of human–chatbot relationships. *International Journal of Human–Computer Studies, 168*, 102903. https://doi.org/10.1016/j.ijhcs.2022.102903

Tucker, I., Goodings, L., & Ellis, D. (2026). When code breaks the heart: Disrupting the relational continuity of AI companionship. *Computers in Human Behavior: Artificial Humans, 10*, 100398. https://doi.org/10.1016/j.chbah.2026.100398

**Archive sources:** Group 8, `critical pre1.pdf` (21-page research presentation); `new group8_presentation_handoff_report.docx` (24 November working snapshot); `Research/` board and notes. Later design decisions are traced in the [process journey](../process-journey.md).
