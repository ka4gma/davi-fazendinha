import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { characterState } from '../src/lib/characters.ts';
import { art, characters, scenes, slots } from '../src/config/characters.ts';
import { isCutout } from '../tools/cutout.ts';

const inPublic = (path: string) => fileURLToPath(new URL(`../public/${path}`, import.meta.url));

test('os pontos de integração vão de A a M', () => {
  assert.deepEqual(Object.keys(slots).sort(), [...'ABCDEFGHIJKLM']);
});

test('cada ponto pertence a uma única cena', () => {
  assert.deepEqual(Object.values(scenes).flat().sort(), Object.keys(slots).sort());
});

test('ninguém aparece duas vezes na mesma cena', () => {
  for (const ids of Object.values(scenes)) {
    const cast = ids.map((id) => slots[id].character).filter(Boolean);
    assert.equal(new Set(cast).size, cast.length, ids.join());
  }
});

test('a chegada reúne a turma inteira', () => {
  assert.deepEqual(scenes.chegada.map((id) => slots[id].character).sort(), Object.keys(characters).sort());
});

test('cada personagem tem o original preservado e a cópia limpa com fundo transparente', async () => {
  for (const { file, source } of Object.values(characters)) {
    assert.match(file, /^[a-z-]+\.png$/);
    assert.ok(existsSync(inPublic(`${art.originals}/${source}`)), source);
    const { data, info } = await sharp(inPublic(`${art.ready}/${file}`)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    assert.ok(isCutout(data, info.width, info.height), file);
  }
});

test('arquivo aceito mostra a imagem', () => {
  assert.equal(characterState('julio', ['julio.png'], false), 'image');
});

test('sem arquivo: marca de lugar só em desenvolvimento, nunca no convite final', () => {
  assert.equal(characterState('julio', [], true), 'placeholder');
  assert.equal(characterState('julio', [], false), 'hidden');
});

test('ponto sem personagem fica vazio, inclusive em desenvolvimento', () => {
  assert.equal(characterState(null, ['julio.png'], true), 'hidden');
});
