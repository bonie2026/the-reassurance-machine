# The Reassurance Machine

An interactive AI companion project exploring emotional reassurance, uncertainty, attachment styles, and who controls the continuity of human–AI relationships.

> **Group 8 — Critical Practice in Creative Technology, Goldsmiths, University of London**

## Project overview

The Reassurance Machine combines a slot-machine-inspired entry experience with an AI companion conversation. Participants encounter a randomly assigned conversational persona and interact with the character through the website's available text and voice interfaces.

The project asks:

**How does AI shape users' return for emotional reassurance, and who controls the continuity?**

Rather than treating the AI as a neutral assistant, the project examines how interface design, probabilistic outcomes, persona instructions, conversational context, voice, and avatar presentation can shape a user's experience of an ongoing relationship.

## Experience flow

1. **Slot-machine entry** — the participant activates three spinning reels.
2. **Symbol match** — the interface uses playing-card suit symbols. A matching set determines the persona; a non-matching set follows the retry behaviour implemented in the current build.
3. **AI companion** — the participant enters a conversation with Nova.
4. **Text / voice interaction** — the participant communicates using whichever input modes are enabled in the running version.
5. **AI response** — the application sends the conversation and persona instructions to the configured language-model service and presents the response.

The project has used a target matching probability of approximately 80%. Treat this as a code-level design setting, not a measured user-study result. Verify the current source before describing the exact probability or symbol-to-persona mapping.

## Research focus

The prototype explores three simulated attachment-inspired conversational modes:

- **Secure** — relatively consistent and steady responses.
- **Anxious** — more sensitive to shifts in attention and reassurance.
- **Avoidant** — places greater emphasis on independence and emotional distance.

These are creative simulations informed by attachment concepts, not psychological assessments or diagnoses of participants. The AI does not possess human emotions or an actual attachment style.

## Technical architecture

The application is a combination of several layers:

| Layer | Responsibility |
|---|---|
| Web frontend | Renders the slot-machine and conversation interfaces; handles user interaction |
| Randomisation logic | Selects symbols and determines whether a matching result is produced |
| Persona / prompt layer | Supplies the selected character's behavioural instructions |
| Conversation context | Sends relevant message history with a request, subject to the app's implementation |
| Language-model API | Generates the conversational text response |
| Voice and avatar services | Optional speech recognition, speech generation, and avatar presentation, depending on the configured integrations |

**Model and service configuration must be confirmed against the current source code and deployment settings.** Groq has been used as the language-model API provider during development. The exact model ID, voice provider, avatar integration, and whether conversation history persists across sessions should be documented from the active code/configuration rather than assumed. Never commit API keys or private environment files.

See [System Architecture](documentation/system-architecture.md) and [AI Configuration](ai/model-and-configuration.md).

## Repository structure

```
the-reassurance-machine/
├── README.md
├── .gitignore
├── research/
│   ├── research-question.md
│   └── references.md
├── ai/
│   └── model-and-configuration.md
├── documentation/
│   ├── system-architecture.md
│   └── user-manual.md
├── voice-and-avatar/
│   └── integration-notes.md
├── presentation/
│   └── README.md
└── website/
    └── README.md
```

The source-code folder and final media/document assets still need to be added from the project working directory.

## Running the website

The project has previously been run locally at:

`http://localhost:3003`

The exact start command depends on the current frontend package configuration. In the working project directory, inspect `package.json` and use its declared development script (previously, the project was started with `npm run dev`). Keep the terminal process running while using the local site.

The website source has not yet been uploaded to this repository. Add the current project files under `website/` after reviewing them and removing secrets, local dependencies, build output, and private user data.

## Security and privacy

- Do not commit `.env`, API keys, access tokens, private credentials, or local configuration containing secrets.
- Do not upload identifiable participant conversations or recordings without appropriate consent.
- Do not commit `node_modules/`, build caches, or machine-specific files.
- Keep a safe `.env.example` containing variable names only, with placeholder values.
- Check third-party service terms and data handling before public demonstrations.

## Project status

This repository is the documentation foundation for the project. The live application source, final screenshots/video, presentation files, references, and exportable user manual should be added after their current versions are collected and checked.

## Credits

Group 8 — Critical Practice in Creative Technology  
Goldsmiths, University of London
