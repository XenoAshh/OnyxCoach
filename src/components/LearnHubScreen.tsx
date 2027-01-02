import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Check, GraduationCap, List, Play, Sparkles, X } from 'lucide-react';
import { ALL_LEARN_LESSONS, LEARN_SECTIONS } from '../data/learnCurriculum';
import type {
  LearnLesson,
  LearnPieceIcon,
  LearnProgressState,
  LearnSection
} from '../types/learn';
import { playChessSound, triggerHaptic } from '../engine/soundHaptics';
import { CoachAvatar } from './CoachAvatar';

import pieceKingImg from '../assets/learn/piece_king.png';
import pieceQueenImg from '../assets/learn/piece_queen.png';
import pieceRookImg from '../assets/learn/piece_rook.png';
import pieceBishopImg from '../assets/learn/piece_bishop.png';
import pieceKnightImg from '../assets/learn/piece_knight.png';
import piecePawnImg from '../assets/learn/piece_pawn.png';

const PIECE_3D_IMG: Record<LearnPieceIcon, string> = {
  king: pieceKingImg,
  queen: pieceQueenImg,
  rook: pieceRookImg,
  bishop: pieceBishopImg,
  knight: pieceKnightImg,
  pawn: piecePawnImg
};

// Smooth serpentine trail alternating cleanly around flanking 3D white ceramic chess pieces
const LEARN_WINDING_X = [-34, -56, -40, -10, 34, 56, 40, 10, -28, -50];

// Highest mastery at top -> Learn To Play at bottom (climb upward like Chess.com)
const LEARN_SECTIONS_TOP_DOWN = [...LEARN_SECTIONS].reverse();

interface SectionBlockProps {
  section: LearnSection;
  completedSet: Set<string>;
  completedPartSet: Set<string>;
  activeLessonId: string;
  currentNodeRef: React.MutableRefObject<HTMLButtonElement | null>;
  onSelectLesson: (lesson: LearnLesson) => void;
}

