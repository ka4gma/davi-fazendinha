import type { Party } from '../config/party.ts';

export type Countdown =
  | { status: 'counting'; days: number; hours: number; minutes: number; seconds: number }
  | { status: 'today' }
  | { status: 'past' };

/** Monta a data no fuso local. `new Date('2027-04-10')` seria UTC e cairia no dia 9 no Brasil. */
export function localDate(date: string, time: string | null = null): Date {
  const [y, m, d] = date.split('-').map(Number);
  const [h, min] = (time ?? '00:00').split(':').map(Number);
  return new Date(y, m - 1, d, h, min, 0, 0);
}

export function getCountdown(now: Date, party: Pick<Party, 'date' | 'time'>): Countdown {
  const left = localDate(party.date, party.time).getTime() - now.getTime();
  if (left > 0) {
    const s = Math.ceil(left / 1000);
    return {
      status: 'counting',
      days: Math.floor(s / 86400),
      hours: Math.floor(s / 3600) % 24,
      minutes: Math.floor(s / 60) % 60,
      seconds: s % 60,
    };
  }
  const endOfDay = localDate(party.date);
  endOfDay.setDate(endOfDay.getDate() + 1);
  return { status: now < endOfDay ? 'today' : 'past' };
}

export const formatLongDate = (date: string) =>
  new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }).format(localDate(date));

export const weekdayName = (date: string) =>
  new Intl.DateTimeFormat('pt-BR', { weekday: 'long' }).format(localDate(date));

export const monthName = (date: string) =>
  new Intl.DateTimeFormat('pt-BR', { month: 'long' }).format(localDate(date));

export const whatsappMessage = (party: Pick<Party, 'childName' | 'date'>) =>
  `Olá! Quero confirmar minha presença no aniversário do ${party.childName}, no dia ${formatLongDate(party.date)}.`;

export function whatsappUrl(party: Pick<Party, 'childName' | 'date' | 'whatsapp'>): string | null {
  let digits = (party.whatsapp ?? '').replace(/\D/g, '');
  if (digits.length === 10 || digits.length === 11) digits = `55${digits}`;
  if (digits.length < 12 || digits.length > 15) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(whatsappMessage(party))}`;
}

export function mapsLink(party: Pick<Party, 'venue' | 'address' | 'mapsUrl'>): string | null {
  if (party.mapsUrl) return party.mapsUrl;
  if (!party.address) return null;
  const query = [party.venue, party.address].filter(Boolean).join(', ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
