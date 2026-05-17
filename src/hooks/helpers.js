// ─── Date helpers ─────────────────────────────────────────────────────────
export function todayKey() {
  return new Date().toISOString().split('T')[0];
}

export function getWeekKey(date = new Date()) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - d.getDay()); // Sunday
  return d.toISOString().split('T')[0];
}

export function daysBetween(a, b = new Date()) {
  const msA = new Date(a).getTime();
  const msB = new Date(b).getTime();
  return Math.max(0, Math.floor((msB - msA) / 86400000));
}

export function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function isToday(dateStr) {
  return dateStr === todayKey();
}

// ─── XP/Level helpers ─────────────────────────────────────────────────────
import { XP_LEVELS } from '../data/defaults';

export function getLevelFromXP(xp) {
  for (let i = XP_LEVELS.length - 1; i >= 0; i--) {
    if (xp >= XP_LEVELS[i].minXP) return XP_LEVELS[i];
  }
  return XP_LEVELS[0];
}

export function getXPProgress(xp) {
  const level = getLevelFromXP(xp);
  const range = level.maxXP - level.minXP;
  const progress = xp - level.minXP;
  return Math.min(100, Math.round((progress / range) * 100));
}

// ─── Score helpers ────────────────────────────────────────────────────────
export function calcDailyScore(tasks, dateKey) {
  const todayTasks = tasks.filter(t => t.date === dateKey);
  if (!todayTasks.length) return 0;
  const done = todayTasks.filter(t => t.status === 'done').length;
  return Math.round((done / todayTasks.length) * 100);
}

export function calcWeeklyAvgScore(dailyScores) {
  const keys = Object.keys(dailyScores).slice(-7);
  if (!keys.length) return 0;
  const sum = keys.reduce((acc, k) => acc + (dailyScores[k] || 0), 0);
  return Math.round(sum / keys.length);
}

// ─── Streak helpers ───────────────────────────────────────────────────────
export function calcStreakForCategory(tasks, category) {
  const dates = [...new Set(
    tasks.filter(t => t.category === category && t.status === 'done').map(t => t.date)
  )].sort().reverse();

  if (!dates.length) return 0;

  let streak = 0;
  let cursor = new Date(todayKey());

  for (const d of dates) {
    const diff = daysBetween(d, cursor);
    if (diff <= 1) { streak++; cursor = new Date(d); }
    else break;
  }
  return streak;
}

export function calcOverallStreak(dailyScores) {
  const keys = Object.keys(dailyScores)
    .filter(k => dailyScores[k] > 0)
    .sort()
    .reverse();
  if (!keys.length) return 0;

  let streak = 0;
  let cursor = new Date(todayKey());
  for (const k of keys) {
    const diff = daysBetween(k, cursor);
    if (diff <= 1) { streak++; cursor = new Date(k); }
    else break;
  }
  return streak;
}

// ─── Readiness score ──────────────────────────────────────────────────────
export function calcReadiness(skills) {
  const entries = Object.values(skills);
  if (!entries.length) return 0;
  const avg = entries.reduce((a, s) => a + s.rating, 0) / entries.length;
  return Math.round((avg / 10) * 100);
}

// ─── Unique ID ────────────────────────────────────────────────────────────
export function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

// ─── ID from quote index ──────────────────────────────────────────────────
export function dailyQuoteIndex() {
  const day = Math.floor(Date.now() / 86400000);
  return day;
}
