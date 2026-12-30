import type { MoveClassification } from '../types/chess';

export const CLASSIFICATION_META: Record<
  MoveClassification,
  { label: string; bg: string; fg: string; textColor: string; symbol: string }
> = {
  brilliant: { label: 'Brilliant', bg: '#14b8a6', fg: '#ffffff', textColor: '#2dd4bf', symbol: '!!' },
  great: { label: 'Great', bg: '#3b82f6', fg: '#ffffff', textColor: '#60a5fa', symbol: '!' },
  best: { label: 'Best', bg: '#65a30d', fg: '#ffffff', textColor: '#a3e635', symbol: '★' },
  excellent: { label: 'Excellent', bg: '#84cc16', fg: '#0f172a', textColor: '#bef264', symbol: '👍' },
  good: { label: 'Good', bg: '#5a8f69', fg: '#ffffff', textColor: '#86efac', symbol: '✓' },
  book: { label: 'Book', bg: '#b47b44', fg: '#ffffff', textColor: '#fbbf24', symbol: '📖' },
  inaccuracy: { label: 'Inaccuracy', bg: '#eab308', fg: '#0f172a', textColor: '#facc15', symbol: '?!' },
  mistake: { label: 'Mistake', bg: '#f97316', fg: '#ffffff', textColor: '#fb923c', symbol: '?' },
  miss: { label: 'Miss', bg: '#f87171', fg: '#ffffff', textColor: '#fca5a5', symbol: '✕' },
  blunder: { label: 'Blunder', bg: '#ef4444', fg: '#ffffff', textColor: '#f87171', symbol: '??' }
};

export function ClassificationBadge({
  classification,
  size = 22
}: {
  classification: MoveClassification;
  size?: number;
}) {
  const meta = CLASSIFICATION_META[classification];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-label={meta.label}
      style={{ flexShrink: 0 }}
    >
      <circle cx="12" cy="12" r="11" fill={meta.bg} stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
      {classification === 'best' && (
        <path
          d="M12 5.4L13.9 9.5L18.4 10.1L15.1 13.2L15.9 17.7L12 15.5L8.1 17.7L8.9 13.2L5.6 10.1L10.1 9.5L12 5.4Z"
          fill={meta.fg}
        />
      )}
      {classification === 'good' && (
        <path
          d="M7 12.4L10.3 15.7L17.2 8.8"
          fill="none"
          stroke={meta.fg}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {classification === 'miss' && (
        <path
          d="M8 8L16 16M16 8L8 16"
          stroke={meta.fg}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      )}
      {classification === 'book' && (
        <path
          d="M6.5 7.5C8.5 7.5 10.5 8 12 9C13.5 8 15.5 7.5 17.5 7.5V16.2C15.5 16.2 13.5 16.7 12 17.6C10.5 16.7 8.5 16.2 6.5 16.2V7.5Z"
          fill="none"
          stroke={meta.fg}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      )}
      {classification === 'excellent' && (
        <text
          x="12"
          y="16"
          textAnchor="middle"
          fontSize="11.5"
          fontWeight="800"
          fill={meta.fg}
        >
          ✓+
        </text>
      )}
      {['brilliant', 'great', 'inaccuracy', 'mistake', 'blunder'].includes(classification) && (
        <text
          x="12"
          y="16.2"
          textAnchor="middle"
          fontSize={meta.symbol.length > 1 ? '11.5' : '14'}
          fontWeight="900"
          fontFamily="Inter, sans-serif"
          fill={meta.fg}
        >
          {meta.symbol}
        </text>
      )}
    </svg>
  );
}
