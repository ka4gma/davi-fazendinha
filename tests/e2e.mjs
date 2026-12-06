/* Fluxos no navegador. Requer a prévia no ar (npm run build && npm run preview). Uso: npm run e2e */
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { slots as config } from '../src/config/characters.ts';

const URL = process.env.URL ?? 'http://localhost:4183';
const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'msedge' }));
let failed = 0;

async function scenario(name, options, run) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, ...options });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  const external = [];
  page.on('request', (r) => !r.url().startsWith(URL) && !r.url().startsWith('data:') && external.push(r.url()));
  try {
    await run(page);
    assert.deepEqual(errors, [], 'erros de console');
    assert.deepEqual(external, [], 'requisições externas');
    console.log('ok   ', name);
  } catch (e) {
    failed++;
    console.log('FALHA', name, '\n     ', e.message.split('\n').slice(0, 6).join('\n      '));
  }
  await context.close();
}
const top = (page, id) => page.evaluate((i) => Math.round(document.getElementById(i).getBoundingClientRect().top), id);
const focused = (page) => page.evaluate(() => document.activeElement?.id);
const atTop = (page, id) => page.waitForFunction((i) => Math.abs(document.getElementById(i).getBoundingClientRect().top) < 3, id);
const enter = (page) => page.getByRole('button', { name: 'Entrar na fazendinha' }).click();
const skip = (page) => page.getByRole('button', { name: 'Pular abertura' });

await scenario('abertura leva ao convite e move o foco', {}, async (page) => {
  await page.goto(URL);
  await enter(page);
  await skip(page).waitFor();
  await skip(page).waitFor({ state: 'detached', timeout: 6000 });
  assert.ok(Math.abs(await top(page, 'convite')) <= 2, `convite fora do topo: ${await top(page, 'convite')}`);
  assert.equal(await focused(page), 'convite-titulo');
});

await scenario('botão Pular encerra a abertura na hora', {}, async (page) => {
  await page.goto(URL);
  await enter(page);
  await skip(page).click({ force: true });
  assert.equal(await skip(page).count(), 0);
  assert.ok(Math.abs(await top(page, 'convite')) <= 2);
});

await scenario('teclado inicia a abertura e Esc encerra', {}, async (page) => {
  await page.goto(URL);
  await page.getByRole('button', { name: 'Entrar na fazendinha' }).press('Enter');
  await skip(page).waitFor();
  await page.keyboard.press('Escape');
  await skip(page).waitFor({ state: 'detached' });
  assert.equal(await focused(page), 'convite-titulo');
});

await scenario('movimento reduzido: sem portas e nada animando', { reducedMotion: 'reduce' }, async (page) => {
  await page.goto(URL);
  await enter(page);
  assert.equal(await skip(page).count(), 0);
  assert.ok(Math.abs(await top(page, 'convite')) <= 2);
  assert.equal(await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length), 0);
});

await scenario('atalho para data e local e barra de cenas', {}, async (page) => {
  await page.goto(URL);
  const nav = page.locator('nav[aria-label="Cenas do convite"]');
  assert.equal(await nav.getAttribute('data-visible'), 'false');
  await page.getByRole('link', { name: 'Ir direto para data e local' }).click();
  await atTop(page, 'detalhes');
  await page.waitForFunction(() => document.querySelector('nav a[aria-current]')?.textContent === 'Detalhes');
  await nav.getByRole('link', { name: 'Presença' }).click();
  await atTop(page, 'presenca');
});

await scenario('sem dados: nenhum link falso, placeholders e aviso de configuração', {}, async (page) => {
  await page.goto(URL);
  assert.equal(await page.locator('a[href*="wa.me"], a[href*="whatsapp"], a[href*="maps"], iframe').count(), 0);
  const button = page.locator('#presenca button[aria-disabled="true"]');
  await button.scrollIntoViewIfNeeded();
  await button.click({ force: true });
  assert.match(await page.locator('#presenca-estado').innerText(), /WHATSAPP A DEFINIR/i);
  const text = (await page.locator('#detalhes').innerText()).toUpperCase();
  for (const p of ['[HORÁRIO A DEFINIR]', '[LOCAL A DEFINIR]', '[ENDEREÇO A DEFINIR]']) assert.ok(text.includes(p), p);
});

