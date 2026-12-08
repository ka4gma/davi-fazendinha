import assert from 'node:assert/strict';
import { test } from 'node:test';
import { onSpeaking, setSpeaking } from '../src/lib/ducking.ts';

test('avisa quem ouve quando uma fala começa e termina', () => {
  const seen: boolean[] = [];
  const off = onSpeaking((on) => seen.push(on));
  setSpeaking(true);
  setSpeaking(false);
  off();
  setSpeaking(true);
  assert.deepEqual(seen, [true, false]);
});
