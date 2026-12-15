import {EdgeTTS} from '@andresaya/edge-tts';
const tts = new EdgeTTS();
const out = 'out/tts-test.mp3';
await tts.synthesize("Assalomu alaykum! Bu sinov ovozi.", "uz-UZ-SardorNeural", {rate: "+0%"});
await tts.toFile(out);
console.log('saved', out);
