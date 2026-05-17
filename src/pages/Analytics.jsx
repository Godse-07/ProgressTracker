import { useApp } from '../store/AppContext';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  Legend,
} from 'recharts';
import HeatmapCalendar from '../components/ui/HeatmapCalendar';
import { todayKey } from '../hooks/helpers';

const TOOLTIP_STYLE = {
  contentStyle: { background: '#1a1a1f', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#e2e8f0', fontSize: 12 },
  labelStyle: { color: '#94a3b8', marginBottom: 4 },
};

function ChartCard({ title, sub, children }) {
  return (
    <div className="card">
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 20, fontWeight: 700 }}>{title}</div>
        {sub && <div style={{ fontSize: 12, color: 'var(--muted)' }}>{sub}</div>}
      </div>
      {children}
    </div>
  );
}

export default function Analytics() {
  const { state } = useApp();
  const { dailyScores, jobApplications, skills } = state;

  // ── Daily score line chart (last 30 days) ────────────────────────────
  const lineData = (() => {
    const days = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      days.push({
        date: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
        score: dailyScores[key] || 0,
      });
    }
    return days;
  })();

  // ── Applications per week (last 12 weeks) ────────────────────────────
  const barData = (() => {
    const weeks = [];
    for (let i = 11; i >= 0; i--) {
      const weekStart = new Date();
      weekStart.setDate(weekStart.getDate() - weekStart.getDay() - i * 7);
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 6);
      const label = weekStart.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
      const count = jobApplications.filter(j => {
        const d = new Date(j.dateApplied);
        return d >= weekStart && d <= weekEnd;
      }).length;
      weeks.push({ week: label, apps: count });
    }
    return weeks;
  })();

  // ── Radar chart data ──────────────────────────────────────────────────
  const radarData = Object.entries(skills).map(([name, d]) => ({
    subject: name.length > 14 ? name.slice(0, 14) + '…' : name,
    rating: d.rating,
    target: d.target,
    fullMark: 10,
  }));

  // ── Quick stats ───────────────────────────────────────────────────────
  const totalApps   = jobApplications.length;
  const offers      = jobApplications.filter(j => j.stage === 'offer').length;
  const rejected    = jobApplications.filter(j => j.stage === 'rejected').length;
  const activeDays  = Object.values(dailyScores).filter(s => s > 0).length;
  const avgScore    = activeDays ? Math.round(Object.values(dailyScores).reduce((a, b) => a + b, 0) / activeDays) : 0;

  return (
    <div className="page-content">
      <div style={{ marginBottom: 24 }}>
        <h1 className="section-title">Analytics</h1>
        <p className="section-sub">Data-driven insight into your job switch journey.</p>
      </div>

      {/* Quick stats */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        {[
          { label: 'Total Applications', value: totalApps, color: 'var(--indigo)' },
          { label: 'Offers Received',    value: offers,    color: 'var(--green)' },
          { label: 'Rejected',           value: rejected,  color: 'var(--red)' },
          { label: 'Avg Daily Score',    value: `${avgScore}%`, color: '#fbbf24' },
        ].map(({ label, value, color }) => (
          <div key={label} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 38, fontWeight: 800, color, lineHeight: 1 }}>{value}</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Line chart */}
      <ChartCard title="Daily Score (Last 30 Days)" sub="Higher = more tasks completed that day">
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={lineData} margin={{ top: 4, right: 12, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 10 }} interval={4} />
            <YAxis domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 10 }} />
            <Tooltip {...TOOLTIP_STYLE} formatter={(v) => [`${v}%`, 'Score']} />
            <Line
              type="monotone" dataKey="score"
              stroke="#6366f1" strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: '#6366f1', stroke: '#fff', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Bar chart */}
      <ChartCard title="Applications per Week (Last 12 Weeks)" sub="Track your application velocity">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={barData} margin={{ top: 4, right: 12, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="week" tick={{ fill: '#64748b', fontSize: 10 }} />
            <YAxis allowDecimals={false} tick={{ fill: '#64748b', fontSize: 10 }} />
            <Tooltip {...TOOLTIP_STYLE} formatter={(v) => [v, 'Applications']} />
            <Bar dataKey="apps" fill="#a3e635" radius={[4, 4, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Radar chart */}
      <ChartCard title="Skill Levels vs Targets" sub="Current rating (indigo) vs your personal target (green)">
        <ResponsiveContainer width="100%" height={320}>
          <RadarChart data={radarData} margin={{ top: 10, right: 40, bottom: 10, left: 40 }}>
            <PolarGrid stroke="rgba(255,255,255,0.07)" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
            <PolarRadiusAxis domain={[0, 10]} tick={{ fill: '#64748b', fontSize: 8 }} tickCount={6} />
            <Radar name="Current" dataKey="rating" stroke="#6366f1" fill="#6366f1" fillOpacity={0.25} strokeWidth={2} />
            <Radar name="Target"  dataKey="target"  stroke="#a3e635" fill="#a3e635" fillOpacity={0.08} strokeWidth={1.5} strokeDasharray="4 2" />
            <Tooltip {...TOOLTIP_STYLE} />
            <Legend wrapperStyle={{ fontSize: 12, color: '#94a3b8', paddingTop: 8 }} />
          </RadarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Full-year heatmap */}
      <div className="card">
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 20, fontWeight: 700 }}>Full Year Activity Heatmap</div>
          <div style={{ fontSize: 12, color: 'var(--muted)' }}>Every active day in the last 52 weeks</div>
        </div>
        <HeatmapCalendar dailyScores={dailyScores} weeks={52} />
      </div>
    </div>
  );
}
