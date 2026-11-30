# AI Model and Configuration

## What is confirmed

- The project has used **Groq** as an API provider for language-model inference during development.
- The application uses persona instructions (system-level or equivalent prompt configuration) to shape the Nova character's conversational behaviour.
- Conversation context may be included in requests so the model can respond to earlier turns in the active conversation.

## Exact model ID: verify from the running project

The exact model identifier must be copied from the current source code or environment configuration. `llama-3.3-70b-versatile` was previously considered during development, but this note does **not** confirm that it is the model currently being called.

Before release, inspect the model configuration and record:

| Setting | Value to record |
|---|---|
| Provider | Groq |
| Exact model ID | Verify in active code/config |
| API endpoint | Verify in active code/config |
| Request format | Verify in active code |
| Token / response limits | Verify in active code/config |
| Streaming enabled | Verify in active code |
| Fallback model | Record if implemented |

## Persona layer

The model is prompted to simulate one of three attachment-inspired interaction styles:

- Secure
- Anxious
- Avoidant

The prompt is a behavioural instruction layer, not model fine-tuning. Unless the project has separately trained or fine-tuned model weights, describe the personas as **prompt-conditioned behaviours**, not three separately trained AI models.

## Memory and conversation continuity

Distinguish these mechanisms:

1. **Current-turn input** — the latest user message.
2. **Conversation context** — previous messages sent again with a new request.
3. **Session storage** — messages retained by the frontend while the session remains active.
4. **Persistent memory** — information stored and retrieved across separate visits or sessions.

Do not claim persistent memory unless the current code implements storage and retrieval across sessions and this has been tested.

## API key safety

Keep credentials in environment variables or a secure server-side configuration. Never put a real API key in a public repository, frontend bundle, README, screenshots, or example configuration.

Use placeholders in `.env.example`, for example:

```env
GROQ_API_KEY=your_key_here
GROQ_MODEL=your_model_id_here
```

Only include variable names that match the actual application configuration.
