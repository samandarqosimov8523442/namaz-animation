import {EdgeTTS} from '@andresaya/edge-tts';
const tts = new EdgeTTS();
await tts.synthesize("Шесть намазов, за которые обещана особая награда.", "ru-RU-DmitryNeural", {rate: "+4%"});
await tts.toFile('out/ru-test.mp3');
console.log('ok');
