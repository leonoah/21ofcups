import { CARDS } from "./cards";

/** yyyy-mm-dd in the visitor's own time zone. */
export function dateKey(d: Date = new Date()): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function fromKey(key: string): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d, 12);
}

export function addDays(d: Date, n: number): Date {
  const r = new Date(d);
  r.setDate(r.getDate() + n);
  return r;
}

export function longDate(key: string): string {
  return new Intl.DateTimeFormat("he-IL", { weekday: "long", day: "numeric", month: "long" }).format(fromKey(key));
}

export function shortDate(key: string): string {
  return new Intl.DateTimeFormat("he-IL", { day: "numeric", month: "numeric" }).format(fromKey(key));
}

export function weekday(key: string): string {
  return new Intl.DateTimeFormat("he-IL", { weekday: "short" }).format(fromKey(key));
}

/** Default card for a day. Stepping by 7 (coprime with 22) visits the whole deck before repeating. */
export function defaultCardId(key: string): number {
  const [y, m, d] = key.split("-").map(Number);
  const day = Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  return (day * 7 + 4) % CARDS.length;
}

const SYNODIC = 29.530588853;
/** Approximate moon phase: 0 new, 0.5 full. */
export function moonPhase(d: Date = new Date()): { phase: number; name: string } {
  const days = d.getTime() / 86400000 - Date.UTC(2000, 0, 6, 18, 14) / 86400000;
  const phase = (((days / SYNODIC) % 1) + 1) % 1;
  const names = ["מולד הירח", "חרמש מתמלא", "רבע ראשון", "ירח מתמלא", "ירח מלא", "ירח מתמעט", "רבע אחרון", "חרמש מתמעט"];
  return { phase, name: names[Math.round(phase * 8) % 8] };
}
