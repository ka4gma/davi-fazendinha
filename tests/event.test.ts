import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getCountdown, formatLongDate, weekdayName, whatsappMessage, whatsappUrl, mapsLink } from '../src/lib/event.ts';
import { party } from '../src/config/party.ts';

const base = { ...party };

test('data do evento é interpretada no fuso local, sem virar o dia anterior', () => {
  assert.equal(formatLongDate('2027-04-10'), '10 de abril de 2027');
  assert.equal(weekdayName('2027-04-10'), 'sábado');
});

test('sem horário, conta até a meia-noite local do dia da festa', () => {
  const c = getCountdown(new Date(2027, 3, 8, 22, 59, 30), base);
  assert.deepEqual(c, { status: 'counting', days: 1, hours: 1, minutes: 0, seconds: 30 });
});

test('no dia da festa vira mensagem festiva', () => {
  assert.equal(getCountdown(new Date(2027, 3, 10, 0, 0, 0), base).status, 'today');
  assert.equal(getCountdown(new Date(2027, 3, 10, 23, 59, 59), base).status, 'today');
});

test('depois do dia da festa o estado é passado', () => {
  assert.equal(getCountdown(new Date(2027, 3, 11, 0, 0, 0), base).status, 'past');
});

test('com horário configurado, continua contando no próprio dia', () => {
  const c = getCountdown(new Date(2027, 3, 10, 13, 0, 0), { ...base, time: '15:30' });
  assert.deepEqual(c, { status: 'counting', days: 0, hours: 2, minutes: 30, seconds: 0 });
  assert.equal(getCountdown(new Date(2027, 3, 10, 15, 30, 0), { ...base, time: '15:30' }).status, 'today');
});

test('dados ausentes continuam vazios na configuração', () => {
  assert.equal(party.time, null);
  assert.equal(party.venue, null);
  assert.equal(party.address, null);
  assert.equal(party.whatsapp, null);
});

test('mensagem do WhatsApp é montada pela configuração', () => {
  assert.equal(whatsappMessage(base), 'Olá! Quero confirmar minha presença no aniversário do Davi, no dia 10 de abril de 2027.');
});

test('sem número válido não existe link', () => {
  assert.equal(whatsappUrl(base), null);
  assert.equal(whatsappUrl({ ...base, whatsapp: '123' }), null);
  assert.equal(whatsappUrl({ ...base, whatsapp: '[WHATSAPP A DEFINIR]' }), null);
});

test('número brasileiro sem DDI recebe 55; com DDI é mantido', () => {
  const text = encodeURIComponent(whatsappMessage(base));
  assert.equal(whatsappUrl({ ...base, whatsapp: '(11) 90000-0000' }), `https://wa.me/5511900000000?text=${text}`);
  assert.equal(whatsappUrl({ ...base, whatsapp: '+55 11 90000-0000' }), `https://wa.me/5511900000000?text=${text}`);
});

test('mapa só existe com endereço ou link informado', () => {
  assert.equal(mapsLink(base), null);
  assert.equal(mapsLink({ ...base, venue: 'Sítio', address: 'Rua A, 1' }), `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Sítio, Rua A, 1')}`);
  assert.equal(mapsLink({ ...base, mapsUrl: 'https://maps.app.goo.gl/x' }), 'https://maps.app.goo.gl/x');
});
