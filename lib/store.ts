"use client";

import { useSyncExternalStore } from "react";
import { CARDS, type Card } from "./cards";
import type { Article, Post, Reply } from "./content";
import { defaultCardId } from "./date";

// The whole demo lives in localStorage. Replace this module with real API calls when a backend is added.
const KEY = "21ofcups-demo-v1";

export type Booking = { id: string; session: string; date: string; time: string; note: string };
export type State = {
  user: { name: string; email: string; since: string; active: boolean } | null;
  favCards: number[];
  favArticles: string[];
  done: Record<string, string>;
  progress: Record<string, number>;
  lastPractice: string | null;
  journal: Record<string, { card: number; text: string }>;
  bookings: Booking[];
  posts: Post[];
  replies: Record<string, Reply[]>;
  likes: string[];
  reported: string[];
  hidden: string[];
  schedule: Record<string, { card: number; message: string }>;
  articles: Article[];
};

const EMPTY: State = {
  user: null, favCards: [], favArticles: [], done: {}, progress: {}, lastPractice: null, journal: {}, bookings: [],
  posts: [], replies: {}, likes: [], reported: [], hidden: [], schedule: {}, articles: [],
};

let state: State = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    state = raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY;
  } catch {
    state = EMPTY;
  }
}

function snapshot(): State {
  if (!loaded) {
    loaded = true;
    read();
  }
  return state;
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) {
      read();
      fn();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", onStorage);
  };
}

export function update(patch: (s: State) => Partial<State>) {
  const current = snapshot();
  state = { ...current, ...patch(current) };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private mode or full storage: the demo keeps working in memory.
  }
  listeners.forEach((l) => l());
}

export function reset() {
  update(() => EMPTY);
}

export function useStore(): State {
  return useSyncExternalStore(subscribe, snapshot, () => EMPTY);
}

const noop = () => () => {};
/** False during server render and hydration, true afterwards. */
export function useReady(): boolean {
  return useSyncExternalStore(noop, () => true, () => false);
}

export function toggle<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
}

export function cardFor(s: State, key: string): { card: Card; message: string } {
  const planned = s.schedule[key];
  const card = CARDS[planned ? planned.card : defaultCardId(key)];
  return { card, message: planned?.message || card.message };
}