const LearnSectionBlock = memo(function LearnSectionBlock({
  section,
  completedSet,
  completedPartSet,
  activeLessonId,
  currentNodeRef,
  onSelectLesson
}: SectionBlockProps) {
  const lessonsTopDown = useMemo(() => [...section.lessons].reverse(), [section.lessons]);
  const secCompleted = useMemo(
    () => section.lessons.filter((l) => completedSet.has(l.id)).length,
    [section.lessons, completedSet]
  );
  const secPct = Math.round((secCompleted / Math.max(1, section.lessons.length)) * 100);

  return (
    <section
      className="learn-section-zone"
      style={
        {
          ['--l-accent' as string]: section.accent,
          ['--l-glow' as string]: section.glow,
          ['--l-a' as string]: section.tileBgA,
          ['--l-b' as string]: section.tileBgB
        } as React.CSSProperties
      }
      aria-label={section.title}
    >
      {/* Subtle Ambient Color Glow & Cozy Rounded Section Banner */}
      <div className="learn-section-glow" aria-hidden="true" />
      <div className="learn-section-banner">
        <div className="learn-section-banner-top">
          <span className="learn-sign-title" style={{ color: section.accent }}>
            {section.title}
          </span>
          <span className="learn-sec-badge num-slashed">
            {secCompleted}/{section.lessons.length}
          </span>
        </div>
        <span className="learn-sign-sub">{section.subtitle}</span>
        <div className="learn-sec-bar" aria-hidden="true">
          <span
            className="learn-sec-bar-fill"
            style={{ width: `${Math.max(secCompleted > 0 ? 6 : 0, secPct)}%`, background: section.nodeTop }}
          />
        </div>
      </div>

      {/* Serpentine Lesson Diamonds + Flanking 3D White Ceramic Chess Pieces */}
      <div className="learn-trail-stack">
        {lessonsTopDown.map((lesson, idx) => {
          const isDone = completedSet.has(lesson.id);
          const isCurrent = !isDone && lesson.id === activeLessonId;
          const partsDone = lesson.parts.filter((pt) => completedPartSet.has(pt.id)).length;
          const inProgress = !isDone && partsDone > 0;
          const offsetX = LEARN_WINDING_X[(lesson.orderInSection - 1) % LEARN_WINDING_X.length];
          const showPiece = idx % 2 === 0;
          const pieceSide = offsetX < 0 ? 'right' : 'left';

          const faceBg = isDone || isCurrent
            ? `linear-gradient(145deg, ${section.nodeTopHi}, ${section.nodeTop})`
            : inProgress
              ? `linear-gradient(145deg, ${section.nodeTop}, ${section.tileBgA})`
              : `linear-gradient(145deg, ${section.tileBgA}, ${section.tileBgB})`;

          const rimBg = isDone || isCurrent ? section.nodeRim : '#0f1215';
          const borderCol = isDone || isCurrent
            ? section.nodeBorder
            : inProgress
              ? section.accent
              : 'rgba(255,255,255,0.16)';

          return (
            <div key={lesson.id} className="learn-lesson-band">
              {showPiece && (
                <div className={`learn-piece-anchor side-${pieceSide}`} aria-hidden="true">
                  <span className="learn-piece-shadow" />
                  <img
                    src={PIECE_3D_IMG[lesson.icon]}
                    alt=""
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    className="learn-piece-3d-img"
                  />
                </div>
              )}

              <div
                className="learn-diamond-lane"
                style={{ transform: `translate3d(${offsetX}px, 0, 0)` }}
              >
                {isCurrent && (
                  <button
                    type="button"
                    className="learn-next-bubble"
                    onClick={() => onSelectLesson(lesson)}
                    aria-label={`${inProgress ? 'Continue' : 'Start'} ${lesson.title}`}
                  >
                    <CoachAvatar size={26} mood="calm" />
                    <span>{inProgress ? 'Continue' : 'Start'}</span>
                  </button>
                )}

                <button
                  ref={
                    isCurrent
                      ? (el) => {
                          currentNodeRef.current = el;
                        }
                      : undefined
                  }
                  type="button"
                  onClick={() => onSelectLesson(lesson)}
                  className={`learn-diamond-btn ${isDone ? 'is-done' : isCurrent ? 'is-current' : 'is-open'}`}
                  aria-label={`${lesson.title} — ${partsDone}/${lesson.parts.length} parts completed`}
                >
                  <span className="diamond-shadow-soft" aria-hidden="true" />
                  <span className="diamond-extrude" style={{ background: rimBg }} aria-hidden="true" />
                  <span
                    className="diamond-topface"
                    style={{ background: faceBg, borderColor: borderCol }}
                    aria-hidden="true"
                  />
                  <span className="diamond-face-content" style={{ color: '#ffffff' }}>
                    {isDone ? (
                      <Check size={24} strokeWidth={3.8} />
                    ) : (
                      <span className="learn-diamond-num">{lesson.orderInSection}</span>
                    )}
                  </span>
                </button>

                <div className={`learn-node-label-pill ${isCurrent ? 'is-current' : ''}`}>
                  <strong>{lesson.title}</strong>
                  <span className="num-slashed">
                    {partsDone}/{lesson.parts.length}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
});

export function LearnHubScreen({
  progress,
  isVisible,
  soundEnabled,
  hapticsEnabled,
  onStartLesson
}: {
  progress: LearnProgressState;
  isVisible: boolean;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  onStartLesson: (lesson: LearnLesson) => void;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [jumpDir, setJumpDir] = useState<'up' | 'down' | null>(null);
  const currentNodeRef = useRef<HTMLButtonElement | null>(null);
  const mapScrollRef = useRef<HTMLElement | null>(null);
  const hasAutoScrolledRef = useRef(false);

  const completedSet = useMemo(() => new Set(progress.completedLessonIds), [progress.completedLessonIds]);
  const completedPartSet = useMemo(() => new Set(progress.completedPartIds), [progress.completedPartIds]);

  const activeLesson = useMemo(() => {
    const exact = ALL_LEARN_LESSONS.find((l) => l.id === progress.activeLessonId && !completedSet.has(l.id));
    if (exact) return exact;
    return ALL_LEARN_LESSONS.find((l) => !completedSet.has(l.id)) || ALL_LEARN_LESSONS[0];
  }, [progress.activeLessonId, completedSet]);

  const activeSection = useMemo(
    () => LEARN_SECTIONS.find((s) => s.id === activeLesson.sectionId) || LEARN_SECTIONS[0],
    [activeLesson]
  );

  const activePartsDone = useMemo(
    () => activeLesson.parts.filter((pt) => completedPartSet.has(pt.id)).length,
    [activeLesson, completedPartSet]
  );

  // Snap to active lesson inside its isolated scroll map once on mount
  useEffect(() => {
    if (hasAutoScrolledRef.current) return;
    const el = currentNodeRef.current;
    const pane = mapScrollRef.current;
    if (!el || !pane) return;
    hasAutoScrolledRef.current = true;
    const topOffset = el.getBoundingClientRect().top - pane.getBoundingClientRect().top + pane.scrollTop;
    pane.scrollTop = Math.max(0, topOffset - pane.clientHeight * 0.44);
  }, []);

  // High-FPS IntersectionObserver scoped to .learn-map-canvas
  useEffect(() => {
    const el = currentNodeRef.current;
    const rootEl = mapScrollRef.current;
    if (!el || !rootEl || !isVisible || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) setJumpDir(null);
        else setJumpDir(entry.boundingClientRect.top < 120 ? 'up' : 'down');
      },
      { root: rootEl, rootMargin: '-84px 0px -190px 0px', threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [activeLesson.id, isVisible]);

  const scrollToCurrent = () => {
    triggerHaptic('light', hapticsEnabled);
    const el = currentNodeRef.current;
    const pane = mapScrollRef.current;
    if (!el || !pane) return;
    const topOffset = el.getBoundingClientRect().top - pane.getBoundingClientRect().top + pane.scrollTop;
    pane.scrollTo({ top: Math.max(0, topOffset - pane.clientHeight * 0.44), behavior: 'smooth' });
  };

  const handleOpenLesson = (lesson: LearnLesson) => {
    triggerHaptic('light', hapticsEnabled);
    playChessSound('move', soundEnabled);
    setDrawerOpen(false);
    onStartLesson(lesson);
  };

  const totalCompleted = progress.completedLessonIds.length;

  return (
    <div className="learn-hub-viewport">
      {/* Cozy Centered Top Overlay Header */}
      <header className="learn-top-header">
        <button
          type="button"
          className="journey-header-badge-btn"
          onClick={scrollToCurrent}
          aria-label="Center on current lesson"
        >
          <span className="journey-header-gem" style={{ background: activeSection.nodeTop }}>
            <GraduationCap size={17} strokeWidth={2.5} />
          </span>
          <span className="journey-header-title">Learn</span>
          <span className="learn-header-count num-slashed">
            {totalCompleted}/{ALL_LEARN_LESSONS.length}
          </span>
        </button>
      </header>

      {/* Pure-CSS Zero-Lag Diagonal Checkerboard Map (Endgame Mastery top -> Learn To Play bottom) */}
      <main ref={mapScrollRef} className="learn-map-canvas" aria-label="Chess learning path">
        {LEARN_SECTIONS_TOP_DOWN.map((sec) => (
          <LearnSectionBlock
            key={sec.id}
            section={sec}
            completedSet={completedSet}
            completedPartSet={completedPartSet}
            activeLessonId={activeLesson.id}
            currentNodeRef={currentNodeRef}
            onSelectLesson={handleOpenLesson}
          />
        ))}
      </main>

      {jumpDir && (
        <button
          type="button"
          className="journey-jump-fab"
          onClick={scrollToCurrent}
          aria-label={jumpDir === 'down' ? 'Jump down to next lesson' : 'Jump up to next lesson'}
        >
          {jumpDir === 'down' ? <ArrowDown size={22} strokeWidth={2.8} /> : <ArrowUp size={22} strokeWidth={2.8} />}
        </button>
      )}

      <div className="journey-bottom-scrim" aria-hidden="true" />

      {/* Cozy Bottom Dock: Coach Card + [☰ List] + [Next Lesson] */}
      <div className="learn-bottom-dock">
        <div className="learn-coach-strip">
          <div className="learn-coach-avatar-ring" style={{ borderColor: activeSection.accent }}>
            <CoachAvatar size={36} mood="calm" />
          </div>
          <div className="learn-coach-bubble">
            <div className="learn-coach-title-row">
              <strong>{activeLesson.title}</strong>
              <span className="learn-coach-mini-pill num-slashed" style={{ color: activeSection.accent }}>
                {activePartsDone}/{activeLesson.parts.length}
              </span>
            </div>
            <span>{activeLesson.coachIntro}</span>
          </div>
        </div>

        <div className="learn-action-row">
          <button
            type="button"
            className="learn-list-btn"
            onClick={() => {
              playChessSound('tap', soundEnabled);
              setDrawerOpen(true);
            }}
            aria-label="Open all lessons list"
          >
            <List size={21} strokeWidth={2.4} />
          </button>

          <button
            type="button"
            className="emerald-3d-btn learn-next-btn"
            onClick={() => handleOpenLesson(activeLesson)}
          >
            {activePartsDone > 0 ? <Sparkles size={17} /> : <Play size={18} fill="currentColor" />}
            <span>{activePartsDone > 0 ? 'Continue Lesson' : 'Next Lesson'}</span>
          </button>
        </div>
      </div>

      {/* Slide-Up Curriculum Directory Drawer */}
      {drawerOpen && (
        <div className="learn-drawer-backdrop" onClick={() => setDrawerOpen(false)}>
          <div
            className="learn-drawer-sheet glass-panel"
            role="dialog"
            aria-label="All chess lessons"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="learn-drawer-head">
              <div>
                <h2>Curriculum</h2>
                <span className="num-slashed">
                  {totalCompleted} of {ALL_LEARN_LESSONS.length} lessons completed
                </span>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-icon-sm"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close lessons list"
              >
                <X size={20} />
              </button>
            </div>

            <div className="learn-drawer-scroll">
              {LEARN_SECTIONS.map((sec) => {
                const secDone = sec.lessons.filter((l) => completedSet.has(l.id)).length;
                return (
                  <div key={sec.id} className="learn-drawer-group">
                    <div className="learn-drawer-sec-title">
                      <span style={{ color: sec.accent }}>{sec.title}</span>
                      <span className="num-slashed">
                        {secDone}/{sec.lessons.length}
                      </span>
                    </div>
                    <div className="learn-drawer-items">
                      {sec.lessons.map((les) => {
                        const done = completedSet.has(les.id);
                        const pDone = les.parts.filter((pt) => completedPartSet.has(pt.id)).length;
                        return (
                          <button
                            key={les.id}
                            type="button"
                            className={`learn-drawer-item ${done ? 'done' : les.id === activeLesson.id ? 'active' : ''}`}
                            onClick={() => handleOpenLesson(les)}
                          >
                            <span
                              className="learn-drawer-dot"
                              style={{ background: done || les.id === activeLesson.id ? sec.nodeTop : 'rgba(255,255,255,0.12)' }}
                            >
                              {done ? <Check size={13} strokeWidth={3.5} /> : les.orderInSection}
                            </span>
                            <span className="learn-drawer-meta">
                              <strong>{les.title}</strong>
                              <span>{les.subtitle}</span>
                            </span>
                            <span className="learn-drawer-parts num-slashed">
                              {pDone}/{les.parts.length}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
