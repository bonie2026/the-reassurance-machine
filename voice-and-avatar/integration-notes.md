# Voice and Avatar Integration Notes

## Separate stages

A voice-enabled companion may involve several distinct steps:

1. Microphone capture in the browser.
2. Speech-to-text transcription (if spoken input is converted into text).
3. Sending the text and conversation context to the language model.
4. Receiving the model's text response.
5. Text-to-speech generation (if audio output is enabled).
6. Avatar rendering and lip synchronisation (if an avatar service is enabled).

## Provider verification

The exact speech recognition, text-to-speech, and avatar providers must be confirmed from the current source code and environment configuration. Do not infer the provider from the user interface alone.

For each provider, record:
- Service name and product/API.
- Which stage it handles.
- Whether it receives raw audio, transcript text, generated text, or audio output.
- Where its API key is stored.
- Whether audio or text is retained by the service.
- Any latency, rate, or usage limits relevant to the installation.

## Privacy

Microphone access should be clearly indicated to participants. Obtain appropriate consent before recording or retaining participant audio. Do not commit recordings, transcripts containing personal information, or API credentials to this repository.
