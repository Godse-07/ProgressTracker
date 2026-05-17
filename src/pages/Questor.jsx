import { useState, useEffect } from 'react';
import { useApp } from '../store/AppContext';
import { todayKey, getWeekKey, getLevelFromXP, getXPProgress, uid, dailyQuoteIndex } from '../hooks/helpers';
import { DAILY_QUESTS, BOSS_BATTLES, XP_LEVELS, QUOTES } from '../data/defaults';
import { Sword, Shield, Star, CheckCircle2, Edit2, Save, Zap } from 'lucide-react';

function LevelBar({ xp }) {
  const level = getLevelFromXP(xp);
  const pct   = getXPProgress(xp);
  const next  = XP_LEVELS.find(l => l.minXP > xp);
  return (
    <div className="card" style={{ padding: 20, marginBottom: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 32 }}>{level.badge}</span>
          <div>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 22, fontWeight: 800, lineHeight: 1 }}>
              Level {level.level} — {level.name}
            </div>
            <div style={{ fontSize: 12, color: 'var(--muted)' }}>{xp} XP total</div>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, fontWeight: 700, color: 'var(--indigo)' }}>{pct}%</div>
          <div style={{ fontSize: 11, color: 'var(--muted)' }}>{next ? `${next.minXP - xp} XP to ${next.name}` : 'Max Level!'}</div>
        </div>
      </div>
      <div className="xp-bar-track">
        <div className="xp-bar-fill" style={{ width: `${pct}%` }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, gap: 6, flexWrap: 'wrap' }}>
        {XP_LEVELS.map(l => (
          <div key={l.level} style={{ display: 'flex', alignItems: 'center', gap: 4, opacity: xp >= l.minXP ? 1 : 0.35 }}>
            <span style={{ fontSize: 14 }}>{l.badge}</span>
            <span style={{ fontSize: 10, color: xp >= l.minXP ? 'var(--text)' : 'var(--muted)' }}>{l.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Questor() {
  const { state, dispatch } = useApp();
  const { questor, goals } = state;

  const today   = todayKey();
  const weekKey = getWeekKey();

  // Deterministic daily/weekly indices so they don't change mid-day
  const dayNum     = Math.floor(Date.now() / 86400000);
  const weekNum    = Math.floor(Date.now() / (86400000 * 7));
  const questIdx   = dayNum  % DAILY_QUESTS.length;
  const bossIdx    = weekNum % BOSS_BATTLES.length;
  const quoteIdx   = dayNum  % QUOTES.length;

  const dailyQuest = DAILY_QUESTS[questIdx];
  const bossQuest  = BOSS_BATTLES[bossIdx];
  const quote      = QUOTES[quoteIdx];

  const completedToday  = (questor.completedQuests[today]    || []).includes(dailyQuest.id);
  const completedBoss   = !!questor.completedBosses[weekKey];

  // "Why" reason editing
  const [editingWhy, setEditingWhy] = useState(false);
  const [whyDraft, setWhyDraft] = useState(goals.whyReason || '');

  function completeQuest() {
    if (completedToday) return;
    dispatch({ type: 'COMPLETE_QUEST', payload: { date: today, questId: dailyQuest.id, xp: dailyQuest.xp } });
  }

  function completeBoss() {
    if (completedBoss) return;
    dispatch({ type: 'COMPLETE_BOSS', payload: { weekKey, bossId: bossQuest.id, xp: bossQuest.xp } });
  }

  function saveWhy() {
    dispatch({ type: 'SET_WHY_REASON', payload: whyDraft });
    setEditingWhy(false);
  }

  return (
    <div className="page-content">
      <div style={{ marginBottom: 24 }}>
        <h1 className="section-title">Motivational Questor</h1>
        <p className="section-sub">Complete quests. Earn XP. Level up your career.</p>
      </div>

      {/* Level bar */}
      <LevelBar xp={questor.xp} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
        {/* Daily Quest */}
        <div className="quest-card">
          <div style={{ display: 'flex', align: 'center', gap: 8, marginBottom: 16 }}>
            <Sword size={16} style={{ color: 'var(--indigo)' }} />
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 14, fontWeight: 700, color: 'var(--indigo)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Daily Quest</span>
            <span className="badge badge-indigo" style={{ marginLeft: 'auto' }}>+{dailyQuest.xp} XP</span>
          </div>
          <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 24, fontWeight: 800, lineHeight: 1.2, marginBottom: 12 }}>
            {dailyQuest.text}
          </div>
          <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 20 }}>
            Category: <span style={{ color: 'var(--text)' }}>{dailyQuest.category}</span>
          </div>
          {completedToday ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--green)', fontWeight: 600, fontSize: 14 }}>
              <CheckCircle2 size={18} style={{ color: 'var(--green)' }} />
              Quest Complete! +{dailyQuest.xp} XP earned 🎉
            </div>
          ) : (
            <button id="complete-quest-btn" className="btn btn-primary" onClick={completeQuest}>
              <Zap size={14} /> Complete Quest (+{dailyQuest.xp} XP)
            </button>
          )}
        </div>

        {/* Boss Battle */}
        <div className="boss-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Shield size={16} style={{ color: '#f87171' }} />
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 14, fontWeight: 700, color: '#f87171', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Weekly Boss Battle</span>
            <span className="badge badge-red" style={{ marginLeft: 'auto' }}>+{bossQuest.xp} XP</span>
          </div>
          <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 24, fontWeight: 800, lineHeight: 1.2, marginBottom: 12 }}>
            {bossQuest.text}
          </div>
          <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 20 }}>
            This week's big challenge — harder, but worth it.
          </div>
          {completedBoss ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--green)', fontWeight: 600, fontSize: 14 }}>
              <CheckCircle2 size={18} style={{ color: 'var(--green)' }} />
              Boss Defeated! +{bossQuest.xp} XP earned 🏆
            </div>
          ) : (
            <button id="complete-boss-btn" className="btn btn-danger" onClick={completeBoss}>
              <Shield size={14} /> Defeat Boss (+{bossQuest.xp} XP)
            </button>
          )}
        </div>
      </div>

      {/* Quote of the day */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(163,230,53,0.05))',
        border: '1px solid rgba(99,102,241,0.2)',
        borderRadius: 16,
        padding: 28,
        marginBottom: 24,
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -10, left: 16, fontSize: 80, color: 'rgba(99,102,241,0.08)', fontFamily: 'serif', lineHeight: 1 }}>"</div>
        <Star size={14} style={{ color: '#fbbf24', marginBottom: 12 }} />
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 26, fontWeight: 700, lineHeight: 1.3, marginBottom: 8, position: 'relative' }}>
          {quote.text}
        </div>
        {quote.author && (
          <div style={{ fontSize: 12, color: 'var(--muted)' }}>— {quote.author}</div>
        )}
        <div style={{ position: 'absolute', top: 12, right: 16, fontSize: 11, color: 'var(--muted)' }}>Quote of the Day</div>
      </div>

      {/* Why card */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 20, fontWeight: 700 }}>Why Am I Doing This? 💭</div>
            <div style={{ fontSize: 12, color: 'var(--muted)' }}>Your personal reason — read it every day when motivation dips</div>
          </div>
          <button className="btn btn-ghost" style={{ fontSize: 12 }} onClick={() => { setWhyDraft(goals.whyReason); setEditingWhy(!editingWhy); }}>
            <Edit2 size={12} /> {editingWhy ? 'Cancel' : 'Edit'}
          </button>
        </div>

        {editingWhy ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <textarea
              autoFocus
              placeholder="Write your personal reason... e.g. 'I want financial freedom, to take my parents on a trip, to prove that hard work beats background. This 7 LPA job is my ticket out.'"
              value={whyDraft}
              onChange={e => setWhyDraft(e.target.value)}
              style={{ height: 120, resize: 'vertical', fontSize: 14, lineHeight: 1.6 }}
            />
            <button className="btn btn-green" style={{ alignSelf: 'flex-start' }} onClick={saveWhy}>
              <Save size={13} /> Save Reason
            </button>
          </div>
        ) : (
          <div style={{
            fontSize: 15,
            lineHeight: 1.7,
            color: goals.whyReason ? 'var(--text)' : 'var(--muted)',
            fontStyle: goals.whyReason ? 'normal' : 'italic',
            minHeight: 60,
            background: 'var(--surface2)',
            borderRadius: 10,
            padding: '16px 20px',
          }}>
            {goals.whyReason || 'You haven\'t written your "why" yet. Click Edit to add your personal motivation.'}
          </div>
        )}
      </div>

      {/* XP earned this week breakdown */}
      <div className="card" style={{ marginTop: 24 }}>
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 16 }}>
          XP Breakdown
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {Object.entries(questor.completedQuests).slice(-7).reverse().map(([date, qIds]) => {
            const totalXP = qIds.reduce((sum, qId) => {
              const q = DAILY_QUESTS.find(q => q.id === qId);
              return sum + (q ? q.xp : 0);
            }, 0);
            return (
              <div key={date} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'var(--surface2)', borderRadius: 8 }}>
                <div style={{ fontSize: 13 }}>{date}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Zap size={12} style={{ color: '#a78bfa' }} />
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 16, fontWeight: 700, color: '#a78bfa' }}>+{totalXP} XP</span>
                </div>
              </div>
            );
          })}
          {Object.keys(questor.completedQuests).length === 0 && (
            <div style={{ color: 'var(--muted)', fontSize: 13, textAlign: 'center', padding: 20 }}>
              No quests completed yet. Start today! ⚔️
            </div>
          )}
          {Object.entries(questor.completedBosses).map(([wk, bId]) => {
            const b = BOSS_BATTLES.find(b => b.id === bId);
            if (!b) return null;
            return (
              <div key={wk} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'rgba(248,113,113,0.08)', borderRadius: 8, border: '1px solid rgba(248,113,113,0.2)' }}>
                <div style={{ fontSize: 13 }}>🏆 Boss — Week of {wk}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Zap size={12} style={{ color: '#f87171' }} />
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 16, fontWeight: 700, color: '#f87171' }}>+{b.xp} XP</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
