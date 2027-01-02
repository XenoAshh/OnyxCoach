import { useMemo, useRef, useState } from 'react';
import { Chess, type Square, type PieceSymbol } from 'chess.js';
import type { BoardArrow, MoveClassification } from '../types/chess';
import type { BoardTheme, PieceStyle } from '../engine/appSettings';
import { triggerHaptic } from '../engine/soundHaptics';
import { ChessPieceSvg } from './ChessPieces';
import { ClassificationBadge } from './ClassificationBadge';
import {
  getMiniLegalTargets,
  isKingInCheckOnMiniBoard,
  parseFenPlacement
} from '../engine/miniBoard';

export type { BoardTheme };

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

export const BOARD_THEMES: Record<
  BoardTheme,
  {
    name: string;
    subtitle: string;
    light: string;
    dark: string;
    highlightLight: string;
    highlightDark: string;
    lightCoord: string;
    darkCoord: string;
    haloRing: string;
  }
> = {
  green: {
    name: 'Tournament Green',
    subtitle: 'Signature tournament contrast',
    light: '#eeeed2',
    dark: '#769656',
    highlightLight: '#f6f669',
    highlightDark: '#baca2b',
    lightCoord: '#eeeed2',
    darkCoord: '#769656',
    haloRing: 'rgba(130, 198, 72, 0.85)'
  },
  brown: {
    name: 'Classic Walnut',
    subtitle: 'Warm timeless tournament wood',
    light: '#f0d9b5',
    dark: '#b58863',
    highlightLight: '#f7ec75',
    highlightDark: '#dac34b',
    lightCoord: '#f0d9b5',
    darkCoord: '#b58863',
    haloRing: 'rgba(235, 196, 98, 0.85)'
  },
  obsidian: {
    name: 'Obsidian Black',
    subtitle: 'Sleek onyx glass contrast',
    light: '#d8dce3',
    dark: '#464a55',
    highlightLight: '#fef08a',
    highlightDark: '#928a3f',
    lightCoord: '#d8dce3',
    darkCoord: '#464a55',
    haloRing: 'rgba(226, 232, 240, 0.85)'
  },
  blue: {
    name: 'Icy Blue',
    subtitle: 'Crisp sky-slate arena',
    light: '#e8eef5',
    dark: '#5b82ab',
    highlightLight: '#bae6fd',
    highlightDark: '#67a9d4',
    lightCoord: '#e8eef5',
    darkCoord: '#5b82ab',
    haloRing: 'rgba(125, 211, 252, 0.9)'
  },
  coral: {
    name: 'Coral Sunset',
    subtitle: 'Warm rose-terracotta wood',
    light: '#f5e1d8',
    dark: '#b85c54',
    highlightLight: '#fde68a',
    highlightDark: '#d98c58',
    lightCoord: '#f5e1d8',
    darkCoord: '#b85c54',
    haloRing: 'rgba(251, 146, 60, 0.9)'
  },
  emerald: {
    name: 'Emerald Jade',
    subtitle: 'Deep botanical teal',
    light: '#d9efe6',
    dark: '#2f7f67',
    highlightLight: '#bbf7d0',
    highlightDark: '#52b788',
    lightCoord: '#d9efe6',
    darkCoord: '#2f7f67',
    haloRing: 'rgba(52, 211, 153, 0.9)'
  },
  sandstone: {
    name: 'Sandstone',
    subtitle: 'Muted desert limestone',
    light: '#efe6d5',
    dark: '#a38968',
    highlightLight: '#fef08a',
    highlightDark: '#ccb25c',
    lightCoord: '#efe6d5',
    darkCoord: '#a38968',
    haloRing: 'rgba(250, 204, 21, 0.88)'
  },
  midnight: {
    name: 'Midnight Violet',
    subtitle: 'Moody indigo tournament',
    light: '#dcd8ee',
    dark: '#564d7a',
    highlightLight: '#c4b5fd',
    highlightDark: '#8b7cc2',
    lightCoord: '#dcd8ee',
    darkCoord: '#564d7a',
    haloRing: 'rgba(167, 139, 250, 0.9)'
  }
};

function squareToCoords(square: string, flipped: boolean): { x: number; y: number } {
  const f = FILES.indexOf(square[0]);
  const r = RANKS.indexOf(square[1]);
  const col = flipped ? 7 - f : f;
  const row = flipped ? 7 - r : r;
  return { x: col * 100 + 50, y: row * 100 + 50 };
}

