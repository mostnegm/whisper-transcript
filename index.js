#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const OpenAI = require('openai');
require('dotenv').config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function transcribeAudio(filePath) {
  if (!fs.existsSync(filePath)) {
    console.error(`Error: File not found: ${filePath}`);
    process.exit(1);
  }

  const fileName = path.basename(filePath);
  console.log(`Transcribing: ${fileName}...`);

  try {
    const audioFile = fs.createReadStream(filePath);

    const transcript = await openai.audio.transcriptions.create({
      file: audioFile,
      model: 'whisper-1',
      language: 'ar', // Arabic language code
    });

    return transcript.text;
  } catch (error) {
    console.error('Transcription error:', error.message);
    process.exit(1);
  }
}

async function saveTranscript(filePath, transcript) {
  const outputDir = path.join(process.cwd(), 'output');

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const fileName = path.basename(filePath, path.extname(filePath));
  const outputFile = path.join(outputDir, `${fileName}.txt`);

  fs.writeFileSync(outputFile, transcript, 'utf-8');
  console.log(`Transcript saved to: ${outputFile}`);
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log('Usage: node index.js <audio-file> [audio-file2] ...');
    console.log('Supported formats: mp3, wav, m4a, flac');
    process.exit(0);
  }

  if (!process.env.OPENAI_API_KEY) {
    console.error('Error: OPENAI_API_KEY is not set in .env file');
    process.exit(1);
  }

  for (const filePath of args) {
    const transcript = await transcribeAudio(filePath);
    console.log('\n--- Transcript ---\n');
    console.log(transcript);
    console.log('\n');
    await saveTranscript(filePath, transcript);
  }
}

main();