await scenario('música só toca por clique e alterna', {}, async (page) => {
  await page.addInitScript(() => {
    const Real = window.AudioContext;
    window.__audio = [];
    window.AudioContext = class extends Real {
      constructor(...a) { super(...a); window.__audio.push(this); }
    };
  });
  await page.goto(URL);
  assert.equal(await page.evaluate(() => window.__audio.length), 0, 'houve autoplay');
  await page.getByRole('button', { name: 'Tocar música' }).click();
  await page.waitForFunction(() => window.__audio[0]?.state === 'running');
  await page.getByRole('button', { name: 'Pausar música' }).click();
  await page.waitForFunction(() => window.__audio[0].state === 'suspended');
});

await scenario('convite publicado: sem marcas de lugar, cada recorte limpo carregado e em todos os pontos', {}, async (page) => {
  const ready = readdirSync(new globalThis.URL('../public/assets/cocorico/limpos', import.meta.url)).filter((f) => f.endsWith('.png'));
  const used = Object.values(config).filter((s) => s.character).length;
  const asked = [];
  page.on('request', (r) => r.url().includes('/assets/cocorico/') && asked.push(r.url().split('/assets/cocorico/')[1]));
  await page.goto(URL);
  assert.equal(await page.locator('[data-state="placeholder"]').count(), 0);
  const slots = page.locator('[data-slot]');
  assert.equal(await slots.count(), used);
  for (let i = 0; i < used; i++) {
    await slots.nth(i).scrollIntoViewIfNeeded();
    await page.waitForTimeout(150);
  }
  await page.waitForLoadState('networkidle');
  assert.deepEqual([...new Set(asked)].sort(), ready.map((f) => `limpos/${f}`).sort());
  const images = await page.locator('[data-slot] img').evaluateAll((list) => list.map((i) => i.complete && i.naturalWidth > 0));
  assert.deepEqual(images, Array(used).fill(true));
});

for (const [label, when, expected] of [
  ['contagem em andamento', '2027-04-08T22:59:30-03:00', /Falta pouquinho/],
  ['no dia: mensagem festiva', '2027-04-10T09:00:00-03:00', /É hoje!/],
  ['depois do dia', '2027-04-12T09:00:00-03:00', /Que festa gostosa/],
]) {
  await scenario(label, { timezoneId: 'America/Sao_Paulo' }, async (page) => {
    await page.clock.install({ time: new Date(when) });
    await page.goto(URL);
    assert.match(await page.locator('#contagem-titulo').innerText(), expected);
    if (label === 'contagem em andamento') {
      assert.match(await page.getByRole('timer').getAttribute('aria-label'), /Faltam 1 dia, 1 hora/);
      const signs = page.locator('#contagem ul');
      const before = await signs.textContent();
      await page.clock.runFor(2000);
      assert.notEqual(await signs.textContent(), before, 'os segundos não andaram');
    }
  });
}

await scenario('alvos de toque com pelo menos 44 px em 360', { viewport: { width: 360, height: 740 } }, async (page) => {
  await page.goto(URL);
  await page.getByRole('link', { name: 'Ir direto para data e local' }).click();
  await page.waitForTimeout(900);
  const small = await page.evaluate(() =>
    [...document.querySelectorAll('button, a:not(.skip-link)')]
      .map((e) => ({ t: (e.getAttribute('aria-label') || e.textContent).trim().slice(0, 40), w: e.offsetWidth, h: e.offsetHeight }))
      .filter((e) => e.w < 44 || e.h < 43),
  );
  assert.deepEqual(small, []);
});

await browser.close();
console.log(failed ? `${failed} cenário(s) com falha` : 'todos os cenários passaram');
process.exitCode = failed ? 1 : 0;
