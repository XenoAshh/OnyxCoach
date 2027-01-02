import { useEffect, useState } from 'react';
import { CalendarCheck, CheckCircle2, Search, Shuffle, Sparkles, Upload, Clock, ChevronRight, X } from 'lucide-react';
import type { ChessComProfile, EloBracket, ImportedGameMeta } from '../types/chess';
import type { AnalysisProgress } from '../engine/gameAnalyzer';
import { apiUrl } from '../engine/apiConfig';
import onyxLogo from '../assets/onyx-logo.png';

const ELO_OPTIONS: Array<{ id: EloBracket; title: string; range: string }> = [
  { id: 'beginner', title: 'Beginner', range: '< 800' },
  { id: 'intermediate', title: 'Rising', range: '800–1300' },
  { id: 'club', title: 'Club', range: '1300–1800' },
  { id: 'advanced', title: 'Advanced', range: '1800+' }
];

function formatRelativeDate(epochSec?: number): string {
  if (!epochSec) return 'Recent';
  const d = new Date(epochSec * 1000);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function getPlayerOutcome(g: ImportedGameMeta, username: string): 'win' | 'loss' | 'draw' {
  const lower = username.trim().toLowerCase();
  const isBlack = g.black.username.toLowerCase() === lower;
  const side = isBlack ? g.black : g.white;
  if (side.result === 'win') return 'win';
  if (['checkmated', 'resigned', 'timeout', 'abandoned', 'lose'].includes(side.result)) return 'loss';
  return 'draw';
}

export function HomeScreen({
  elo,
  onChangeElo,
  analyzing,
  progress,
  onCancelAnalysis,
  onStartGameReview,
  dailyLoading = false,
  dailyError = null,
  dailyCompletedToday = false,
  onLaunchDaily
}: {
  elo: EloBracket;
  onChangeElo: (e: EloBracket) => void;
  analyzing: boolean;
  progress: AnalysisProgress | null;
  onCancelAnalysis: () => void;
  onStartGameReview: (pgn: string, meta?: ImportedGameMeta, username?: string) => void;
  dailyLoading?: boolean;
  dailyError?: string | null;
  dailyCompletedToday?: boolean;
  onLaunchDaily?: (mode?: 'today' | 'shuffle') => void;
}) {
  const [username, setUsername] = useState(() => localStorage.getItem('gc_chesscom_user') || '');
  const [loadingGames, setLoadingGames] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [profile, setProfile] = useState<ChessComProfile | null>(null);
  const [games, setGames] = useState<ImportedGameMeta[]>([]);
  const [showPgnBox, setShowPgnBox] = useState(false);
  const [pgnInput, setPgnInput] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('gc_chesscom_user');
    if (saved && games.length === 0) {
      void fetchPlayerGames(saved);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchPlayerGames = async (nameToLoad?: string) => {
    const target = (nameToLoad ?? username).trim();
    if (!target) {
      setErrorMsg('Enter your Chess.com username to pull your latest games.');
      return;
    }

    setLoadingGames(true);
    setErrorMsg(null);

    try {
      const res = await fetch(apiUrl(`/api/chesscom/player/${encodeURIComponent(target)}`));
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not load that Chess.com profile.');
        setLoadingGames(false);
        return;
      }

      setProfile(data.profile);
      setGames(data.games || []);
      localStorage.setItem('gc_chesscom_user', target);

      const bestRating =
        data.profile?.ratings?.rapid ||
        data.profile?.ratings?.blitz ||
        data.profile?.ratings?.bullet;
      if (bestRating) {
        if (bestRating < 800) onChangeElo('beginner');
        else if (bestRating < 1300) onChangeElo('intermediate');
        else if (bestRating < 1800) onChangeElo('club');
        else onChangeElo('advanced');
      }
    } catch {
      setErrorMsg('Could not reach Chess.com right now. Paste a PGN below to review immediately.');
    } finally {
      setLoadingGames(false);
    }
  };

  const handleLoadPgn = async () => {
    const trimmed = pgnInput.trim();
    if (!trimmed) {
      setErrorMsg('Paste a PGN or Lichess game URL first.');
      return;
    }

    setErrorMsg(null);
    const lichessMatch = trimmed.match(/lichess\.org\/([a-zA-Z0-9]{8,12})/);
    if (lichessMatch) {
      setLoadingGames(true);
      try {
        const res = await fetch(apiUrl(`/api/lichess/game/${lichessMatch[1]}`));
        const data = await res.json();
        if (!res.ok || !data.pgn) {
          setErrorMsg(data.error || 'Could not fetch Lichess game.');
          setLoadingGames(false);
          return;
        }
        setLoadingGames(false);
        onStartGameReview(data.pgn);
      } catch {
        setLoadingGames(false);
        setErrorMsg('Failed to fetch Lichess game.');
      }
      return;
    }

    onStartGameReview(trimmed);
  };

  const pct = progress
    ? Math.round((progress.completed / Math.max(1, progress.total)) * 100)
    : 0;

  return (
    <main className="home-wrap group-fade">
      <div className="bento-grid two-col">
        {/* Hero Brand Bento Card (Pic 4 Liquid Glass Knight Logo + OnyxCoach) */}
        <header className="glass-panel brand-bento bento-span-2">
          <div className="brand-logo-frame">
            <img src={onyxLogo} alt="OnyxCoach liquid glass knight logo" />
          </div>
          <div style={{ minWidth: 0 }}>
            <h1 className="brand-title">OnyxCoach</h1>
            <p className="brand-subtitle">
              Spot missed tactics and blunders fast — unlimited reviews tuned to your rating.
            </p>
          </div>
        </header>

        {/* Active Analysis Progress Bento */}
        {analyzing && (
          <section className="glass-panel section-card bento-span-2 group-fade" aria-live="polite">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                <Sparkles size={18} color="#fafafa" style={{ flexShrink: 0 }} />
                <strong style={{ fontSize: '0.96rem', color: 'var(--text-primary)' }}>
                  {progress?.stage === 'refining'
                    ? 'Double-checking critical blunders…'
                    : progress?.stage === 'finalizing'
                      ? 'Preparing your move-by-move coach…'
                      : 'Analyzing every move on your device…'}
                </strong>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={onCancelAnalysis}
                aria-label="Cancel analysis"
                style={{ height: 36, minWidth: 36, padding: 0 }}
              >
                <X size={16} />
              </button>
            </div>
            <div
              style={{
                width: '100%',
                height: 8,
                borderRadius: 999,
                background: 'hsla(0, 0%, 100%, 0.12)',
                overflow: 'hidden'
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 999,
                  background: 'linear-gradient(90deg, #a1a1aa 0%, #f4f4f5 55%, #ffffff 100%)',
                  transformOrigin: 'left center',
                  transform: `scaleX(${Math.max(0.08, pct / 100)})`,
                  transition: 'transform 220ms var(--ease-liquid)'
                }}
              />
            </div>
            <p className="num-slashed" style={{ margin: '10px 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
              {progress ? `${progress.completed} of ${progress.total} positions (${pct}%)` : 'Starting chess engine…'}
            </p>
          </section>
        )}

        {/* Chess.com Username Importer Bento */}
        <section className="glass-panel section-card bento-span-2">
          <div className="section-label">
            <label htmlFor="chesscom-user-input" className="section-title">
              Review Chess.com Games Now
            </label>
            <span className="section-hint">Unlimited</span>
          </div>
          <form
            className="search-row"
            onSubmit={(e) => {
              e.preventDefault();
              void fetchPlayerGames();
            }}
          >
            <input
              id="chesscom-user-input"
              className="glass-input"
              placeholder="Chess.com username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoCapitalize="none"
              autoCorrect="off"
            />
            <button
              type="submit"
              className="primary-cta"
              disabled={loadingGames || analyzing}
              style={{ width: 'auto', minHeight: 46, padding: '0 16px', fontSize: '0.9rem' }}
            >
              <Search size={16} />
              <span>{loadingGames ? 'Loading…' : 'Load'}</span>
            </button>
          </form>

          {errorMsg && (
            <p role="alert" style={{ margin: '12px 0 0', fontSize: '0.84rem', color: '#fecaca', fontWeight: 500 }}>
              {errorMsg}
            </p>
          )}

          {profile && (
            <div
              className="glass-subcard"
              style={{
                marginTop: 14,
                padding: '12px 14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                {profile.avatar && (
                  <img
                    src={profile.avatar}
                    alt={profile.username}
                    style={{ width: 38, height: 38, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }}
                  />
                )}
                <div style={{ minWidth: 0 }}>
                  <strong style={{ fontSize: '0.95rem', display: 'block' }}>{profile.username}</strong>
                  <div className="num-slashed" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                    {profile.ratings.rapid ? `Rapid ${profile.ratings.rapid}` : ''}
                    {profile.ratings.blitz ? ` · Blitz ${profile.ratings.blitz}` : ''}
                    {profile.ratings.bullet ? ` · Bullet ${profile.ratings.bullet}` : ''}
                  </div>
                </div>
              </div>
              <span className="num-slashed" style={{ fontSize: '0.8rem', color: 'var(--text-primary)', fontWeight: 700, whiteSpace: 'nowrap' }}>
                {games.length} recent
              </span>
            </div>
          )}

          {games.length > 0 && (
            <div className="game-list" style={{ marginTop: 12 }}>
              {games.slice(0, 12).map((g) => {
                const outcome = getPlayerOutcome(g, profile?.username || username);
                return (
                  <button
                    key={g.id}
                    type="button"
                    className="game-card"
                    disabled={analyzing}
                    onClick={() => onStartGameReview(g.pgn, g, profile?.username || username)}
                  >
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <span className={`result-badge ${outcome}`}>
                          {outcome === 'win' ? 'Won' : outcome === 'loss' ? 'Lost' : 'Draw'}
                        </span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'capitalize', fontWeight: 600 }}>
                          <Clock size={12} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                          {g.timeClass}
                        </span>
                        <span className="num-slashed" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          {formatRelativeDate(g.endTime)}
                        </span>
                      </div>
                      <div
                        className="num-slashed"
                        style={{
                          marginTop: 7,
                          fontSize: '0.9rem',
                          fontWeight: 600,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                        }}
                      >
                        {g.white.username} ({g.white.rating}) vs {g.black.username} ({g.black.rating})
                      </div>
                    </div>
                    <ChevronRight size={18} color="#d4d4d8" style={{ flexShrink: 0 }} />
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Coach Level Bento */}
        <section className="glass-panel section-card">
          <div className="section-label">
            <h2 className="section-title">Coach Level</h2>
            <span className="section-hint">ELO Style</span>
          </div>
          <div className="elo-chips">
            {ELO_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`elo-chip ${elo === opt.id ? 'active' : ''}`}
                onClick={() => onChangeElo(opt.id)}
              >
                <span className="elo-chip-title">{opt.title}</span>
                <span className="elo-chip-range num-slashed">{opt.range}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Paste PGN / Lichess Bento */}
        <section className="glass-panel section-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div className="section-label">
              <h2 className="section-title">Import PGN or Link</h2>
              <Upload size={16} color="#d4d4d8" />
            </div>
            <p style={{ margin: '0 0 14px', fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              Paste raw PGN moves or a Lichess game URL to review any game right away.
            </p>
          </div>

          {!showPgnBox ? (
            <button
              type="button"
              className="secondary-cta"
              style={{ width: '100%', minHeight: 44 }}
              onClick={() => setShowPgnBox(true)}
            >
              <Upload size={15} />
              <span>Paste PGN / Link</span>
            </button>
          ) : (
            <div className="group-fade" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <textarea
                className="glass-input"
                rows={4}
                placeholder="Paste PGN moves or https://lichess.org/..."
                value={pgnInput}
                onChange={(e) => setPgnInput(e.target.value)}
                style={{ height: 'auto', padding: '12px 14px', fontSize: '0.86rem', resize: 'vertical', lineHeight: 1.45 }}
              />
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="primary-cta"
                  disabled={analyzing}
                  onClick={handleLoadPgn}
                  style={{ minHeight: 44, fontSize: '0.9rem', flex: 1 }}
                >
                  Analyze Now
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  style={{ height: 44 }}
                  onClick={() => setShowPgnBox(false)}
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </section>

        {onLaunchDaily && (
          <section className="bento-card bento-span-2 daily-review-banner" aria-label="Daily Tactical Puzzle">
            <div className="daily-review-left">
              <div className="daily-review-icon-box" aria-hidden="true">
                {dailyCompletedToday ? <CheckCircle2 size={20} color="#81b64c" /> : <CalendarCheck size={20} color="#f5b841" />}
              </div>
              <div className="daily-review-copy">
                <div className="daily-review-eyebrow">
                  <span>{dailyCompletedToday ? 'Completed Today' : 'Daily Puzzle'}</span>
                </div>
                <strong className="daily-review-title">Sharpen one tactic every day</strong>
                <span className="daily-review-sub">
                  Fresh puzzle rotation with 3-step Hint support
                </span>
              </div>
            </div>

            <div className="daily-review-actions">
              <button
                type="button"
                className="icon-btn daily-shuffle-btn"
                disabled={dailyLoading}
                onClick={() => onLaunchDaily('shuffle')}
                title="Try a different daily puzzle"
              >
                <Shuffle size={15} />
                <span>New</span>
              </button>
              <button
                type="button"
                className="emerald-3d-btn daily-play-btn"
                disabled={dailyLoading}
                onClick={() => onLaunchDaily('today')}
              >
                <span>{dailyLoading ? 'Loading…' : dailyCompletedToday ? 'Replay' : 'Solve'}</span>
                <ChevronRight size={16} />
              </button>
            </div>

            {dailyError && (
              <div role="alert" className="daily-review-error">
                {dailyError}
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
