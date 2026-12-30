import { Chess, type Square } from 'chess.js';
import type {
  AnalyzedMove,
  BoardArrow,
  EloBracket,
  GameReviewSummary,
  ImportedGameMeta,
  PatternInsight
} from '../types/chess';
import { StockfishAnalyzer } from './stockfishWorker';
import { isBookLineUpTo, matchOpeningUpToPly } from './openings';
import {
  classifyMove,
  computeAccuracy,
  computePhaseStats,
  countClassifications,
  estimateGameRating,
  evalToWinProb,
  formatEvalLabel
} from './winProb';
import {
  buildFollowUpSteps,
  computeSacrificedMaterial,
  extractMotifs,
  pvToSanList,
  uciToSan
} from './motifAnalyzer';
import { generateCoachCopy } from './coachTemplates';

export interface AnalysisProgress {
  completed: number;
  total: number;
  stage: 'sweeping' | 'refining' | 'finalizing';
}

export function inferEloBracket(rating: number): EloBracket {
  if (rating < 800) return 'beginner';
  if (rating < 1300) return 'intermediate';
  if (rating < 1800) return 'club';
  return 'advanced';
}

export function detectGameSummaryMeta(pgn: string, meta?: ImportedGameMeta, preferredUsername?: string) {
  const chess = new Chess();
  chess.loadPgn(pgn);
  const headers = chess.getHeaders();

  const whiteName = meta?.white.username || headers['White'] || 'White';
  const blackName = meta?.black.username || headers['Black'] || 'Black';
  const whiteRating = meta?.white.rating || Number(headers['WhiteElo']) || 800;
  const blackRating = meta?.black.rating || Number(headers['BlackElo']) || 800;
  const result = headers['Result'] || '*';
  const timeClass = meta?.timeClass || headers['TimeControl'] || 'Rapid';

  let userSide: 'w' | 'b' = 'w';
  if (preferredUsername) {
    const clean = preferredUsername.trim().toLowerCase();
    if (blackName.toLowerCase() === clean) userSide = 'b';
  }

  return {
    chess,
    whiteName,
    blackName,
    whiteRating,
    blackRating,
    result,
    timeClass,
    userSide
  };
}

