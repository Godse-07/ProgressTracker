import { useState } from 'react';
import { useApp } from '../store/AppContext';
import { getWeekKey, todayKey } from '../hooks/helpers';
import { BookOpen, Save, ChevronDown, ChevronUp } from 'lucide-react';

const MOODS = [
  { key: 'lazy',   emoji: '😴', label: 'Lazy Week',  color: '#64748b' },
  { key: 'okay',   emoji: '😐', label: 'Okay',        color: '#fbbf24' },
  { key: 'grind',  emoji: '💪', label: 'Grind Mode',  color: '#6366f1' },
  { key: 'beast',  emoji: '🔥', label: 'Beast Mode',  color: '#a3e635' },
];

export default function WeeklyReview() {
  const { state, dispatch } = useApp();
  const { weeklyReviews, dailyScores, dailyTasks, jobApplications } = state;

  const today   = todayKey();
  const weekKey = getWeekKey();
  const dayOfWeek = new Date().getDay(); // 0=Sun

  // Current week review
  const currentReview = weeklyReviews.find(r => r.weekKey === weekKey) || { weekKey, mood: '', journal: '' };
  const [mood,    setMood   ] = useState(currentReview.mood    || '');
  const [journal, setJournal] = useState(currentReview.journal || '');
  const [saved,   setSaved  ] = useState(false);
  const [expanded, setExpanded] = useState(null);

  // Auto-summary: compute stats for the current week
  const weekStart = new Date(weekKey);
  const weekTasksDone = dailyTasks.filter(t => {
    const d = new Date(t.date);
    return d >= weekStart && t.status === 'done';
  }).length;
  const weekApps = jobApplications.filter(j => {
    const d = new Date(j.dateApplied);
    return d >= weekStart;
  }).length;
  const weekScores = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);
    const k = d.toISOString().split('T')[0];
    if (dailyScores[k] !== undefined) weekScores.push(dailyScores[k]);
  }
  const avgWeekScore = weekScores.length
    ? Math.round(weekScores.reduce((a, b) => a + b, 0) / weekScores.length)
    : 0;
  const activeDaysThisWeek = weekScores.filter(s => s > 0).length;

  function save() {
    dispatch({
      type: 'UPDATE_WEEKLY_REVIEW',
      payload: { weekKey, mood, journal, timestamp: new Date().toISOString() }
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  // Past reviews sorted newest first
  const past = [...weeklyReviews].filter(r => r.weekKey !== weekKey).sort((a, b) => b.weekKey.localeCompare(a.weekKey));

  return (
    <div className="page-content">
      <div style={{ marginBottom: 24 }}>
        <h1 className="section-title">Weekly Review</h1>
        <p className="section-sub">Reflect. Learn. Adjust. Every great engineer reviews their week.</p>
      </div>

      {/* Sunday prompt banner */}
      {dayOfWeek === 0 && (
        <div style={{
          background: 'linear-gradient(135deg, rgba(163,230,53,0.12), rgba(99,102,241,0.08))',
          border: '1px solid rgba(163,230,53,0.3)',
          borderRadius: 14,
          padding: '16px 20px',
          marginBottom: 24,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}>
          <span style={{ fontSize: 24 }}>📅</span>
          <div>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, fontWeight: 700, color: 'var(--green)' }}>It's Sunday — Weekly Review Time!</div>
            <div style={{ fontSize: 13, color: 'var(--muted)' }}>Take 5 minutes to reflect on your week and set intentions for the next.</div>
          </div>
        </div>
      )}

      {/* Auto-summary */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 16 }}>
          📊 This Week's Auto-Summary
        </div>
        <div className="grid-4">
          {[
            { label: 'Avg Daily Score', value: `${avgWeekScore}%`, color: avgWeekScore > 70 ? 'var(--green)' : avgWeekScore > 40 ? '#fbbf24' : 'var(--red)' },
            { label: 'Tasks Completed', value: weekTasksDone,     color: 'var(--indigo)' },
            { label: 'Applications Sent', value: weekApps,        color: '#a78bfa' },
            { label: 'Active Days',        value: `${activeDaysThisWeek}/7`, color: '#38bdf8' },
          ].map(({ label, value, color }) => (
            <div key={label} style={{ textAlign: 'center', padding: '14px', background: 'var(--surface2)', borderRadius: 12 }}>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 32, fontWeight: 800, color, lineHeight: 1 }}>{value}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Mood rating */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 16 }}>
          How was this week?
        </div>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {MOODS.map(m => (
            <button
              key={m.key}
              id={`mood-${m.key}`}
              className={`mood-btn ${mood === m.key ? 'selected' : ''}`}
              onClick={() => setMood(m.key)}
            >
              <span>{m.emoji}</span>
              <span className="mood-label" style={{ color: mood === m.key ? m.color : undefined }}>{m.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Journal */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
          Journal 📝
        </div>
        <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 14 }}>
          What did you learn this week? What held you back? What will you do differently?
        </div>
        <textarea
          placeholder="Write freely... There's no right answer. Just honest reflection."
          value={journal}
          onChange={e => setJournal(e.target.value)}
          style={{ height: 160, resize: 'vertical', fontSize: 14, lineHeight: 1.7 }}
        />
        <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
          <button id="save-review-btn" className="btn btn-primary" onClick={save}>
            <Save size={14} /> Save Review
          </button>
          {saved && <span style={{ fontSize: 13, color: 'var(--green)', fontWeight: 600 }}>✓ Saved!</span>}
        </div>
      </div>

      {/* Past reviews */}
      {past.length > 0 && (
        <div>
          <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 14 }}>Past Reviews</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {past.map(r => {
              const m = MOODS.find(m => m.key === r.mood);
              const isOpen = expanded === r.weekKey;
              return (
                <div key={r.weekKey} className="card" style={{ padding: '16px 20px' }}>
                  <div
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                    onClick={() => setExpanded(isOpen ? null : r.weekKey)}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: 20 }}>{m?.emoji || '📅'}</span>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>Week of {r.weekKey}</div>
                        {m && <div style={{ fontSize: 11, color: m.color }}>{m.label}</div>}
                      </div>
                    </div>
                    {isOpen ? <ChevronUp size={16} style={{ color: 'var(--muted)' }} /> : <ChevronDown size={16} style={{ color: 'var(--muted)' }} />}
                  </div>
                  {isOpen && r.journal && (
                    <div style={{ marginTop: 14, fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, borderTop: '1px solid var(--border)', paddingTop: 14, whiteSpace: 'pre-wrap' }}>
                      {r.journal}
                    </div>
                  )}
                  {isOpen && !r.journal && (
                    <div style={{ marginTop: 14, fontSize: 13, color: 'var(--muted)', fontStyle: 'italic' }}>No journal entry for this week.</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
