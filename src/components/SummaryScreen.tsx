import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  FlipHorizontal2,
  Plus,
  Share2,
  Sparkles
} from 'lucide-react';
import type {
  EloBracket,
  GameReviewSummary,
  MoveClassification,
  PhaseGrade
} from '../types/chess';
import { CoachAvatar, type CoachMood } from './CoachAvatar';
import { CLASSIFICATION_META, ClassificationBadge } from './ClassificationBadge';
import { EvalGraph } from './EvalGraph';
import { apiUrl } from '../engine/apiConfig';

const BREAKDOWN_ORDER: MoveClassification[] = [
  'brilliant',
  'great',
  'best',
  'excellent',
  'good',
  'book',
  'inaccuracy',
  'mistake',
  'miss',
  'blunder'
];

const COLLAPSED_ORDER: MoveClassification[] = [
  'great',
  'best',
  'excellent',
  'mistake',
  'miss',
  'blunder'
];

function PhaseGradePill({ grade }: { grade: PhaseGrade }) {
  const cls: MoveClassification =
    grade === 'great' ? 'great' : grade === 'good' ? 'good' : grade === 'inaccuracy' ? 'inaccuracy' : 'mistake';
  return <ClassificationBadge classification={cls} size={22} />;
}

function useAnimatedNumber(target: number, durationMs = 680) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(target * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs]);
  return val;
}

