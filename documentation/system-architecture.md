# System Architecture

## High-level flow

```mermaid
flowchart TD
    A[Participant] --> B[Website frontend]
    B --> C[Slot-machine randomisation]
    C --> D[Playing-card symbol result]
    D --> E[Persona selection]
    E --> F[Conversation interface]
    F --> G[Persona instructions + conversation context]
    G --> H[Groq language-model API]
    H --> I[Generated text response]
    I --> J[Conversation UI]
    I --> K[Optional speech / avatar pipeline]
    K --> L[Participant]
```

## Components

### 1. Frontend

Responsible for rendering the slot-machine entry, displaying playing-card symbols, switching to the conversation interface, collecting user input, and displaying model responses.

The app has previously been run locally at `http://localhost:3003`. Confirm the actual framework and scripts from the current `package.json` before documenting the final implementation details.

### 2. Slot-machine logic

The interface generates a three-symbol result. The current design intention is to use matching playing-card suit symbols to select a persona. A target probability of approximately 80% matching has been discussed. Confirm the precise algorithm, probability, retry behaviour, and symbol-to-persona mapping in the current source before publication.

### 3. Persona and prompt layer

The selected persona is represented through instructions supplied to the language model. These prompts guide tone and response patterns. They do not create separate trained models or real psychological traits.

### 4. Language-model service

Groq has been used as the model API provider. The exact model ID and API request path must be verified from the active configuration.

### 5. Voice and avatar layer

Voice capture, transcription, speech synthesis, and avatar rendering are distinct functions. Do not assume they are all supplied by one service. Record the actual provider and data flow for each after checking the implementation.

## Data flow and memory

A model request may include a system/persona instruction and a sequence of conversation messages. That supports continuity within a conversation, but it does not by itself mean the application stores persistent memory between visits.

Document storage location, retention, deletion, and third-party data transfer only after inspecting the implementation and service settings.

## Items to verify against source

- Frontend framework and entry point.
- Slot-machine matching algorithm and configured probability.
- Exact mapping from symbols to persona.
- Exact Groq model ID.
- Whether API requests pass through a backend or are made from the browser.
- Speech-to-text provider.
- Text-to-speech provider.
- Avatar / lip-sync provider.
- Session and persistent memory implementation.
- Data retention and privacy behaviour.
