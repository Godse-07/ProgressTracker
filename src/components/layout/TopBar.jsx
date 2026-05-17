import { Flame, Calendar, Zap } from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { calcOverallStreak, getLevelFromXP, todayKey } from '../../hooks/helpers';

export default function TopBar({ activePage }) {
  const { state } = useApp();
  const today = todayKey();
  const streak = calcOverallStreak(state.dailyScores);
  const todayScore = state.dailyScores[today] || 0;
  const level = getLevelFromXP(state.questor.xp);

  const PAGE_TITLES = {
    dashboard: 'Dashboard',
    daily: 'Daily Tasks',
    pipeline: 'Job Pipeline',
    skills: 'Skill Tracker',
    questor: 'Motivational Questor',
    analytics: 'Analytics',
    weekly: 'Weekly Review',
  };

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className="topbar">
      <div>
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 22, fontWeight: 800, letterSpacing: '0.04em', textTransform: 'uppercase', lineHeight: 1 }}>
          {PAGE_TITLES[activePage] || 'LevelUp'}
        </div>
        <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 6 }}>
          <Calendar size={11} />
          {dateStr}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        {/* Streak */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 20, background: 'rgba(251,191,36,0.1)', border: '1px solid rgba(251,191,36,0.2)' }}>
          <Flame size={15} style={{ color: '#fbbf24' }} />
          <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, fontWeight: 700, color: '#fbbf24', lineHeight: 1 }}>{streak}</span>
          <span style={{ fontSize: 11, color: 'var(--muted)' }}>day streak</span>
        </div>

        {/* Today's score */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 20, background: 'rgba(163,230,53,0.1)', border: '1px solid rgba(163,230,53,0.2)' }}>
          <Zap size={14} style={{ color: 'var(--green)' }} />
          <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, fontWeight: 700, color: 'var(--green)', lineHeight: 1 }}>{todayScore}%</span>
          <span style={{ fontSize: 11, color: 'var(--muted)' }}>today</span>
        </div>

        {/* Level badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 20, background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.25)' }}>
          <span style={{ fontSize: 15 }}>{level.badge}</span>
          <div>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 13, fontWeight: 700, color: '#818cf8', lineHeight: 1 }}>{level.name}</div>
            <div style={{ fontSize: 10, color: 'var(--muted)' }}>{state.questor.xp} XP</div>
          </div>
        </div>
      </div>
    </div>
  );
}
