# Website User Manual

## 1. Open the website

The prototype has previously been run locally at:

`http://localhost:3003`

Open the project directory in a terminal and use the development command declared in `package.json`. The project has previously been started with:

```bash
npm run dev
```

Keep the terminal running while using the website.

## 2. Slot-machine entry

1. Open the homepage.
2. Follow the on-screen instruction to activate the slot machine (the current interaction has used the Space key).
3. Watch the three reels display playing-card suit symbols.
4. A matching set should lead to the persona associated with that symbol in the current build.
5. A non-matching set follows the retry behaviour implemented in the current version.

The interface uses card-suit symbols, not visible numeric combinations such as 111, 222, or 333. Check the current code for the exact suit-to-persona mapping.

## 3. Talk to Nova

1. Enter a message in the conversation interface and send it.
2. Wait for the model to generate a response.
3. If voice input is enabled, grant microphone permission and follow the on-screen recording instruction.
4. Check any transcription or recording feedback shown by the interface.
5. If avatar speech is enabled, the generated response may also be presented through the avatar.

Keyboard controls and voice behaviour may change between builds; follow the instructions displayed by the running version.

## 4. The three persona modes

- **Secure:** relatively steady and consistent conversational behaviour.
- **Anxious:** more sensitive to changes in attention and reassurance.
- **Avoidant:** more distant, independence-oriented conversational behaviour.

These are fictional, prompt-driven interaction modes inspired by attachment theory. They do not diagnose the participant.

## 5. Troubleshooting

- **The page does not load:** check that the development server is running and that the terminal shows the correct local URL.
- **Space key does not work:** click the page once to give it keyboard focus, then try again.
- **Microphone does not work:** check browser microphone permission and the selected input device.
- **No AI response:** check network access, API configuration, server logs, and provider availability. Never paste an API key into a public issue or chat.
- **No avatar or speech:** test the text response first, then check the voice/avatar service configuration separately.

## 6. Memory and privacy

A conversation can appear continuous because previous turns are included in the current model request. This is different from persistent memory across separate visits. Do not assume the AI remembers a previous session unless the application explicitly stores and retrieves that information.

Avoid entering sensitive personal information into a prototype. The project team should explain what data is collected, where it is sent, and how long it is retained before public testing.