function getSquareAtClientPoint(
  clientX: number,
  clientY: number,
  rect: DOMRect,
  flipped: boolean
): string | null {
  const relX = (clientX - rect.left) / rect.width;
  const relY = (clientY - rect.top) / rect.height;
  if (relX < 0 || relX >= 1 || relY < 0 || relY >= 1) return null;
  const col = Math.min(7, Math.max(0, Math.floor(relX * 8)));
  const row = Math.min(7, Math.max(0, Math.floor(relY * 8)));
  const file = FILES[flipped ? 7 - col : col];
  const rank = RANKS[flipped ? 7 - row : row];
  return `${file}${rank}`;
}

export function ChessBoard({
  fen,
  flipped = false,
  lastMove,
  badge,
  arrows = [],
  boardTheme = 'green',
  pieceStyle = 'neo',
  showLegalMoves = true,
  hapticsEnabled = true,
  interactive = false,
  evalWhitePercent = 50,
  evalLabel = '0.0',
  hintSquare = null,
  evalHidden = false,
  hideEvalBar = false,
  miniMode = false,
  starSquares = [],
  onMoveAttempt
}: {
  fen: string;
  flipped?: boolean;
  lastMove?: { from: string; to: string } | null;
  badge?: { square: string; classification: MoveClassification } | null;
  arrows?: BoardArrow[];
  boardTheme?: BoardTheme;
  pieceStyle?: PieceStyle;
  showLegalMoves?: boolean;
  hapticsEnabled?: boolean;
  interactive?: boolean;
  evalWhitePercent?: number;
  evalLabel?: string;
  hintSquare?: string | null;
  evalHidden?: boolean;
  hideEvalBar?: boolean;
  miniMode?: boolean;
  starSquares?: string[];
  onMoveAttempt?: (from: string, to: string) => void;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [draggingFrom, setDraggingFrom] = useState<string | null>(null);
  const [hoverSq, setHoverSq] = useState<string | null>(null);

  const boardRef = useRef<HTMLDivElement | null>(null);
  const dragGhostRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    pointerId: number;
    from: string;
    piece: { type: PieceSymbol; color: 'w' | 'b' };
    startX: number;
    startY: number;
    moved: boolean;
    rect: DOMRect;
    isTouch: boolean;
    legalSet: Set<string>;
  } | null>(null);

  const palette = BOARD_THEMES[boardTheme] || BOARD_THEMES.green;

  const miniState = useMemo(() => {
    if (!miniMode) return null;
    return parseFenPlacement(fen);
  }, [miniMode, fen]);

  const chess = useMemo(() => {
    if (miniMode) return null;
    try {
      return new Chess(fen);
    } catch {
      return new Chess();
    }
  }, [miniMode, fen]);

  const currentTurn: 'w' | 'b' = miniState ? miniState.turn : chess ? chess.turn() : 'w';
  const starSet = useMemo(() => new Set(starSquares), [starSquares]);

  const activeSource = draggingFrom || selected;

  const legalTargets = useMemo(() => {
    if (!interactive || !activeSource) return new Set<string>();
    if (miniState) {
      return new Set(getMiniLegalTargets(miniState.board, activeSource, true));
    }
    if (!chess) return new Set<string>();
    try {
      const mvs = chess.moves({ square: activeSource as Square, verbose: true });
      return new Set(mvs.map((m) => m.to));
    } catch {
      return new Set<string>();
    }
  }, [miniState, chess, interactive, activeSource]);

  const kingCheckSquare = useMemo(() => {
    if (miniState) {
      if (!isKingInCheckOnMiniBoard(miniState.board, currentTurn)) return null;
      return (
        Object.keys(miniState.board).find(
          (sq) => miniState.board[sq].type === 'k' && miniState.board[sq].color === currentTurn
        ) ?? null
      );
    }
    if (!chess || !chess.inCheck()) return null;
    const turn = chess.turn();
    const b = chess.board();
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const p = b[r][f];
        if (p && p.type === 'k' && p.color === turn) {
          return `${FILES[f]}${RANKS[r]}`;
        }
      }
    }
    return null;
  }, [miniState, chess, currentTurn]);

  const board = useMemo(() => {
    if (miniState) {
      const rows: Array<Array<{ type: PieceSymbol; color: 'w' | 'b' } | null>> = [];
      for (let r = 0; r < 8; r++) {
        const row: Array<{ type: PieceSymbol; color: 'w' | 'b' } | null> = [];
        for (let f = 0; f < 8; f++) {
          const sq = `${FILES[f]}${RANKS[r]}`;
          const mp = miniState.board[sq];
          row.push(mp ? { type: mp.type, color: mp.color } : null);
        }
        rows.push(row);
      }
      return rows;
    }
    return chess ? chess.board() : [];
  }, [miniState, chess]);
  const displayRows = flipped ? [...Array(8).keys()].reverse() : [...Array(8).keys()];
  const displayCols = flipped ? [...Array(8).keys()].reverse() : [...Array(8).keys()];

  const draggedPiece = dragStateRef.current?.piece ?? null;

  const positionGhost = (clientX: number, clientY: number, rect: DOMRect, isTouch: boolean) => {
    const el = dragGhostRef.current;
    if (!el) return;
    const sqSize = rect.width / 8;
    const yLift = isTouch ? sqSize * 0.44 : 0;
    const x = clientX - rect.left - sqSize / 2;
    const y = clientY - rect.top - sqSize / 2 - yLift;
    const scale = isTouch ? 1.44 : 1.18;
    el.style.width = `${sqSize}px`;
    el.style.height = `${sqSize}px`;
    el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
  };

  const handleBoardPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !boardRef.current) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    const rect = boardRef.current.getBoundingClientRect();
    const sq = getSquareAtClientPoint(e.clientX, e.clientY, rect, flipped);
    if (!sq) return;

    const piece = miniState
      ? miniState.board[sq] ?? null
      : chess
        ? chess.get(sq as Square) ?? null
        : null;

    // If a piece is already selected and user taps a legal destination directly, trigger immediately!
    if (selected && legalTargets.has(sq)) {
      e.preventDefault();
      const from = selected;
      setSelected(null);
      setDraggingFrom(null);
      setHoverSq(null);
      onMoveAttempt?.(from, sq);
      return;
    }

    if (piece && piece.color === currentTurn) {
      e.preventDefault();
      const legalSet = miniState
        ? new Set(getMiniLegalTargets(miniState.board, sq, true))
        : new Set(
            (chess?.moves({ square: sq as Square, verbose: true }) ?? []).map((m) => m.to)
          );
      dragStateRef.current = {
        pointerId: e.pointerId,
        from: sq,
        piece: { type: piece.type, color: piece.color },
        startX: e.clientX,
        startY: e.clientY,
        moved: false,
        rect,
        isTouch: e.pointerType !== 'mouse',
        legalSet
      };
      try {
        boardRef.current.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if capture unsupported
      }
      triggerHaptic('light', hapticsEnabled);
      setHoverSq(sq);
    } else if (selected) {
      setSelected(null);
    }
  };

  const handleBoardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragStateRef.current;
    if (!st || st.pointerId !== e.pointerId) return;

    const dist = Math.hypot(e.clientX - st.startX, e.clientY - st.startY);
    if (!st.moved && dist >= 5) {
      st.moved = true;
      setDraggingFrom(st.from);
      setSelected(st.from);
    }

    if (st.moved) {
      e.preventDefault();
      positionGhost(e.clientX, e.clientY, st.rect, st.isTouch);
      // Offset hit target slightly upward on touch to match lifted piece above finger
      const targetClientY = st.isTouch ? e.clientY - (st.rect.width / 8) * 0.24 : e.clientY;
      const nextHover = getSquareAtClientPoint(e.clientX, targetClientY, st.rect, flipped);
      setHoverSq((prev) => (prev === nextHover ? prev : nextHover));
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragStateRef.current;
    if (!st || st.pointerId !== e.pointerId) return;
    dragStateRef.current = null;

    try {
      if (boardRef.current?.hasPointerCapture(e.pointerId)) {
        boardRef.current.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }

    if (st.moved) {
      const targetClientY = st.isTouch ? e.clientY - (st.rect.width / 8) * 0.24 : e.clientY;
      const dropSq = getSquareAtClientPoint(e.clientX, targetClientY, st.rect, flipped);
      setDraggingFrom(null);
      setHoverSq(null);
      if (dropSq && st.legalSet.has(dropSq)) {
        setSelected(null);
        onMoveAttempt?.(st.from, dropSq);
      } else {
        setSelected(st.from);
      }
      return;
    }

    setDraggingFrom(null);
    setHoverSq(null);
    setSelected((prev) => (prev === st.from ? null : st.from));
  };

  const cancelDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragStateRef.current;
    if (!st || st.pointerId !== e.pointerId) return;
    dragStateRef.current = null;
    setDraggingFrom(null);
    setHoverSq(null);
  };

  // Compute exact board coordinates for Chess.com-style huge circular drag halo
  const haloCoords = useMemo(() => {
    if (!draggingFrom || !hoverSq) return null;
    const fIdx = FILES.indexOf(hoverSq[0]);
    const rIdx = RANKS.indexOf(hoverSq[1]);
    if (fIdx < 0 || rIdx < 0) return null;
    const col = flipped ? 7 - fIdx : fIdx;
    const row = flipped ? 7 - rIdx : rIdx;
    return {
      leftPct: (col + 0.5) * 12.5,
      topPct: (row + 0.5) * 12.5
    };
  }, [draggingFrom, hoverSq, flipped]);

  // Vertical eval percentage calculation
  const clamped = Math.max(5, Math.min(95, evalWhitePercent));
  const whiteHeightPct = evalHidden ? 50 : clamped;
  const blackHeightPct = evalHidden ? 50 : 100 - clamped;
  const topIsWhite = flipped;
  const whiteDominates = !evalHidden && clamped >= 50;

  return (
    <div className={`board-stage ${hideEvalBar ? "board-stage-no-eval" : ""}`}>
      {/* Vertical Evaluation Bar */}
      {!hideEvalBar && (
      <div
        className={`eval-bar-vertical ${evalHidden ? 'eval-bar-hidden' : ''}`}
        aria-label={`Position evaluation ${evalHidden ? 'hidden until solved' : evalLabel}`}
      >
        <div
          className={topIsWhite ? 'eval-fill-white' : 'eval-fill-black'}
          style={{ height: `${topIsWhite ? whiteHeightPct : blackHeightPct}%` }}
        />
        <div
          className={topIsWhite ? 'eval-fill-black' : 'eval-fill-white'}
          style={{ height: `${topIsWhite ? blackHeightPct : whiteHeightPct}%` }}
        />
        <span
          className={`eval-score-label mono ${
            evalHidden
              ? 'eval-top-text'
              : (topIsWhite && whiteDominates) || (!topIsWhite && !whiteDominates)
                ? 'eval-top-text'
                : 'eval-bottom-text'
          }`}
          style={{
            color: evalHidden
              ? '#d4d4d8'
              : whiteDominates
                ? '#18181b'
                : '#f4f4f5'
          }}
        >
          {evalHidden ? '?' : evalLabel}
        </span>
      </div>
      )}

      {/* 8x8 Chessboard */}
      <div className="board-shell">
        <div
          ref={boardRef}
          className={`board-grid ${interactive ? 'board-interactive' : ''}`}
          role="grid"
          aria-label="Chessboard"
          onPointerDown={handleBoardPointerDown}
          onPointerMove={handleBoardPointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={cancelDrag}
        >
          {displayRows.map((rIdx, visualRow) =>
            displayCols.map((fIdx, visualCol) => {
              const sq = `${FILES[fIdx]}${RANKS[rIdx]}`;
              const isLight = (rIdx + fIdx) % 2 === 0;
              const isLast = lastMove && (lastMove.from === sq || lastMove.to === sq);
              const isSelected = activeSource === sq;
              const isTarget = legalTargets.has(sq);
              const isHint = hintSquare === sq;
              const isHoverLegal = Boolean(draggingFrom && hoverSq === sq && isTarget);
              const piece = board[rIdx][fIdx];
              const isBeingDragged = draggingFrom === sq;

              const bgColor = isSelected || isLast
                ? isLight
                  ? palette.highlightLight
                  : palette.highlightDark
                : isLight
                  ? palette.light
                  : palette.dark;

              const showRankCoord = visualCol === 0;
              const showFileCoord = visualRow === 7;
              const coordColor = isLight ? palette.darkCoord : palette.lightCoord;

              return (
                <div
                  key={sq}
                  data-square={sq}
                  className={`square ${isLast ? 'is-last' : ''} ${isSelected ? 'is-selected' : ''} ${
                    isHoverLegal ? 'is-hover-legal' : ''
                  }`}
                  style={{ backgroundColor: bgColor }}
                  aria-label={`Square ${sq}${piece ? ` ${piece.color === 'w' ? 'White' : 'Black'} ${piece.type}` : ''}`}
                >
                  {kingCheckSquare === sq && <div className="check-radial" />}

                  {isHint && <div className="puzzle-focus-ring" />}

                  {starSet.has(sq) && (
                    <span className="learn-star-marker" aria-label="Target star">
                      <svg viewBox="0 0 24 24" width="66%" height="66%" aria-hidden="true">
                        <path
                          d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 7.1-1.01z"
                          fill="#facc15"
                          stroke="#92400e"
                          strokeWidth="1.4"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  )}

                  {piece && (
                    <div
                      className={`piece-wrap ${isBeingDragged ? 'is-drag-source' : ''} ${
                        interactive && piece.color === currentTurn ? 'is-draggable' : ''
                      }`}
                    >
                      <ChessPieceSvg type={piece.type} color={piece.color} pieceStyle={pieceStyle} />
                    </div>
                  )}

                  {showLegalMoves && isTarget && !piece && <span className="legal-dot" />}
                  {showLegalMoves && isTarget && piece && <span className="legal-capture-ring" />}

                  {showRankCoord && (
                    <span className="coord-label coord-rank" style={{ color: coordColor }}>
                      {RANKS[rIdx]}
                    </span>
                  )}
                  {showFileCoord && (
                    <span className="coord-label coord-file" style={{ color: coordColor }}>
                      {FILES[fIdx]}
                    </span>
                  )}

                  {badge && badge.square === sq && (
                    <div className="square-badge-anchor">
                      <ClassificationBadge classification={badge.classification} size={23} />
                    </div>
                  )}
                </div>
              );
            })
          )}

          {/* Chess.com-style Large Circular Touch Target Spotlight Overlay */}
          {haloCoords && (
            <div
              className="board-drag-halo"
              style={{
                left: `${haloCoords.leftPct}%`,
                top: `${haloCoords.topPct}%`
              }}
              aria-hidden="true"
            />
          )}

          {/* Smooth 120-FPS Floating Drag Piece Layer */}
          <div
            ref={dragGhostRef}
            className={`drag-piece-ghost ${draggingFrom ? 'active' : ''}`}
            aria-hidden="true"
          >
            {draggedPiece && (
              <ChessPieceSvg
                type={draggedPiece.type}
                color={draggedPiece.color}
                pieceStyle={pieceStyle}
              />
            )}
          </div>

          {/* Vector Move & Best Arrows SVG Overlay */}
          {arrows.length > 0 && (
            <svg viewBox="0 0 800 800" className="board-arrow-svg" aria-hidden="true">
              <defs>
                <marker id="arrow-best" markerWidth="5" markerHeight="5" refX="2.7" refY="2.5" orient="auto">
                  <path d="M0,0.4 L4.4,2.5 L0,4.6 z" fill="#4ade80" />
                </marker>
                <marker id="arrow-punish" markerWidth="5" markerHeight="5" refX="2.7" refY="2.5" orient="auto">
                  <path d="M0,0.4 L4.4,2.5 L0,4.6 z" fill="#fb7185" />
                </marker>
                <marker id="arrow-hint" markerWidth="5" markerHeight="5" refX="2.7" refY="2.5" orient="auto">
                  <path d="M0,0.4 L4.4,2.5 L0,4.6 z" fill="#38bdf8" />
                </marker>
              </defs>
              {arrows.map((ar, i) => {
                const start = squareToCoords(ar.from, flipped);
                const end = squareToCoords(ar.to, flipped);
                const dx = end.x - start.x;
                const dy = end.y - start.y;
                const len = Math.hypot(dx, dy) || 1;
                const ux = dx / len;
                const uy = dy / len;
                const x1 = start.x + ux * 16;
                const y1 = start.y + uy * 16;
                const x2 = end.x - ux * 24;
                const y2 = end.y - uy * 24;
                const color =
                  ar.variant === 'best'
                    ? 'rgba(74, 222, 128, 0.88)'
                    : ar.variant === 'punishment'
                      ? 'rgba(251, 113, 133, 0.88)'
                      : 'rgba(56, 189, 248, 0.86)';
                const marker =
                  ar.variant === 'best'
                    ? 'url(#arrow-best)'
                    : ar.variant === 'punishment'
                      ? 'url(#arrow-punish)'
                      : 'url(#arrow-hint)';
                return (
                  <line
                    key={`${ar.from}-${ar.to}-${i}`}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={color}
                    strokeWidth="17"
                    strokeLinecap="round"
                    markerEnd={marker}
                  />
                );
              })}
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}
