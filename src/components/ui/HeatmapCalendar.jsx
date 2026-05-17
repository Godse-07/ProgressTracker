import { useMemo } from 'react';
import { todayKey } from '../../hooks/helpers';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYS   = ['S','M','T','W','T','F','S'];

function getHeatLevel(score) {
  if (!score || score === 0) return 0;
  if (score < 30) return 1;
  if (score < 60) return 2;
  if (score < 85) return 3;
  return 4;
}

export default function HeatmapCalendar({ dailyScores = {}, weeks = 26 }) {
  const today = new Date();
  const todayStr = todayKey();

  const cols = useMemo(() => {
    const result = [];
    // Start from 'weeks' Sundays ago
    const start = new Date(today);
    start.setDate(start.getDate() - start.getDay() - (weeks - 1) * 7);

    for (let w = 0; w < weeks; w++) {
      const col = [];
      for (let d = 0; d < 7; d++) {
        const date = new Date(start);
        date.setDate(start.getDate() + w * 7 + d);
        if (date > today) { col.push(null); continue; }
        const key = date.toISOString().split('T')[0];
        col.push({ key, score: dailyScores[key] || 0, date });
      }
      result.push(col);
    }
    return result;
  }, [dailyScores, weeks]);

  // Month labels
  const monthLabels = useMemo(() => {
    const labels = [];
    cols.forEach((col, i) => {
      const first = col.find(c => c);
      if (!first) return;
      const m = first.date.getMonth();
      const prev = i > 0 ? cols[i - 1].find(c => c) : null;
      if (!prev || prev.date.getMonth() !== m) {
        labels.push({ idx: i, label: MONTHS[m] });
      }
    });
    return labels;
  }, [cols]);

  return (
    <div style={{ overflow: 'hidden' }}>
      {/* Month labels */}
      <div style={{ display: 'flex', gap: '3px', marginBottom: '4px', marginLeft: '24px', position: 'relative', height: '16px' }}>
        {monthLabels.map(({ idx, label }) => (
          <span
            key={label + idx}
            style={{
              position: 'absolute',
              left: `${idx * 14}px`,
              fontSize: '10px',
              color: 'var(--muted)',
              fontWeight: 500,
              whiteSpace: 'nowrap',
            }}
          >
            {label}
          </span>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '2px' }}>
        {/* Day labels */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', marginRight: '4px' }}>
          {DAYS.map((d, i) => (
            <div key={i} style={{ width: '11px', height: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '8px', color: 'var(--muted)' }}>
              {i % 2 === 1 ? d : ''}
            </div>
          ))}
        </div>

        {/* Grid */}
        <div className="heatmap-grid" style={{ flex: 1 }}>
          {cols.map((col, wi) => (
            <div key={wi} className="heatmap-col">
              {col.map((cell, di) => {
                if (!cell) return <div key={di} style={{ width: 11, height: 11 }} />;
                const level = getHeatLevel(cell.score);
                const isToday = cell.key === todayStr;
                return (
                  <div
                    key={cell.key}
                    className={`heatmap-cell heatmap-${level}`}
                    title={`${cell.key}: ${cell.score}%`}
                    style={isToday ? { outline: '2px solid var(--indigo)', outlineOffset: '1px' } : {}}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px', justifyContent: 'flex-end' }}>
        <span style={{ fontSize: '10px', color: 'var(--muted)' }}>Less</span>
        {[0,1,2,3,4].map(l => (
          <div key={l} className={`heatmap-cell heatmap-${l}`} style={{ cursor: 'default' }} />
        ))}
        <span style={{ fontSize: '10px', color: 'var(--muted)' }}>More</span>
      </div>
    </div>
  );
}
