import { createContext, useContext, useReducer, useEffect } from 'react';
import { DEFAULT_STATE } from '../data/defaults';

const STORAGE_KEY = 'levelup_state_v2';

// ─── Load from localStorage ───────────────────────────────────────────────
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const saved = JSON.parse(raw);
    // Deep merge with defaults to ensure new fields exist
    return {
      ...DEFAULT_STATE,
      ...saved,
      goals:   { ...DEFAULT_STATE.goals,   ...saved.goals },
      questor: { ...DEFAULT_STATE.questor, ...saved.questor },
      skills:  { ...DEFAULT_STATE.skills,  ...saved.skills },
    };
  } catch { return DEFAULT_STATE; }
}

// ─── Reducer ──────────────────────────────────────────────────────────────
function reducer(state, action) {
  switch (action.type) {

    // Goals
    case 'SET_GOALS':
      return { ...state, goals: { ...state.goals, ...action.payload } };

    // Daily Tasks
    case 'ADD_TASK':
      return { ...state, dailyTasks: [...state.dailyTasks, action.payload] };
    case 'UPDATE_TASK': {
      const tasks = state.dailyTasks.map(t =>
        t.id === action.payload.id ? { ...t, ...action.payload } : t
      );
      return { ...state, dailyTasks: tasks };
    }
    case 'DELETE_TASK':
      return { ...state, dailyTasks: state.dailyTasks.filter(t => t.id !== action.payload) };
    case 'SET_DAILY_SCORE': {
      return {
        ...state,
        dailyScores: { ...state.dailyScores, [action.payload.date]: action.payload.score }
      };
    }

    // Job Applications
    case 'ADD_JOB':
      return { ...state, jobApplications: [...state.jobApplications, action.payload] };
    case 'UPDATE_JOB': {
      const jobs = state.jobApplications.map(j =>
        j.id === action.payload.id ? { ...j, ...action.payload } : j
      );
      return { ...state, jobApplications: jobs };
    }
    case 'DELETE_JOB':
      return { ...state, jobApplications: state.jobApplications.filter(j => j.id !== action.payload) };

    // Skills
    case 'UPDATE_SKILL': {
      const { skill, rating } = action.payload;
      return {
        ...state,
        skills: {
          ...state.skills,
          [skill]: { ...state.skills[skill], rating }
        }
      };
    }

    // Questor
    case 'COMPLETE_QUEST': {
      const { date, questId, xp } = action.payload;
      const existing = state.questor.completedQuests[date] || [];
      if (existing.includes(questId)) return state;
      return {
        ...state,
        questor: {
          ...state.questor,
          xp: state.questor.xp + xp,
          completedQuests: {
            ...state.questor.completedQuests,
            [date]: [...existing, questId]
          }
        }
      };
    }
    case 'COMPLETE_BOSS': {
      const { weekKey, bossId, xp } = action.payload;
      if (state.questor.completedBosses[weekKey]) return state;
      return {
        ...state,
        questor: {
          ...state.questor,
          xp: state.questor.xp + xp,
          completedBosses: { ...state.questor.completedBosses, [weekKey]: bossId }
        }
      };
    }
    case 'SET_QUEST_INDICES':
      return {
        ...state,
        questor: {
          ...state.questor,
          currentQuestIdx: action.payload.questIdx,
          currentBossIdx:  action.payload.bossIdx,
          lastQuestDate:   action.payload.date,
          lastBossWeek:    action.payload.weekKey,
        }
      };
    case 'SET_WHY_REASON':
      return { ...state, goals: { ...state.goals, whyReason: action.payload } };

    // Weekly Reviews
    case 'ADD_WEEKLY_REVIEW':
      return { ...state, weeklyReviews: [...state.weeklyReviews, action.payload] };
    case 'UPDATE_WEEKLY_REVIEW': {
      const reviews = state.weeklyReviews.map(r =>
        r.weekKey === action.payload.weekKey ? { ...r, ...action.payload } : r
      );
      // If not found, add it
      const found = state.weeklyReviews.some(r => r.weekKey === action.payload.weekKey);
      return {
        ...state,
        weeklyReviews: found ? reviews : [...state.weeklyReviews, action.payload]
      };
    }

    default: return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);

  // Persist on every state change
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch { /* quota exceeded */ }
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
