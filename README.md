# Whisper Transcript

A CLI tool to transcribe Arabic audio files using OpenAI's Whisper API.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file with your OpenAI API key:
   ```
   OPENAI_API_KEY=your_api_key_here
   ```

## Usage

```bash
node index.js <audio-file> [audio-file2] ...
```

Supported formats: mp3, wav, m4a, flac

Transcripts are saved to the `output/` folder.

## Example

```bash
node index.js audio.mp3
```