export async function analyzeGame(params: {
  pgn: string;
  elo: EloBracket;
  meta?: ImportedGameMeta;
  preferredUsername?: string;
  engine: StockfishAnalyzer;
  onProgress?: (p: AnalysisProgress) => void;
  signal?: AbortSignal;
}): Promise<GameReviewSummary> {
  const { pgn, elo, meta, preferredUsername, engine, onProgress, signal } = params;

  const {
    chess,
    whiteName,
    blackName,
    whiteRating,
    blackRating,
    result,
    timeClass,
    userSide
  } = detectGameSummaryMeta(pgn, meta, preferredUsername);

  const history = chess.history({ verbose: true });
  if (history.length === 0) {
    throw new Error('This PGN has no moves to analyze.');
  }

  // Build positions array: fens[0] = start, fens[i] = after ply i (1..N)
  const replay = new Chess();
  const fens: string[] = [replay.fen()];
  const sans: string[] = [];
  for (const m of history) {
    replay.move(m.san);
    fens.push(replay.fen());
    sans.push(m.san);
  }

  const totalPositions = fens.length;
  const evals = new Array<{
    cp: number;
    mate: number | null;
    bestMove: string;
    secondBestCp: number | null;
    secondBestMate: number | null;
    pv: string[];
  }>(totalPositions);

  // Pass 1: Fast sweep across all positions (depth 9 for first 4 book moves, depth 10 thereafter)
  for (let i = 0; i < totalPositions; i++) {
    if (signal?.aborted) throw new Error('Analysis cancelled');

    const fen = fens[i];
    const probe = new Chess(fen);
    if (probe.isCheckmate()) {
      const winnerSign = probe.turn() === 'w' ? -1 : 1; // side to move is checkmated
      evals[i] = {
        cp: winnerSign * 10000,
        mate: winnerSign * 0,
        bestMove: '',
        secondBestCp: null,
        secondBestMate: null,
        pv: []
      };
    } else if (probe.isDraw() || probe.isStalemate()) {
      evals[i] = {
        cp: 0,
        mate: null,
        bestMove: '',
        secondBestCp: null,
        secondBestMate: null,
        pv: []
      };
    } else {
      const depth = i <= 6 ? 8 : 10;
      const res = await engine.evaluateFen(fen, depth, 2);
      const line1 = res.lines[0];
      const line2 = res.lines[1];
      evals[i] = {
        cp: line1?.scoreCp ?? 0,
        mate: line1?.scoreMate ?? null,
        bestMove: res.bestMove || line1?.pv[0] || '',
        secondBestCp: line2 ? line2.scoreCp : null,
        secondBestMate: line2 ? line2.scoreMate : null,
        pv: line1?.pv ?? []
      };
    }

    onProgress?.({
      completed: i + 1,
      total: totalPositions,
      stage: 'sweeping'
    });
  }

  // Pass 2: Deepen up to top 8 critical positions (big swings) at depth 13 for ultra-accurate Retry & Best moves
  const swingIndices: number[] = [];
  for (let i = 0; i < history.length; i++) {
    const m = history[i];
    const wpBefore = evalToWinProb(evals[i].cp, evals[i].mate);
    const wpAfter = evalToWinProb(evals[i + 1].cp, evals[i + 1].mate);
    const moverBefore = m.color === 'w' ? wpBefore : 100 - wpBefore;
    const moverAfter = m.color === 'w' ? wpAfter : 100 - wpAfter;
    if (moverBefore - moverAfter >= 8) {
      swingIndices.push(i);
    }
  }

  const refineList = swingIndices.slice(0, 8);
  for (let k = 0; k < refineList.length; k++) {
    if (signal?.aborted) throw new Error('Analysis cancelled');
    const idx = refineList[k];
    const probe = new Chess(fens[idx]);
    if (!probe.isGameOver()) {
      const res = await engine.evaluateFen(fens[idx], 13, 2);
      const line1 = res.lines[0];
      const line2 = res.lines[1];
      if (line1) {
        evals[idx] = {
          cp: line1.scoreCp,
          mate: line1.scoreMate,
          bestMove: res.bestMove || line1.pv[0] || evals[idx].bestMove,
          secondBestCp: line2 ? line2.scoreCp : null,
          secondBestMate: line2 ? line2.scoreMate : null,
          pv: line1.pv
        };
      }
    }
    onProgress?.({
      completed: k + 1,
      total: Math.max(1, refineList.length),
      stage: 'refining'
    });
  }

  onProgress?.({ completed: 1, total: 1, stage: 'finalizing' });

  const openingMatch = matchOpeningUpToPly(sans.slice(0, 12));
  const openingName = openingMatch.entry?.name || 'Custom Opening';

  // Build move-by-move analyzed items
  const analyzedMoves: AnalyzedMove[] = [];

  for (let i = 0; i < history.length; i++) {
    const m = history[i];
    const ply = i + 1;
    const moveNumber = Math.floor(i / 2) + 1;
    const fenBefore = fens[i];
    const fenAfter = fens[i + 1];

    const evBefore = evals[i];
    const evAfter = evals[i + 1];

    const winProbBefore = evalToWinProb(evBefore.cp, evBefore.mate);
    const winProbAfter = evalToWinProb(evAfter.cp, evAfter.mate);

    const moverWinBefore = m.color === 'w' ? winProbBefore : 100 - winProbBefore;
    const moverWinAfter = m.color === 'w' ? winProbAfter : 100 - winProbAfter;
    const winDrop = Math.max(0, moverWinBefore - moverWinAfter);

    const secondBestWinWhite =
      evBefore.secondBestCp !== null
        ? evalToWinProb(evBefore.secondBestCp, evBefore.secondBestMate)
        : null;
    const secondBestWinMover =
      secondBestWinWhite !== null
        ? m.color === 'w'
          ? secondBestWinWhite
          : 100 - secondBestWinWhite
        : null;

    const bookEntry = isBookLineUpTo(sans.slice(0, ply));
    const isBook = Boolean(bookEntry && ply <= 8);

    const playedUci = `${m.from}${m.to}${m.promotion || ''}`;
    const bestMoveUci = evBefore.bestMove || playedUci;
    const bestMoveSan = uciToSan(fenBefore, bestMoveUci) || m.san;

    const oppReplyUci = evAfter.bestMove || evAfter.pv[0] || '';
    const materialSacrificed = computeSacrificedMaterial(
      fenBefore,
      fenAfter,
      m.color,
      oppReplyUci
    );

    const chessAfter = new Chess(fenAfter);
    const classification = classifyMove({
      isBook,
      playedUci,
      bestUci: bestMoveUci,
      moverWinBefore,
      moverWinAfter,
      secondBestWin: secondBestWinMover,
      materialSacrificed,
      isCheckmate: chessAfter.isCheckmate()
    });

    const isGreat = classification === 'great';
    const isBrilliant = classification === 'brilliant';

    const motifs = extractMotifs({
      fenBefore,
      fenAfter,
      playedUci,
      playedSan: m.san,
      bestMoveUci,
      pvAfterPlayed: evAfter.pv,
      pvFromBest: evBefore.pv,
      mateBefore: evBefore.mate,
      mateAfter: evAfter.mate,
      winDrop,
      isBook,
      isGreat,
      isBrilliant,
      moveNumber,
      color: m.color
    });

    const evalLabel = chessAfter.isCheckmate()
      ? m.color === 'w'
        ? '+M0'
        : '-M0'
      : formatEvalLabel(evAfter.cp, evAfter.mate);

    const pvForFollowUp =
      ['blunder', 'mistake', 'miss', 'inaccuracy'].includes(classification)
        ? evAfter.pv
        : evBefore.pv;
    const followUpStartFen =
      ['blunder', 'mistake', 'miss', 'inaccuracy'].includes(classification)
        ? fenAfter
        : fenBefore;

    const pvSan = pvToSanList(followUpStartFen, pvForFollowUp, 4);
    const followUp = buildFollowUpSteps(followUpStartFen, pvForFollowUp, 4);

    const { headline, coachText, explainDetail } = generateCoachCopy({
      san: m.san,
      bestMoveSan,
      classification,
      motifs,
      elo,
      openingName: bookEntry?.name || openingName,
      openingIdea: bookEntry?.idea,
      evalLabel,
      pvSan
    });

    // Determine primary arrow (punishment arrow on mistakes/blunders, or positive tactical arrow)
    let arrow: BoardArrow | null = null;
    if (['blunder', 'mistake'].includes(classification) && oppReplyUci.length >= 4) {
      arrow = {
        from: oppReplyUci.slice(0, 2) as Square,
        to: oppReplyUci.slice(2, 4) as Square,
        variant: 'punishment'
      };
    } else if (classification === 'miss' && bestMoveUci.length >= 4) {
      arrow = {
        from: bestMoveUci.slice(0, 2) as Square,
        to: bestMoveUci.slice(2, 4) as Square,
        variant: 'best'
      };
    }

    const bestArrow: BoardArrow | null =
      bestMoveUci.length >= 4 && bestMoveUci !== playedUci
        ? {
            from: bestMoveUci.slice(0, 2) as Square,
            to: bestMoveUci.slice(2, 4) as Square,
            variant: 'best'
          }
        : null;

    const isKeyMoment = [
      'brilliant',
      'great',
      'miss',
      'mistake',
      'blunder'
    ].includes(classification);

    analyzedMoves.push({
      ply,
      moveNumber,
      color: m.color,
      san: m.san,
      uci: playedUci,
      from: m.from,
      to: m.to,
      fenBefore,
      fenAfter,
      evalBefore: evBefore.cp,
      evalAfter: evAfter.cp,
      mateBefore: evBefore.mate,
      mateAfter: evAfter.mate,
      winProbBefore,
      winProbAfter,
      winDrop,
      bestMoveUci,
      bestMoveSan,
      pvUci: pvForFollowUp,
      pvSan,
      classification,
      openingName: bookEntry?.name,
      motifs,
      headline,
      coachText,
      explainDetail,
      evalLabel,
      arrow,
      bestArrow,
      followUp,
      isKeyMoment
    });
  }

  const whiteAccuracy = computeAccuracy(analyzedMoves, 'w');
  const blackAccuracy = computeAccuracy(analyzedMoves, 'b');
  const whiteCounts = countClassifications(analyzedMoves, 'w');
  const blackCounts = countClassifications(analyzedMoves, 'b');
  const whitePhases = computePhaseStats(analyzedMoves, 'w');
  const blackPhases = computePhaseStats(analyzedMoves, 'b');
  const whiteGameRating = estimateGameRating(whiteAccuracy, whiteRating, blackRating);
  const blackGameRating = estimateGameRating(blackAccuracy, blackRating, whiteRating);

  // Build top patterns & summary coach quote
  const topPatterns = buildTopPatterns(analyzedMoves, userSide);
  const headlineQuote = buildSummaryQuote(analyzedMoves, userSide, elo);

  return {
    id: meta?.id || `pgn-${Date.now()}`,
    whiteName,
    blackName,
    whiteAvatar: meta?.white.avatar || null,
    blackAvatar: meta?.black.avatar || null,
    whiteRating,
    blackRating,
    result,
    timeClass,
    openingName,
    whiteAccuracy,
    blackAccuracy,
    whiteGameRating,
    blackGameRating,
    whiteCounts,
    blackCounts,
    whitePhases,
    blackPhases,
    headlineQuote,
    topPatterns,
    moves: analyzedMoves,
    userSide
  };
}