export function SummaryScreen({
  summary,
  elo,
  onChangeElo,
  onBackHome,
  onFlipBoard,
  onStartReview
}: {
  summary: GameReviewSummary;
  elo: EloBracket;
  onChangeElo: (e: EloBracket) => void;
  onBackHome: () => void;
  onFlipBoard: () => void;
  onStartReview: (startPly?: number) => void;
}) {
  const [expandedStats, setExpandedStats] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [whiteAvatar, setWhiteAvatar] = useState<string | null>(summary.whiteAvatar || null);
  const [blackAvatar, setBlackAvatar] = useState<string | null>(summary.blackAvatar || null);

  // Lazy fetch Chess.com player avatars if missing
  useEffect(() => {
    let active = true;
    if (!whiteAvatar && summary.whiteName && summary.whiteName !== 'White') {
      fetch(apiUrl(`/api/chesscom/avatar/${encodeURIComponent(summary.whiteName)}`))
        .then((r) => r.json())
        .then((d) => {
          if (active && d?.avatar) setWhiteAvatar(d.avatar);
        })
        .catch(() => {});
    }
    if (!blackAvatar && summary.blackName && summary.blackName !== 'Black') {
      fetch(apiUrl(`/api/chesscom/avatar/${encodeURIComponent(summary.blackName)}`))
        .then((r) => r.json())
        .then((d) => {
          if (active && d?.avatar) setBlackAvatar(d.avatar);
        })
        .catch(() => {});
    }
    return () => {
      active = false;
    };
  }, [summary.whiteName, summary.blackName, whiteAvatar, blackAvatar]);

  const animWhiteAcc = useAnimatedNumber(summary.whiteAccuracy);
  const animBlackAcc = useAnimatedNumber(summary.blackAccuracy);
  const animWhiteRat = Math.round(useAnimatedNumber(summary.whiteGameRating));
  const animBlackRat = Math.round(useAnimatedNumber(summary.blackGameRating));

  const visibleRows = expandedStats ? BREAKDOWN_ORDER : COLLAPSED_ORDER;
  const firstKeyMoment = summary.moves.find((m) => m.isKeyMoment)?.ply ?? 1;

  const coachMood: CoachMood =
    summary.headlineQuote.toLowerCase().includes('free') ||
    summary.headlineQuote.toLowerCase().includes('brilliant') ||
    summary.headlineQuote.toLowerCase().includes('checkmate')
      ? 'excited'
      : summary.headlineQuote.toLowerCase().includes('blunder')
        ? 'alert'
        : 'calm';

  const cycleElo = () => {
    const order: EloBracket[] = ['beginner', 'intermediate', 'club', 'advanced'];
    const idx = order.indexOf(elo);
    onChangeElo(order[(idx + 1) % order.length]);
  };

  const handleShare = async () => {
    const text = `OnyxCoach Review: ${summary.whiteName} (${summary.whiteAccuracy.toFixed(1)}%) vs ${summary.blackName} (${summary.blackAccuracy.toFixed(1)}%) — ${summary.openingName}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'OnyxCoach Game Review', text, url: window.location.href });
        return;
      }
      await navigator.clipboard.writeText(`${text}\n${window.location.href}`);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2000);
    } catch {
      // ignore user cancel
    }
  };

  return (
    <div>
      {/* Unified Header */}
      <header className="topbar">
        <button type="button" className="icon-btn" onClick={onBackHome} aria-label="Back to games">
          <ArrowLeft size={18} />
        </button>
        <h1 className="topbar-title">Game Review</h1>
        <div className="topbar-actions">
          <button
            type="button"
            className="pill-btn num-slashed"
            onClick={cycleElo}
            title="Switch ELO coaching level"
          >
            {elo === 'beginner' ? '<800' : elo === 'intermediate' ? '800–1300' : elo === 'club' ? '1300–1800' : '1800+'}
          </button>
          <button type="button" className="icon-btn" onClick={onFlipBoard} aria-label="Flip board">
            <FlipHorizontal2 size={17} />
          </button>
        </div>
      </header>

      <div className="summary-wrap group-fade">
        <div className="bento-grid two-col">
          {/* Lively Coach Bubble Bento */}
          <div className="coach-row bento-span-2 group-fade" style={{ paddingLeft: 0, paddingRight: 0 }}>
            <div className="coach-avatar-wrap">
              <CoachAvatar size={54} mood={coachMood} />
            </div>
            <div className="coach-bubble">
              <p className="coach-body-text hang-quote" style={{ fontSize: '0.95rem', fontWeight: 600 }}>
                “{summary.headlineQuote}”
              </p>
              <span style={{ display: 'block', marginTop: 5, fontSize: '0.78rem', color: 'var(--bubble-muted)', fontWeight: 700 }}>
                {summary.openingName}
              </span>
            </div>
          </div>

          {/* Advantage Timeline Bento */}
          <div className="bento-span-2">
            <EvalGraph
              moves={summary.moves}
              onSelectPly={(ply) => onStartReview(Math.max(1, ply))}
            />
          </div>

          {/* Players & Animated Accuracy Bento */}
          <section className="glass-panel section-card bento-span-2" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="summary-col-grid">
              <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                Players
              </span>
              <div className="player-col">
                <span className="player-name">{summary.whiteName}</span>
                <div className="player-avatar-box white">
                  {whiteAvatar ? <img src={whiteAvatar} alt={summary.whiteName} /> : <span aria-hidden="true">♙</span>}
                </div>
              </div>
              <div className="player-col">
                <span className="player-name">{summary.blackName}</span>
                <div className="player-avatar-box black">
                  {blackAvatar ? <img src={blackAvatar} alt={summary.blackName} /> : <span aria-hidden="true">♟</span>}
                </div>
              </div>
            </div>

            <div className="summary-col-grid">
              <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                Accuracy
              </span>
              <div className="accuracy-box white num-slashed">{animWhiteAcc.toFixed(1)}</div>
              <div className="accuracy-box black num-slashed">{animBlackAcc.toFixed(1)}</div>
            </div>
          </section>

          {/* Move Quality Bento */}
          <section className="glass-panel section-card bento-span-2">
            <div className="section-label" style={{ marginBottom: 6 }}>
              <h2 className="section-title">Move Breakdown</h2>
              <span className="section-hint">White vs Black</span>
            </div>

            {visibleRows.map((cls) => {
              const meta = CLASSIFICATION_META[cls];
              return (
                <div key={cls} className="stats-row">
                  <span className="stats-label">{meta.label}</span>
                  <span className="stats-val num-slashed" style={{ color: meta.textColor }}>
                    {summary.whiteCounts[cls]}
                  </span>
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <ClassificationBadge classification={cls} size={22} />
                  </div>
                  <span className="stats-val num-slashed" style={{ color: meta.textColor }}>
                    {summary.blackCounts[cls]}
                  </span>
                </div>
              );
            })}

            <button
              type="button"
              onClick={() => setExpandedStats((v) => !v)}
              className="icon-btn"
              style={{
                width: '100%',
                marginTop: 10,
                height: 38,
                justifyContent: 'center',
                fontSize: '0.82rem'
              }}
            >
              {expandedStats ? (
                <>
                  <ChevronUp size={16} />
                  <span>Show Less</span>
                </>
              ) : (
                <>
                  <ChevronDown size={16} />
                  <span>Show All 10 Categories</span>
                </>
              )}
            </button>
          </section>

          {/* Game Rating Bento */}
          <section className="glass-panel section-card bento-span-2">
            <div className="summary-col-grid">
              <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                Game Rating
              </span>
              <div className="accuracy-box white num-slashed" style={{ fontSize: '1.05rem' }}>
                {animWhiteRat}
              </div>
              <div className="accuracy-box black num-slashed" style={{ fontSize: '1.05rem' }}>
                {animBlackRat}
              </div>
            </div>
          </section>

          {/* Advanced Stats Bento (Opening, Tactics, Strategy, Endgame — Pic 3!) */}
          <section className="glass-panel section-card bento-span-2">
            <div className="summary-col-grid" style={{ marginBottom: 8 }}>
              <h2 className="section-title">Advanced Stats</h2>
              <span style={{ textAlign: 'center', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                White
              </span>
              <span style={{ textAlign: 'center', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                Black
              </span>
            </div>

            {(['opening', 'tactics', 'strategy', 'endgame'] as const).map((statKey) => (
              <div
                key={statKey}
                className="summary-col-grid"
                style={{
                  padding: '9px 0',
                  borderTop: '1px solid hsla(0, 0%, 100%, 0.08)'
                }}
              >
                <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'capitalize' }}>
                  {statKey}
                </span>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <PhaseGradePill grade={summary.whitePhases[statKey]} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <PhaseGradePill grade={summary.blackPhases[statKey]} />
                </div>
              </div>
            ))}
          </section>

          {/* Pattern Takeaways Bento */}
          {summary.topPatterns.length > 0 && (
            <section className="glass-panel section-card bento-span-2" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.92rem', fontWeight: 700 }}>
                <Sparkles size={16} color="#fafafa" />
                <span>Fix These Patterns Next</span>
              </div>
              {summary.topPatterns.map((p) => (
                <div key={p.label} className="glass-subcard" style={{ padding: '12px 14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <strong style={{ fontSize: '0.88rem', color: p.severity === 'warn' ? '#fecaca' : '#86efac' }}>
                      {p.label}
                    </strong>
                    <span className="num-slashed" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                      {p.count}×
                    </span>
                  </div>
                  <p style={{ margin: '5px 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    {p.tip}
                  </p>
                </div>
              ))}
            </section>
          )}

          {/* Share & New Game Bento Row (Pic 3!) */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }} className="bento-span-2">
            <button type="button" className="secondary-cta" onClick={handleShare}>
              <Share2 size={16} />
              <span>{shareCopied ? 'Copied!' : 'Share'}</span>
            </button>
            <button type="button" className="secondary-cta" onClick={onBackHome}>
              <Plus size={17} />
              <span>New Game</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Start Review CTA */}
      <div className="sticky-footer">
        <div className="sticky-footer-inner">
          <button
            type="button"
            className="primary-cta"
            onClick={() => onStartReview(1)}
          >
            Start Review
          </button>
          {firstKeyMoment > 1 && (
            <button
              type="button"
              className="secondary-cta"
              onClick={() => onStartReview(firstKeyMoment)}
            >
              Fix Key Mistake
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
