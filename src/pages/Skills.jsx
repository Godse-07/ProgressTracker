import { useApp } from '../store/AppContext';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip
} from 'recharts';
import { TrendingUp, TrendingDown, Minus, AlertCircle } from 'lucide-react';

const SKILL_COLORS = {
  lagging:  { bar: '#f87171', label: 'Lagging', icon: TrendingDown, color: '#f87171' },
  moderate: { bar: '#fbbf24', label: 'On Track', icon: Minus, color: '#fbbf24' },
  strong:   { bar: '#a3e635', label: 'Strong',   icon: TrendingUp, color: '#a3e635' },
};

function getStatus(rating, target) {
  const gap = target - rating;
  if (gap >= 4) return 'lagging';
  if (gap >= 2) return 'moderate';
  return 'strong';
}

function SkillCard({ name, data, onChange }) {
  const { rating, target, icon, color } = data;
  const status = getStatus(rating, target);
  const cfg = SKILL_COLORS[status];
  const pct = (rating / 10) * 100;

  return (
    <div className="skill-card">
      <div style={{ display: 'flex', justify: 'space-between', alignItems: 'center', marginBottom: 12, gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
          <span style={{ fontSize: 22 }}>{icon}</span>
          <div>
            <div style={{ fontWeight: 600, fontSize: 13 }}>{name}</div>
            <div style={{ fontSize: 10, color: 'var(--muted)' }}>Target: {target}/10</div>
          </div>
        </div>
        <div>
          <span className="badge" style={{ background: `${cfg.color}22`, color: cfg.color, fontSize: 10 }}>
            {cfg.label}
          </span>
        </div>
      </div>

      {/* Rating number */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
        <span style={{ fontSize: 11, color: 'var(--muted)' }}>Self-rating</span>
        <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 28, fontWeight: 800, color: cfg.bar, lineHeight: 1 }}>
          {rating}<span style={{ fontSize: 14, color: 'var(--muted)' }}>/10</span>
        </span>
      </div>

      {/* Bar */}
      <div className="skill-bar-track">
        <div className="skill-bar-fill" style={{ width: `${pct}%`, background: cfg.bar }} />
      </div>

      {/* Slider */}
      <input
        type="range"
        min={1} max={10} step={1}
        value={rating}
        onChange={e => onChange(Number(e.target.value))}
        style={{ marginTop: 10, width: '100%',
          '--range-color': color,
        }}
        title={`${name}: ${rating}/10`}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: 'var(--muted)', marginTop: 2 }}>
        <span>1</span><span>5</span><span>10</span>
      </div>

      {status === 'lagging' && (
        <div style={{ marginTop: 10, fontSize: 11, color: '#f87171', display: 'flex', alignItems: 'center', gap: 4, background: 'rgba(248,113,113,0.08)', padding: '6px 10px', borderRadius: 8 }}>
          <AlertCircle size={11} /> Needs attention — {target - rating} points to target
        </div>
      )}
    </div>
  );
}

export default function Skills() {
  const { state, dispatch } = useApp();
  const { skills } = state;

  const skillEntries = Object.entries(skills);
  const radarData = skillEntries.map(([name, d]) => ({ subject: name.length > 12 ? name.slice(0, 12) + '…' : name, A: d.rating, fullMark: 10 }));

  const lagging  = skillEntries.filter(([n, d]) => getStatus(d.rating, d.target) === 'lagging').length;
  const moderate = skillEntries.filter(([n, d]) => getStatus(d.rating, d.target) === 'moderate').length;
  const strong   = skillEntries.filter(([n, d]) => getStatus(d.rating, d.target) === 'strong').length;
  const avg      = Math.round(skillEntries.reduce((a, [, d]) => a + d.rating, 0) / skillEntries.length * 10) / 10;

  return (
    <div className="page-content">
      <div style={{ marginBottom: 24 }}>
        <h1 className="section-title">Skill Tracker</h1>
        <p className="section-sub">Rate yourself weekly. Honest self-assessment builds the right preparation plan.</p>
      </div>

      {/* Summary cards */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        {[
          { label: 'Average Rating', value: `${avg}/10`, color: 'var(--indigo)' },
          { label: 'Strong Skills', value: strong, color: 'var(--green)' },
          { label: 'On Track', value: moderate, color: '#fbbf24' },
          { label: 'Need Work', value: lagging, color: 'var(--red)' },
        ].map(({ label, value, color }) => (
          <div key={label} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 38, fontWeight: 800, color, lineHeight: 1 }}>{value}</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 24, alignItems: 'start' }}>
        {/* Skill grid */}
        <div className="grid-auto">
          {skillEntries.map(([name, data]) => (
            <SkillCard
              key={name}
              name={name}
              data={data}
              onChange={val => dispatch({ type: 'UPDATE_SKILL', payload: { skill: name, rating: val } })}
            />
          ))}
        </div>

        {/* Radar chart */}
        <div className="card" style={{ position: 'sticky', top: 80 }}>
          <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Skill Radar</div>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
              <PolarGrid stroke="rgba(255,255,255,0.07)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
              <PolarRadiusAxis domain={[0, 10]} tick={{ fill: '#64748b', fontSize: 8 }} tickCount={6} />
              <Radar name="Skills" dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.25} strokeWidth={2} dot={{ fill: '#6366f1', r: 3 }} />
              <Tooltip contentStyle={{ background: '#1a1a1f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, color: '#e2e8f0', fontSize: 12 }} />
            </RadarChart>
          </ResponsiveContainer>
          <div style={{ marginTop: 12, fontSize: 12, color: 'var(--muted)', textAlign: 'center' }}>
            Aim to fill the entire polygon. Gaps show where to grind.
          </div>
        </div>
      </div>
    </div>
  );
}
