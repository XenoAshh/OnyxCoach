import type { AnalyzedMove } from '../types/chess';

export function EvalGraph({
  moves,
  activePly,
  onSelectPly
}: {
  moves: AnalyzedMove[];
  activePly?: number;
  onSelectPly: (ply: number) => void;
}) {
  if (moves.length === 0) return null;

  const width = 420;
  const height = 94;
  const midY = height / 2;

  const pts = [
    { ply: 0, y: midY, dotColor: null as string | null },
    ...moves.map((m) => {
      const y = height - (m.winProbAfter / 100) * (height - 12) - 6;
      let dotColor: string | null = null;
      if (m.classification === 'blunder') dotColor = '#ef4444';
      else if (m.classification === 'mistake' || m.classification === 'miss') dotColor = '#fb923c';
      else if (m.classification === 'brilliant') dotColor = '#2dd4bf';
      else if (m.classification === 'great') dotColor = '#60a5fa';
      return { ply: m.ply, y, dotColor };
    })
  ];

  const total = Math.max(1, pts.length - 1);
  const coords = pts.map((p, i) => ({
    ...p,
    x: (i / total) * width
  }));

  const linePath = coords
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;

  return (
    <div className="glass-panel section-card" style={{ padding: '14px 16px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 10
        }}
      >
        <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          Advantage Timeline
        </span>
        <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 600 }}>
          Tap dots to jump
        </span>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{
          width: '100%',
          height: 84,
          display: 'block',
          borderRadius: 12,
          background: '#111216',
          border: '1px solid hsla(0, 0%, 100%, 0.1)'
        }}
      >
        <defs>
          <linearGradient id="evalFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fafafa" stopOpacity="0.94" />
            <stop offset="52%" stopColor="#e4e4e7" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#a1a1aa" stopOpacity="0.46" />
          </linearGradient>
        </defs>

        <path d={areaPath} fill="url(#evalFill)" />

        <line
          x1="0"
          y1={midY}
          x2={width}
          y2={midY}
          stroke="hsla(0, 0%, 100%, 0.25)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        <path d={linePath} fill="none" stroke="#ffffff" strokeWidth="1.6" strokeOpacity="0.85" />

        {typeof activePly === 'number' && coords[activePly] && (
          <line
            x1={coords[activePly].x}
            y1={0}
            x2={coords[activePly].x}
            y2={height}
            stroke="#ffffff"
            strokeWidth="1.6"
          />
        )}

        {coords.map((pt) =>
          pt.dotColor ? (
            <circle
              key={pt.ply}
              cx={pt.x}
              cy={pt.y}
              r={4.1}
              fill={pt.dotColor}
              stroke="#09090b"
              strokeWidth="1.4"
              style={{ cursor: 'pointer' }}
              onClick={() => onSelectPly(pt.ply)}
            />
          ) : null
        )}
      </svg>
    </div>
  );
}
