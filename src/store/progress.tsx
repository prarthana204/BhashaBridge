import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { LanguageCode } from '../data/types';

// -------- Types --------

export interface Badge {
  id: string;
  name: string;
  icon: string;
  desc: string;
}

export interface ProgressState {
  nativeLang: LanguageCode | null;
  xp: number;
  streak: number;
  lastActiveDay: string | null;      // yyyy-mm-dd
  completedConversations: string[];  // conversation ids
  bookmarks: string[];               // conversation ids
  downloads: string[];               // destination ids
  recentDestinations: string[];      // destination ids, most-recent first
  badges: string[];                  // badge ids
  answered: number;
  correct: number;
}

const STORAGE_KEY = 'bhashabridge.progress.v1';

const initial: ProgressState = {
  nativeLang: null,
  xp: 0,
  streak: 0,
  lastActiveDay: null,
  completedConversations: [],
  bookmarks: [],
  downloads: [],
  recentDestinations: [],
  badges: [],
  answered: 0,
  correct: 0,
};

export const ALL_BADGES: Badge[] = [
  { id: 'first-steps', name: 'First Steps', icon: '👣', desc: 'Complete your first conversation' },
  { id: 'quick-learner', name: 'Quick Learner', icon: '⚡', desc: 'Earn 100 XP' },
  { id: 'explorer', name: 'Explorer', icon: '🧭', desc: 'Visit 2 destinations' },
  { id: 'sharp', name: 'Sharp', icon: '🎯', desc: 'Answer 10 practice questions correctly' },
  { id: 'streak-3', name: 'On Fire', icon: '🔥', desc: 'Reach a 3-day streak' },
  { id: 'collector', name: 'Collector', icon: '⭐', desc: 'Bookmark 3 conversations' },
];

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

function daysBetween(a: string, b: string): number {
  const da = new Date(a + 'T00:00:00');
  const db = new Date(b + 'T00:00:00');
  return Math.round((db.getTime() - da.getTime()) / 86400000);
}

export function levelFromXp(xp: number): { level: number; into: number; span: number } {
  // Level n needs 100*n cumulative-ish; simple curve.
  let level = 1;
  let remaining = xp;
  let span = 100;
  while (remaining >= span) {
    remaining -= span;
    level += 1;
    span = 100 + (level - 1) * 50;
  }
  return { level, into: remaining, span };
}

function load(): ProgressState {
  if (typeof localStorage === 'undefined') return initial;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initial;
    return { ...initial, ...JSON.parse(raw) };
  } catch {
    return initial;
  }
}

// -------- Context --------

interface Store {
  state: ProgressState;
  setNativeLang: (code: LanguageCode) => void;
  addXp: (amount: number) => void;
  recordAnswer: (correct: boolean) => void;
  completeConversation: (id: string) => void;
  toggleBookmark: (id: string) => void;
  toggleDownload: (destId: string) => void;
  visitDestination: (destId: string) => void;
  reset: () => void;
}

const StoreContext = createContext<Store | null>(null);

function computeBadges(s: ProgressState): string[] {
  const earned = new Set(s.badges);
  if (s.completedConversations.length >= 1) earned.add('first-steps');
  if (s.xp >= 100) earned.add('quick-learner');
  if (s.recentDestinations.length >= 2) earned.add('explorer');
  if (s.correct >= 10) earned.add('sharp');
  if (s.streak >= 3) earned.add('streak-3');
  if (s.bookmarks.length >= 3) earned.add('collector');
  return [...earned];
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ProgressState>(load);

  // Streak bookkeeping on mount.
  useEffect(() => {
    setState((s) => {
      const today = todayStr();
      if (s.lastActiveDay === today) return s;
      let streak = s.streak;
      if (s.lastActiveDay) {
        const gap = daysBetween(s.lastActiveDay, today);
        streak = gap === 1 ? s.streak + 1 : gap > 1 ? 1 : s.streak;
      } else {
        streak = 1;
      }
      const next = { ...s, streak, lastActiveDay: today };
      return { ...next, badges: computeBadges(next) };
    });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore quota errors */
    }
  }, [state]);

  const store = useMemo<Store>(() => {
    const mutate = (fn: (s: ProgressState) => ProgressState) =>
      setState((s) => {
        const next = fn(s);
        return { ...next, badges: computeBadges(next) };
      });

    return {
      state,
      setNativeLang: (code) => mutate((s) => ({ ...s, nativeLang: code })),
      addXp: (amount) => mutate((s) => ({ ...s, xp: s.xp + amount })),
      recordAnswer: (correct) =>
        mutate((s) => ({
          ...s,
          answered: s.answered + 1,
          correct: s.correct + (correct ? 1 : 0),
          xp: s.xp + (correct ? 10 : 0),
        })),
      completeConversation: (id) =>
        mutate((s) =>
          s.completedConversations.includes(id)
            ? s
            : { ...s, completedConversations: [...s.completedConversations, id], xp: s.xp + 25 },
        ),
      toggleBookmark: (id) =>
        mutate((s) => ({
          ...s,
          bookmarks: s.bookmarks.includes(id)
            ? s.bookmarks.filter((x) => x !== id)
            : [...s.bookmarks, id],
        })),
      toggleDownload: (destId) =>
        mutate((s) => ({
          ...s,
          downloads: s.downloads.includes(destId)
            ? s.downloads.filter((x) => x !== destId)
            : [...s.downloads, destId],
        })),
      visitDestination: (destId) =>
        mutate((s) => ({
          ...s,
          recentDestinations: [destId, ...s.recentDestinations.filter((x) => x !== destId)].slice(0, 8),
        })),
      reset: () => setState({ ...initial, nativeLang: state.nativeLang }),
    };
  }, [state]);

  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
