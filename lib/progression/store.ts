import { create } from 'zustand';

export interface JournalEntry {
  id: string;
  timestamp: string;
  durationMinutes: number;
  tradition: 'zen' | 'theravada' | 'secular';
  moduleId?: string;
  moduleTitle: string;
  reflectionNote?: string;
  calmRating?: number; // 1 to 5
}

export interface ProgressionState {
  totalSessions: number;
  totalMinutes: number;
  currentStage: number; // 1 to 5
  leavesCount: number;
  levelUpTriggered: boolean;
  lastSessionDate: string | null;
  journalEntries: JournalEntry[];

  // Actions
  addSession: (minutes?: number, moduleId?: string, reflectionNote?: string, tradition?: 'zen' | 'theravada' | 'secular') => void;
  addJournalEntry: (entry: Omit<JournalEntry, 'id' | 'timestamp'>) => void;
  deleteJournalEntry: (id: string) => void;
  setStage: (stage: number) => void;
  addLeaf: (count?: number) => void;
  resetLevelUp: () => void;
  hydrate: () => void;
  resetProgress: () => void;
}

const STORAGE_KEY = 'aura_bodhi_progression';

// Helper to determine stage from session count
export function calculateStage(sessions: number): number {
  if (sessions >= 15) return 5;
  if (sessions >= 9) return 4;
  if (sessions >= 5) return 3;
  if (sessions >= 2) return 2;
  return 1;
}

// Default beginner progression (Stage 2 with sample initial reflection)
const DEFAULT_INITIAL_STATE = {
  totalSessions: 2,
  totalMinutes: 15,
  currentStage: 2,
  leavesCount: 12,
  levelUpTriggered: false,
  lastSessionDate: null as string | null,
  journalEntries: [
    {
      id: 'entry-seed-1',
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      durationMinutes: 10,
      tradition: 'zen' as const,
      moduleId: 'mod-1',
      moduleTitle: 'Foundational Stillness (Shikantaza)',
      reflectionNote: 'Noticed subtle tension in shoulders settling around minute 4. Breath became effortless.',
      calmRating: 5,
    },
    {
      id: 'entry-seed-2',
      timestamp: new Date(Date.now() - 172800000).toISOString(),
      durationMinutes: 5,
      tradition: 'theravada' as const,
      moduleId: 'mod-2',
      moduleTitle: 'Sati (Mindful Noting) of Anicca',
      reflectionNote: 'Direct observation of tactile sensations arising and dissolving.',
      calmRating: 4,
    },
  ],
};

export const useProgressionStore = create<ProgressionState>((set, get) => ({
  totalSessions: DEFAULT_INITIAL_STATE.totalSessions,
  totalMinutes: DEFAULT_INITIAL_STATE.totalMinutes,
  currentStage: DEFAULT_INITIAL_STATE.currentStage,
  leavesCount: DEFAULT_INITIAL_STATE.leavesCount,
  levelUpTriggered: false,
  lastSessionDate: DEFAULT_INITIAL_STATE.lastSessionDate,
  journalEntries: DEFAULT_INITIAL_STATE.journalEntries,

  addSession: (minutes = 5, moduleId = 'mod-1', reflectionNote = '', tradition = 'zen') => {
    const current = get();
    const newSessions = current.totalSessions + 1;
    const newMinutes = current.totalMinutes + Math.max(1, minutes);
    const newStage = calculateStage(newSessions);
    const newLeaves = current.leavesCount + Math.floor(Math.random() * 3 + 2); // 2 to 4 new leaves per session
    const didLevelUp = newStage > current.currentStage;
    const nowIso = new Date().toISOString();

    const newJournalEntry: JournalEntry = {
      id: `entry-${Date.now()}`,
      timestamp: nowIso,
      durationMinutes: minutes,
      tradition,
      moduleId,
      moduleTitle: moduleId === 'mod-2' ? 'Sati (Mindful Noting)' : moduleId === 'mod-3' ? 'Samatha (Focused Absorption)' : moduleId === 'mod-4' ? 'Metta & Karuna' : 'Shikantaza (Just Sitting)',
      reflectionNote: reflectionNote || 'Completed session with mindful presence.',
      calmRating: 5,
    };

    const nextState = {
      totalSessions: newSessions,
      totalMinutes: newMinutes,
      currentStage: newStage,
      leavesCount: newLeaves,
      levelUpTriggered: didLevelUp,
      lastSessionDate: nowIso,
      journalEntries: [newJournalEntry, ...current.journalEntries].slice(0, 50),
    };

    set(nextState);

    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
      } catch {
        // Ignore
      }
    }
  },

  addJournalEntry: (entry) => {
    const current = get();
    const newEntry: JournalEntry = {
      ...entry,
      id: `entry-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    const nextEntries = [newEntry, ...current.journalEntries].slice(0, 50);
    set({ journalEntries: nextEntries });

    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        const parsed = saved ? JSON.parse(saved) : {};
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...parsed, journalEntries: nextEntries }));
      } catch {
        // Ignore
      }
    }
  },

  deleteJournalEntry: (id: string) => {
    const current = get();
    const nextEntries = current.journalEntries.filter(e => e.id !== id);
    set({ journalEntries: nextEntries });

    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        const parsed = saved ? JSON.parse(saved) : {};
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...parsed, journalEntries: nextEntries }));
      } catch {
        // Ignore
      }
    }
  },

  setStage: (stage: number) => {
    const clampedStage = Math.max(1, Math.min(5, stage));
    const current = get();
    const didLevelUp = clampedStage > current.currentStage;
    
    // Scale leaves appropriately with preview stage if needed
    const minLeavesForStage = clampedStage === 1 ? 4 : clampedStage === 2 ? 12 : clampedStage === 3 ? 28 : clampedStage === 4 ? 50 : 80;
    const nextLeaves = Math.max(current.leavesCount, minLeavesForStage);

    set({
      currentStage: clampedStage,
      leavesCount: nextLeaves,
      levelUpTriggered: didLevelUp,
    });
  },

  addLeaf: (count = 1) => {
    set(state => ({ leavesCount: state.leavesCount + count }));
  },

  resetLevelUp: () => {
    set({ levelUpTriggered: false });
  },

  hydrate: () => {
    if (typeof window === 'undefined') return;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        set({
          totalSessions: parsed.totalSessions ?? 2,
          totalMinutes: parsed.totalMinutes ?? 15,
          currentStage: parsed.currentStage ?? calculateStage(parsed.totalSessions ?? 2),
          leavesCount: parsed.leavesCount ?? 12,
          lastSessionDate: parsed.lastSessionDate ?? null,
          journalEntries: parsed.journalEntries ?? DEFAULT_INITIAL_STATE.journalEntries,
        });
      }
    } catch {
      // Ignore
    }
  },

  resetProgress: () => {
    const resetState = {
      totalSessions: 0,
      totalMinutes: 0,
      currentStage: 1,
      leavesCount: 3,
      levelUpTriggered: false,
      lastSessionDate: null,
      journalEntries: [],
    };
    set(resetState);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(resetState));
      } catch {
        // Ignore
      }
    }
  },
}));
