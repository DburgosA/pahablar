import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { loadPhrases, savePhrases } from '../src/lib/aac-storage.ts';
import { speakSpanish } from '../src/lib/aac-speech.ts';

const phrase = { id: '1', text: '¿Qué hora es?', color: 'teal', createdAt: 42 };

afterEach(() => {
  delete globalThis.window;
  delete globalThis.SpeechSynthesisUtterance;
});

test('starts empty and preserves order and accents across saves', async () => {
  const db = new Map();
  globalThis.window = { localStorage: {
    getItem: key => db.get(key), setItem: (key, value) => db.set(key, value),
  }};
  assert.deepEqual(await loadPhrases(), []);
  const items = [phrase, { ...phrase, id: '2', text: 'Agua' }];
  await savePhrases(items);
  assert.deepEqual(await loadPhrases(), items);
  await savePhrases([]);
  assert.deepEqual(await loadPhrases(), []);
});

test('skips invalid records and tolerates malformed JSON', async () => {
  for (const value of ['{', '{}', 'null', JSON.stringify([null, {}, 4, phrase])]) {
    globalThis.window = { localStorage: { getItem: () => value } };
    assert.deepEqual(await loadPhrases(), value.startsWith('[') ? [phrase] : []);
  }
});

test('uses native Preferences when available', async () => {
  let saved;
  const Preferences = {
    set: async item => { saved = item; },
    get: async ({ key }) => ({ value: saved.key === key ? saved.value : null }),
  };
  globalThis.window = { Capacitor: { Plugins: { Preferences } } };
  await savePhrases([phrase]);
  assert.equal(saved.key, 'comunicador-aac-phrases-v1');
  assert.deepEqual(await loadPhrases(), [phrase]);
});

test('passes Spanish and the exact text to native speech', async () => {
  let request;
  const TextToSpeech = { speak: async options => { request = options; } };
  globalThis.window = { Capacitor: { Plugins: { TextToSpeech } } };
  await speakSpanish(phrase.text);
  assert.equal(request.text, phrase.text);
  assert.equal(request.lang, 'es-ES');
});

test('falls back to browser speech when the native engine fails', async () => {
  const TextToSpeech = { speak: async () => { throw Error('offline'); } };
  globalThis.SpeechSynthesisUtterance = class {
    constructor(text) { this.text = text; }
  };
  let utterance;
  globalThis.window = {
    Capacitor: { Plugins: { TextToSpeech } },
    speechSynthesis: { cancel() {}, speak(item) { utterance = item; item.onend(); } },
  };
  await speakSpanish(phrase.text);
  assert.equal(utterance.lang, 'es-ES');
  assert.equal(utterance.text, phrase.text);
});

test('reports when neither voice engine is available', async () => {
  globalThis.window = {};
  await assert.rejects(speakSpanish(phrase.text), /voz no está disponible/);
});
