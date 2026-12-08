import { test } from 'node:test';
import assert from 'node:assert/strict';
import { voiceFor } from '../src/lib/voice.ts';

test('acha a fala pelo nome do PNG, em qualquer extensão de áudio', () => {
  assert.equal(voiceFor('julio.png', ['julio.mp3']), 'assets/cocorico/vozes/julio.mp3');
  assert.equal(voiceFor('galinha-laco.png', ['alipio.ogg', 'Galinha-Laco.WAV']), 'assets/cocorico/vozes/Galinha-Laco.WAV');
});

test('sem arquivo, o personagem fica mudo', () => {
  assert.equal(voiceFor('julio.png', []), null);
  assert.equal(voiceFor('julio.png', ['julio-2.mp3', 'alipio.mp3']), null);
});
