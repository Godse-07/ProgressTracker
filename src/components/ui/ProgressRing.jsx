export default function ProgressRing({
  radius = 54,
  stroke = 8,
  progress = 0,
  color = '#6366f1',
  bg = 'var(--surface2)',
  children,
  size,
}) {
  const r = radius;
  const norm = stroke;
  const svgSize = size || (r + norm) * 2;
  const center = svgSize / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (Math.min(progress, 100) / 100) * circ;

  return (
    <div style={{ position: 'relative', width: svgSize, height: svgSize, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width={svgSize} height={svgSize} className="ring-svg" style={{ position: 'absolute', top: 0, left: 0 }}>
        <circle
          className="ring-track"
          cx={center} cy={center} r={r}
          strokeWidth={norm}
          stroke={bg}
        />
        <circle
          className="ring-fill"
          cx={center} cy={center} r={r}
          strokeWidth={norm}
          stroke={color}
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 6px ${color}88)` }}
        />
      </svg>
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        {children}
      </div>
    </div>
  );
}