function buildTopPatterns(moves: AnalyzedMove[], side: 'w' | 'b'): PatternInsight[] {
  const mine = moves.filter((m) => m.color === side);
  const hanging = mine.filter((m) => m.motifs.some((t) => t.type === 'hanging_piece')).length;
  const missedCap = mine.filter((m) => m.motifs.some((t) => t.type === 'missed_capture' || t.type === 'missed_fork')).length;
  const freeTakes = mine.filter((m) => m.motifs.some((t) => t.type === 'free_capture')).length;
  const goodDev = mine.filter((m) => m.motifs.some((t) => t.type === 'castle' || t.type === 'development')).length;

  const list: PatternInsight[] = [];
  if (hanging > 0) {
    list.push({
      label: 'Hanging Pieces',
      count: hanging,
      tip: 'Before moving, quickly scan which of your pawns or pieces lack a defender.',
      severity: 'warn'
    });
  }
  if (missedCap > 0) {
    list.push({
      label: 'Missed Tactics',
      count: missedCap,
      tip: 'Check captures and double attacks first on each turn before making quiet moves.',
      severity: 'warn'
    });
  }
  if (freeTakes > 0) {
    list.push({
      label: 'Spotted Freebies',
      count: freeTakes,
      tip: 'Nice eye catching unprotected enemy pieces!',
      severity: 'good'
    });
  }
  if (goodDev > 0 && list.length < 3) {
    list.push({
      label: 'Solid Opening Habits',
      count: goodDev,
      tip: 'Developing minor pieces and castling early kept your army active.',
      severity: 'good'
    });
  }

  return list.slice(0, 3);
}

function buildSummaryQuote(moves: AnalyzedMove[], side: 'w' | 'b', elo: EloBracket): string {
  const freeCapture = moves.find((m) => m.color === side && m.motifs.some((t) => t.type === 'free_capture'));
  const brilliant = moves.find((m) => m.color === side && m.classification === 'brilliant');
  const blunder = moves.find((m) => m.color === side && m.classification === 'blunder');
  const missedMate = moves.find((m) => m.color === side && m.motifs.some((t) => t.type === 'missed_mate'));

  if (brilliant) {
    return `You unleashed a brilliant move on move ${brilliant.moveNumber}! Let's walk through the highlights.`;
  }
  if (freeCapture) {
    return "A free piece? Don't mind if you do! Let's review the turning points.";
  }
  if (missedMate) {
    return `You had a winning checkmate chance around move ${missedMate.moveNumber}—let's spot it together!`;
  }
  if (blunder) {
    return elo === 'beginner'
      ? `One sneaky blunder around move ${blunder.moveNumber} swung the board—tap Start Review to retry it!`
      : `A critical turning point happened on move ${blunder.moveNumber}. Let's inspect what went wrong.`;
  }
  return 'A clean, hard-fought game! Let’s step through the best moments.';
}
