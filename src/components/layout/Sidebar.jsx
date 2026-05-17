import {
  LayoutDashboard, CheckSquare, Briefcase, Brain,
  Sword, BarChart3, BookOpen, TrendingUp, Flame, Star
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard',     label: 'Dashboard',    icon: LayoutDashboard },
  { id: 'daily',         label: 'Daily Tasks',  icon: CheckSquare },
  { id: 'pipeline',      label: 'Job Pipeline', icon: Briefcase },
  { id: 'skills',        label: 'Skills',       icon: Brain },
  { id: 'questor',       label: 'Questor',      icon: Sword },
  { id: 'analytics',     label: 'Analytics',    icon: BarChart3 },
  { id: 'weekly',        label: 'Weekly Review',icon: BookOpen },
];

export default function Sidebar({ activePage, onNav }) {
  return (
    <aside className="sidebar">
      {/* Logo */}
      <div style={{ padding: '20px 16px 12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, #6366f1, #a78bfa)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, boxShadow: '0 4px 14px rgba(99,102,241,0.5)',
            flexShrink: 0,
          }}>⚡</div>
          <div className="logo-text">
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, fontWeight: 800, letterSpacing: '0.05em', color: 'var(--text)', lineHeight: 1 }}>LEVELUP</div>
            <div style={{ fontSize: 10, color: 'var(--muted)', fontWeight: 500 }}>Daily → 7+ LPA</div>
          </div>
        </div>
      </div>

      <div className="divider" style={{ margin: '4px 0 8px' }} />

      {/* Nav */}
      <nav style={{ flex: 1 }}>
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            id={`nav-${id}`}
            className={`nav-item ${activePage === id ? 'active' : ''}`}
            onClick={() => onNav(id)}
            style={{ width: '100%', textAlign: 'left', background: 'none', display: 'flex', alignItems: 'center', gap: 10 }}
          >
            <Icon size={16} strokeWidth={2} />
            <span className="nav-label">{label}</span>
          </button>
        ))}
      </nav>

      {/* Bottom info */}
      <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Star size={13} style={{ color: 'var(--indigo)' }} />
          <span style={{ fontSize: 11, color: 'var(--muted)' }} className="nav-label">Target: 7+ LPA 🎯</span>
        </div>
      </div>
    </aside>
  );
}
