import { useState } from 'react';
import { useApp } from '../store/AppContext';
import ProgressRing from '../components/ui/ProgressRing';
import HeatmapCalendar from '../components/ui/HeatmapCalendar';
import {
  calcOverallStreak, calcReadiness, calcWeeklyAvgScore,
  daysBetween, getLevelFromXP, getXPProgress, todayKey
} from '../hooks/helpers';
import { TrendingUp, Target, Calendar, Flame, Edit2, Check, Zap, Award, Clock } from 'lucide-react';

function StatCard({ icon: Icon, label, value, sub, color = 'var(--indigo)', accent }) {
  return (
    <div className="card fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={17} style={{ color }} />
        </div>
        <span style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 500 }}>{label}</span>
      </div>
      <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 36, fontWeight: 800, lineHeight: 1, color: accent || 'var(--text)' }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: 'var(--muted)' }}>{sub}</div>}
    </div>
  );
}

export default function Dashboard({ onNav }) {
  const { state, dispatch } = useApp();
  const { goals, dailyScores, questor, skills } = state;

  const [editingGoals, setEditingGoals] = useState(false);
  const [draftGoals, setDraftGoals] = useState({ targetCTC: goals.targetCTC, currentCTC: goals.currentCTC });

  const today = todayKey();
  const streak = calcOverallStreak(dailyScores);
  const readiness = calcReadiness(skills);
  const weeklyAvg = calcWeeklyAvgScore(dailyScores);
  const daysOnJourney = daysBetween(goals.startDate || today, new Date());
  const level = getLevelFromXP(questor.xp);
  const xpProgress = getXPProgress(questor.xp);
  const todayScore = dailyScores[today] || 0;

  const ctcProgress = Math.min(100, Math.round(((goals.currentCTC - goals.currentCTC) / (goals.targetCTC - goals.currentCTC)) * 100));
  const readinessToTarget = Math.min(100, Math.round((readiness / 80) * 100));

  // Estimated weeks to goal based on weekly avg
  const estWeeks = weeklyAvg > 10 ? Math.max(1, Math.round((100 - readiness) / (weeklyAvg / 10))) : '—';

  function saveGoals() {
    dispatch({ type: 'SET_GOALS', payload: { targetCTC: Number(draftGoals.targetCTC), currentCTC: Number(draftGoals.currentCTC) } });
    setEditingGoals(false);
  }

  return (
    <div className="page-content">
      <div style={{ marginBottom: 28 }}>
        <h1 className="section-title">Your Journey Dashboard</h1>
        <p className="section-sub">Track every step from {goals.currentCTC} LPA → {goals.targetCTC}+ LPA</p>
      </div>

      {/* Top stat cards */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        <StatCard icon={Flame}    label="Overall Streak"      value={`${streak}d`}       sub="consecutive active days"        color="#fbbf24" accent="#fbbf24" />
        <StatCard icon={Zap}      label="Today's Score"       value={`${todayScore}%`}   sub="tasks done today"               color="var(--green)" accent="var(--green)" />
        <StatCard icon={Calendar} label="Days on Journey"     value={daysOnJourney}      sub={`since ${goals.startDate}`}     color="var(--indigo)" />
        <StatCard icon={TrendingUp} label="Weekly Avg Score"  value={`${weeklyAvg}%`}    sub="last 7 active days"             color="#a78bfa" accent="#a78bfa" />
      </div>

      {/* Main rings + goals row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 300px', gap: 20, marginBottom: 24, alignItems: 'start' }}>

        {/* Readiness ring */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, padding: 28 }}>
          <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 16, fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Readiness Score</div>
          <ProgressRing radius={72} stroke={10} progress={readiness} color="var(--indigo)" size={180}>
            <div>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 42, fontWeight: 800, color: 'var(--text)', lineHeight: 1 }}>{readiness}%</div>
              <div style={{ fontSize: 11, color: 'var(--muted)' }}>overall</div>
            </div>
          </ProgressRing>
          <div style={{ fontSize: 12, color: 'var(--muted)', textAlign: 'center' }}>Based on your current skill ratings. Target 80%+ to be interview-ready.</div>
          <button className="btn btn-ghost" style={{ fontSize: 12 }} onClick={() => onNav('skills')}>Improve Skills →</button>
        </div>

        {/* XP / Level ring */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, padding: 28 }}>
          <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 16, fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>XP Level</div>
          <ProgressRing radius={72} stroke={10} progress={xpProgress} color="#a78bfa" size={180}>
            <div>
              <div style={{ fontSize: 28 }}>{level.badge}</div>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 20, fontWeight: 800, color: '#a78bfa', lineHeight: 1 }}>{level.name}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)' }}>{questor.xp} XP</div>
            </div>
          </ProgressRing>
          <div style={{ fontSize: 12, color: 'var(--muted)', textAlign: 'center' }}>Complete daily quests to level up. Next level at {level.maxXP} XP.</div>
          <button className="btn btn-ghost" style={{ fontSize: 12 }} onClick={() => onNav('questor')}>View Quests →</button>
        </div>

        {/* Goal & timeline card */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 16, fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>CTC Goal</div>
            <button className="btn btn-ghost" style={{ padding: '4px 8px', fontSize: 11 }} onClick={() => setEditingGoals(!editingGoals)}>
              <Edit2 size={11} /> Edit
            </button>
          </div>

          {editingGoals ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div>
                <label style={{ fontSize: 11, color: 'var(--muted)', display: 'block', marginBottom: 4 }}>Current CTC (LPA)</label>
                <input type="number" value={draftGoals.currentCTC} onChange={e => setDraftGoals(p => ({ ...p, currentCTC: e.target.value }))} min={1} max={50} />
              </div>
              <div>
                <label style={{ fontSize: 11, color: 'var(--muted)', display: 'block', marginBottom: 4 }}>Target CTC (LPA)</label>
                <input type="number" value={draftGoals.targetCTC} onChange={e => setDraftGoals(p => ({ ...p, targetCTC: e.target.value }))} min={1} max={100} />
              </div>
              <button className="btn btn-primary" onClick={saveGoals}><Check size={13} /> Save</button>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 14, color: 'var(--muted)' }}>CURRENT</span>
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 32, fontWeight: 800, color: 'var(--text)' }}>{goals.currentCTC} LPA</span>
              </div>
              <div style={{ height: 1, background: 'var(--border)' }} />
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 14, color: 'var(--muted)' }}>TARGET</span>
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 32, fontWeight: 800, color: 'var(--green)' }}>{goals.targetCTC}+ LPA</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--muted)', display: 'flex', gap: 6, alignItems: 'center' }}>
                <Clock size={12} />
                Est. timeline: <strong style={{ color: 'var(--text)' }}>{estWeeks === '—' ? 'Start grinding!' : `${estWeeks} weeks`}</strong>
              </div>
              <div style={{ fontSize: 11, color: 'var(--muted)' }}>
                Based on {weeklyAvg}% weekly avg score
              </div>
            </>
          )}
        </div>
      </div>

      {/* Heatmap */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 20, fontWeight: 700 }}>Activity Heatmap</div>
            <div style={{ fontSize: 12, color: 'var(--muted)' }}>Daily score history — last 26 weeks</div>
          </div>
          <span className="badge badge-indigo">{streak} 🔥 streak</span>
        </div>
        <HeatmapCalendar dailyScores={dailyScores} weeks={26} />
      </div>

      {/* Quick actions */}
      <div className="grid-3">
        {[
          { label: 'Log Today\'s Tasks', sub: 'Mark your daily progress', btn: 'Open Tasks', page: 'daily', icon: '✅', color: 'var(--green)' },
          { label: 'Update Job Pipeline', sub: 'Track your applications', btn: 'Open Pipeline', page: 'pipeline', icon: '📨', color: 'var(--indigo)' },
          { label: 'Complete a Quest', sub: `${questor.xp} XP earned so far`, btn: 'View Quests', page: 'questor', icon: '⚔️', color: '#f87171' },
        ].map(({ label, sub, btn, page, icon, color }) => (
          <div key={page} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ fontSize: 28 }}>{icon}</div>
            <div>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)' }}>{sub}</div>
            </div>
            <button className="btn btn-ghost" style={{ fontSize: 12, alignSelf: 'flex-start', color }} onClick={() => onNav(page)}>{btn} →</button>
          </div>
        ))}
      </div>
    </div>
  );
}
