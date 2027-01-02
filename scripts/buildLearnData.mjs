import fs from 'node:fs';
import { Chess } from 'chess.js';

// Load our 489 Stockfish-verified puzzles from src/data/puzzles.ts
const rawPuzzlesFile = fs.readFileSync('/home/antigravity/src/data/puzzles.ts', 'utf8');
const exportIdx = rawPuzzlesFile.indexOf('export const PUZZLES');
const arrText = rawPuzzlesFile.slice(rawPuzzlesFile.indexOf('[', exportIdx), rawPuzzlesFile.lastIndexOf(']') + 1);
const ALL_PUZZLES = eval('(' + arrText + ')');

const usedPuzzleIds = new Set();

function pickPuzzlesFromTiers(tiers, count, preferredThemeRegex = null) {
  const picked = [];
  if (preferredThemeRegex) {
    for (const p of ALL_PUZZLES) {
      if (picked.length >= count) break;
      if (usedPuzzleIds.has(p.id)) continue;
      if (!tiers.includes(p.tier)) continue;
      if (preferredThemeRegex.test(`${p.theme} ${p.title}`)) {
        picked.push(p);
        usedPuzzleIds.add(p.id);
      }
    }
  }
  for (const p of ALL_PUZZLES) {
    if (picked.length >= count) break;
    if (usedPuzzleIds.has(p.id)) continue;
    if (!tiers.includes(p.tier)) continue;
    picked.push(p);
    usedPuzzleIds.add(p.id);
  }
  // Fallback if a tier pool was exhausted
  for (const p of ALL_PUZZLES) {
    if (picked.length >= count) break;
    if (usedPuzzleIds.has(p.id)) continue;
    picked.push(p);
    usedPuzzleIds.add(p.id);
  }
  return picked;
}

function cleanArrow(from, to, color = 'green') {
  const variant = color === 'red' ? 'punishment' : color === 'yellow' ? 'retry' : 'best';
  return { from, to, variant };
}

function puzzleToPart(p, partId, idx) {
  const flipped = p.fen.split(' ')[1] === 'b';
  return {
    id: partId,
    title: p.title || p.theme || `Exercise ${idx + 1}`,
    prompt: p.prompt || `Find the best move (${p.theme || 'tactic'}).`,
    hint: p.nudge || p.lesson || 'Look for checks, captures, and forcing threats.',
    fen: p.fen,
    mode: 'puzzle',
    solution: p.solution,
    flipped
  };
}

function makePuzzleLesson(id, sectionId, orderInSection, globalOrder, title, subtitle, coachIntro, icon, tiers, themeRegex = null, partCount = 5) {
  const chosen = pickPuzzlesFromTiers(tiers, partCount, themeRegex);
  const parts = chosen.map((p, idx) => puzzleToPart(p, `${id}-p${idx + 1}`, idx));
  return { id, sectionId, orderInSection, globalOrder, title, subtitle, coachIntro, icon, parts };
}

// ---------------------------------------------------------------------------
// SECTION 1: LEARN TO PLAY (10 Lessons × 5 Parts = 50 Real Lichess Learn Parts)
// Sourced directly from lichess-org/lila/ui/learn/src/stage/*.ts
// ---------------------------------------------------------------------------
const learnToPlayLessons = [
  {
    id: 'rook',
    sectionId: 'learn_to_play',
    orderInSection: 1,
    globalOrder: 1,
    title: 'The Rook',
    subtitle: 'Straight files & ranks',
    coachIntro: 'The rook glides straight up, down, left, and right. Grab every star!',
    icon: 'rook',
    parts: [
      { id: 'rook-p1', title: 'First Rook Slide', prompt: 'Slide the rook straight up to grab the star.', hint: 'Move along the e-file to e7.', fen: '8/8/8/8/8/8/4R3/8 w - - 0 1', mode: 'targets', targetSquares: ['e7'], arrows: [cleanArrow('e2', 'e7')] },
      { id: 'rook-p2', title: 'Two-Star Corner', prompt: 'Collect both stars in two straight moves.', hint: 'Go down the c-file to c5, then right to g5.', fen: '8/2R5/8/8/8/8/8/8 w - - 0 1', mode: 'targets', targetSquares: ['c5', 'g5'], arrows: [cleanArrow('c7', 'c5'), cleanArrow('c5', 'g5')] },
      { id: 'rook-p3', title: 'Sweep the 4th Rank', prompt: 'Grab all three stars using straight rook moves.', hint: 'Visit a4 and g4, then finish on g3.', fen: '8/8/8/8/3R4/8/8/8 w - - 0 1', mode: 'targets', targetSquares: ['a4', 'g3', 'g4'] },
      { id: 'rook-p4', title: 'Five-Star Ladder', prompt: 'Sweep all five stars efficiently.', hint: 'Clear h7, g7, g8, f8, and g1 in straight lines.', fen: '7R/8/8/8/8/8/8/8 w - - 0 1', mode: 'targets', targetSquares: ['f8', 'g1', 'g7', 'g8', 'h7'] },
      { id: 'rook-p5', title: 'Team of Two Rooks', prompt: 'Coordinate both rooks to collect every star.', hint: 'One rook sweeps the 4th rank, the other hits g7 and g3.', fen: '8/1R6/8/8/3R4/8/8/8 w - - 0 1', mode: 'targets', targetSquares: ['a4', 'g3', 'g7', 'h4'] }
    ]
  },
  {
    id: 'bishop',
    sectionId: 'learn_to_play',
    orderInSection: 2,
    globalOrder: 2,
    title: 'The Bishop',
    subtitle: 'Diagonal masters',
    coachIntro: 'Bishops travel diagonally and stay on one color square forever.',
    icon: 'bishop',
    parts: [
      { id: 'bishop-p1', title: 'Diagonal Hop', prompt: 'Grab both stars along the diagonals.', hint: 'Step to d5 first, then launch to g8.', fen: '8/8/8/8/8/5B2/8/8 w - - 0 1', mode: 'targets', targetSquares: ['d5', 'g8'], arrows: [cleanArrow('f3', 'd5'), cleanArrow('d5', 'g8')] },
      { id: 'bishop-p2', title: 'Light-Square Sweep', prompt: 'Collect all six stars along the diagonals.', hint: 'Every star sits on a light square — chain clean diagonals.', fen: '8/8/8/8/8/1B6/8/8 w - - 0 1', mode: 'targets', targetSquares: ['a2', 'b1', 'b5', 'd1', 'd3', 'e2'] },
      { id: 'bishop-p3', title: 'Cross-Board Slant', prompt: 'Capture all six stars from the center.', hint: 'Try swinging to g7 or a1 first to keep diagonals open.', fen: '8/8/8/8/3B4/8/8/8 w - - 0 1', mode: 'targets', targetSquares: ['a1', 'b6', 'c1', 'e3', 'g7', 'h6'] },
      { id: 'bishop-p4', title: 'Zig-Zag Stars', prompt: 'Collect every star with one bishop.', hint: 'Chain adjacent diagonals like c2 → b1 → a4.', fen: '8/8/8/8/2B5/8/8/8 w - - 0 1', mode: 'targets', targetSquares: ['a4', 'b1', 'b3', 'c2', 'd3', 'e2'] },
      { id: 'bishop-p5', title: 'The Bishop Pair', prompt: 'Use both bishops to cover light and dark squares!', hint: 'One bishop collects dark stars, the other collects light stars.', fen: '8/8/8/8/8/8/8/2B2B2 w - - 0 1', mode: 'targets', targetSquares: ['d3', 'd4', 'd5', 'e3', 'e4', 'e5'] }
    ]
  },
  {
    id: 'queen',
    sectionId: 'learn_to_play',
    orderInSection: 3,
    globalOrder: 3,
    title: 'The Queen',
    subtitle: 'Rook + Bishop combined',
    coachIntro: 'The queen is the strongest piece on the board — straight lines AND diagonals!',
    icon: 'queen',
    parts: [
      { id: 'queen-p1', title: 'Power Combo', prompt: 'Slide straight to e5, then diagonally to b8.', hint: 'Combine a rook step with a bishop step.', fen: '8/8/8/8/8/8/4Q3/8 w - - 0 1', mode: 'targets', targetSquares: ['e5', 'b8'], arrows: [cleanArrow('e2', 'e5'), cleanArrow('e5', 'b8')] },
      { id: 'queen-p2', title: 'Four-Corner Hunt', prompt: 'Grab all four stars from the center.', hint: 'Look at f2, f8, h3, and a3.', fen: '8/8/8/8/3Q4/8/8/8 w - - 0 1', mode: 'targets', targetSquares: ['a3', 'f2', 'f8', 'h3'] },
      { id: 'queen-p3', title: 'Six-Star Queen', prompt: 'Sweep all six stars around the board.', hint: 'Link diagonal and rank moves cleanly.', fen: '8/8/8/8/2Q5/8/8/8 w - - 0 1', mode: 'targets', targetSquares: ['a3', 'd6', 'f1', 'f8', 'g3', 'h6'] },
      { id: 'queen-p4', title: 'Royal Zig-Zag', prompt: 'Collect all seven stars efficiently.', hint: 'Start by grabbing g8 or g1 along the open file.', fen: '8/6Q1/8/8/8/8/8/8 w - - 0 1', mode: 'targets', targetSquares: ['a2', 'b5', 'd3', 'g1', 'g8', 'h2', 'h5'] },
      { id: 'queen-p5', title: 'Grand Tour', prompt: 'Clear all eight stars with one queen.', hint: 'Use the h-file and diagonals together.', fen: '8/8/8/8/8/8/8/4Q3 w - - 0 1', mode: 'targets', targetSquares: ['a6', 'd1', 'f2', 'f6', 'g6', 'g8', 'h1', 'h4'] }
    ]
  },
  {
    id: 'king',
    sectionId: 'learn_to_play',
    orderInSection: 4,
    globalOrder: 4,
    title: 'The King',
    subtitle: 'Slow, steady & vital',
    coachIntro: 'The king steps one square in any direction — protect him at all costs!',
    icon: 'king',
    parts: [
      { id: 'king-p1', title: 'Three Careful Steps', prompt: 'Walk your king up to the star on e6.', hint: 'Step d4, d5, then e6 — one square per turn.', fen: '8/8/8/8/8/3K4/8/8 w - - 0 1', mode: 'targets', targetSquares: ['e6'], arrows: [cleanArrow('d3', 'd4'), cleanArrow('d4', 'd5'), cleanArrow('d5', 'e6')] },
      { id: 'king-p2', title: 'Royal Stroll', prompt: 'Collect all four stars one square at a time.', hint: 'March left along the 2nd and 3rd ranks.', fen: '8/8/8/8/8/8/8/4K3 w - - 0 1', mode: 'targets', targetSquares: ['c2', 'd3', 'e2', 'e3'] },
      { id: 'king-p3', title: 'Central Circle', prompt: 'Grab all six stars around the center.', hint: 'Walk clockwise or counter-clockwise around the ring.', fen: '8/8/8/4K3/8/8/8/8 w - - 0 1', mode: 'targets', targetSquares: ['b5', 'c5', 'd6', 'e3', 'f3', 'g4'] },
      { id: 'king-p4', title: 'King Escapes Check', prompt: 'Step the king off the attacked rank.', hint: 'Your king is under attack by the rook — move to safety.', fen: '4k3/8/8/8/8/8/r7/4K3 w - - 0 1', mode: 'targets', targetSquares: ['e2'] },
      { id: 'king-p5', title: 'Defend with the King', prompt: 'March the king to capture the loose pawn.', hint: 'Attack the unguarded pawn directly on e4.', fen: '8/8/8/8/4p3/8/3K4/8 w - - 0 1', mode: 'capture_all' }
    ]
  },
  {
    id: 'knight',
    sectionId: 'learn_to_play',
    orderInSection: 5,
    globalOrder: 5,
    title: 'The Knight',
    subtitle: 'L-shaped jumpers',
    coachIntro: 'Knights hop in an L-shape (2 squares + 1 square) and jump right over pieces!',
    icon: 'knight',
    parts: [
      { id: 'knight-p1', title: 'First L-Jump', prompt: 'Jump to c5 and then d7.', hint: 'Two left, one up — then one right, two up.', fen: '8/8/8/8/4N3/8/8/8 w - - 0 1', mode: 'targets', targetSquares: ['c5', 'd7'], arrows: [cleanArrow('e4', 'c5'), cleanArrow('c5', 'd7')] },
      { id: 'knight-p2', title: 'Five-Star Forker', prompt: 'Hop through all five stars near the top.', hint: 'Plan your next L-jump before stepping.', fen: '8/2N5/8/8/8/8/8/8 w - - 0 1', mode: 'targets', targetSquares: ['b6', 'd5', 'd7', 'e6', 'f4'] },
      { id: 'knight-p3', title: 'Center Knight Loop', prompt: 'Collect all six stars around the center.', hint: 'Use e4, c3, f2, and g6 in clean L-shapes.', fen: '8/8/8/8/8/3N4/8/8 w - - 0 1', mode: 'targets', targetSquares: ['c3', 'e2', 'e4', 'f2', 'f4', 'g6'] },
      { id: 'knight-p4', title: 'Knight Ring', prompt: 'Every star hugs the knight — jump cleanly to clear all eight!', hint: 'Jump two squares away and back in to reach adjacent squares.', fen: '8/8/8/8/5N2/8/8/8 w - - 0 1', mode: 'targets', targetSquares: ['e3', 'e4', 'e5', 'f3', 'f5', 'g3', 'g4', 'g5'] },
      { id: 'knight-p5', title: 'Grand Knight Run', prompt: 'Clear all seven stars across the board.', hint: 'Knights swap square colors every jump — keep going!', fen: '8/8/8/8/8/8/8/1N6 w - - 0 1', mode: 'targets', targetSquares: ['c3', 'd4', 'e2', 'f3', 'f7', 'g5', 'h8'] }
    ]
  },
  {
    id: 'pawn',
    sectionId: 'learn_to_play',
    orderInSection: 6,
    globalOrder: 6,
    title: 'The Pawn',
    subtitle: 'Forward march & promotion',
    coachIntro: 'Pawns march straight forward, capture diagonally, and promote into a Queen on the 8th rank!',
    icon: 'pawn',
    parts: [
      { id: 'pawn-p1', title: 'Promote to a Queen', prompt: 'March to a8 to promote, then grab the star on f3!', hint: 'Push a6 → a7 → a8 (auto-Queen) → f3.', fen: '8/8/8/P7/8/8/8/8 w - - 0 1', mode: 'targets', targetSquares: ['f3'], arrows: [cleanArrow('a5', 'a6'), cleanArrow('a6', 'a7'), cleanArrow('a7', 'a8'), cleanArrow('a8', 'f3')] },
      { id: 'pawn-p2', title: 'Double First Step', prompt: 'Use the pawn’s two-square opening push to reach d6.', hint: 'Push e2 to e4, then promote to grab d6.', fen: '8/8/8/8/8/8/4P3/8 w - - 0 1', mode: 'targets', targetSquares: ['d6'], arrows: [cleanArrow('e2', 'e4')] },
      { id: 'pawn-p3', title: 'Capture Diagonally', prompt: 'Use your pawns to capture both black pawns diagonally!', hint: 'Pawns capture one square diagonally forward — take b5 and d5.', fen: '8/8/8/1p1p4/P3P3/8/8/8 w - - 0 1', mode: 'capture_all' },
      { id: 'pawn-p4', title: 'Pawn Chain Captures', prompt: 'Sweep all three black pawns using diagonal captures!', hint: 'Capture b5, d6, and f5 cleanly with your pawns.', fen: '8/8/3p4/1pP2p2/P3P3/8/8/8 w - - 0 1', mode: 'capture_all' },
      { id: 'pawn-p5', title: 'Breakthrough Promotion', prompt: 'Promote one of your pawns into a Queen.', hint: 'Push the unblocked pawn to the 8th rank.', fen: '8/8/8/8/8/8/2PPPP2/8 w - - 0 1', mode: 'targets', targetSquares: ['c5', 'd5', 'e5', 'f5'] }
    ]
  },
  {
    id: 'capture',
    sectionId: 'learn_to_play',
    orderInSection: 7,
    globalOrder: 7,
    title: 'Catching Pieces',
    subtitle: 'Rook, Queen, Bishop & Knight',
    coachIntro: 'Spot undefended enemy pieces and capture them cleanly without losing yours!',
    icon: 'rook',
    parts: [
      { id: 'capture-p1', title: 'Catching Pieces with Rook', prompt: 'Capture both black pawns with your rook.', hint: 'Take c7 first, then swing right to take f7.', fen: '8/2p2p2/8/8/8/2R5/8/8 w - - 0 1', mode: 'capture_all', arrows: [cleanArrow('c3', 'c7'), cleanArrow('c7', 'f7')] },
      { id: 'capture-p2', title: 'Catching Pieces with Queen', prompt: 'Take the black pieces without losing your queen!', hint: 'Capture the rook on c7 FIRST so it cannot take back on f7.', fen: '8/2r2p2/8/8/5Q2/8/8/8 w - - 0 1', mode: 'capture_all', arrows: [cleanArrow('f4', 'c7'), cleanArrow('f4', 'f7', 'red')] },
      { id: 'capture-p3', title: 'Catching Pieces with Bishop', prompt: 'Sweep all three black pieces safely with your bishop.', hint: 'Take the undefended rook first — watch who guards whom!', fen: '8/5r2/8/1r3p2/8/3B4/8/8 w - - 0 1', mode: 'capture_all' },
      { id: 'capture-p4', title: 'Queen Hunter', prompt: 'Capture all four enemy pieces safely with your queen.', hint: 'Pick off the undefended pieces first.', fen: '8/5b2/5p2/3n2p1/8/6Q1/8/8 w - - 0 1', mode: 'capture_all' },
      { id: 'capture-p5', title: 'Catching Pieces with Knight', prompt: 'Use L-jumps to grab every black piece safely.', hint: 'Jump onto the undefended pawn or queen — keep your knight safe!', fen: '8/3b4/2p2q2/8/3p1N2/8/8/8 w - - 0 1', mode: 'capture_all' }
    ]
  },
  {
    id: 'protection',
    sectionId: 'learn_to_play',
    orderInSection: 8,
    globalOrder: 8,
    title: 'Protection',
    subtitle: 'Escape or defend',
    coachIntro: 'Whenever a piece is attacked, save it by moving away, blocking, or protecting it!',
    icon: 'king',
    parts: [
      { id: 'protection-p1', title: 'Escape the Diagonal', prompt: 'Your rook on a1 is attacked by the bishop — move it to safety!', hint: 'Slide the rook to c1 off the a1-e5 diagonal.', fen: '8/8/8/4bb2/8/8/P2P4/R2K4 w - - 0 1', mode: 'targets', targetSquares: ['c1'], arrows: [cleanArrow('e5', 'a1', 'red'), cleanArrow('a1', 'c1')] },
      { id: 'protection-p2', title: 'Defend with the Rook', prompt: 'Save the trapped knight by backing it up with your rook.', hint: 'Move the rook to a2 to defend the knight on a7.', fen: '8/N2q4/8/8/8/8/6R1/8 w - - 0 1', mode: 'targets', targetSquares: ['a2'], arrows: [cleanArrow('g2', 'a2'), cleanArrow('a2', 'a7', 'green')] },
      { id: 'protection-p3', title: 'Block the Attack', prompt: 'Block the dark-squared bishop threatening your rook on a1!', hint: 'Push the d-pawn to d4 to shut the diagonal.', fen: '1r6/8/5b2/8/8/5N2/P2P4/R1B5 w - - 0 1', mode: 'targets', targetSquares: ['d4'], arrows: [cleanArrow('f6', 'a1', 'red'), cleanArrow('d2', 'd4')] },
      { id: 'protection-p4', title: 'Protect the Hanging Bishop', prompt: 'Your knight on f6 is attacked by the queen — move it safely!', hint: 'Jump to e4, d5, or g4 outside the queen’s sight.', fen: '8/8/2q2N2/8/8/8/8/8 w - - 0 1', mode: 'targets', targetSquares: ['d5'] },
      { id: 'protection-p5', title: 'Keep the Bishop Guarded', prompt: 'Back up the bishop on b6 using your pawn.', hint: 'Push c4 to c5 to protect the bishop diagonally.', fen: '8/8/1Bq5/8/2P5/8/8/8 w - - 0 1', mode: 'targets', targetSquares: ['c5'] }
    ]
  },
  {
    id: 'combat',
    sectionId: 'learn_to_play',
    orderInSection: 9,
    globalOrder: 9,
    title: 'Combat',
    subtitle: 'Attack & win trades',
    coachIntro: 'Attack enemy pieces twice, force them off defense, and scoop them up!',
    icon: 'knight',
    parts: [
      { id: 'combat-p1', title: 'Push & Win the Rook', prompt: 'Protect your pawn or corner the rook and capture it!', hint: 'Slide the bishop to f2 to skewer/capture d4.', fen: '8/8/8/8/P2r4/6B1/8/8 w - - 0 1', mode: 'capture_all', arrows: [cleanArrow('g3', 'f2'), cleanArrow('f2', 'd4')] },
      { id: 'combat-p2', title: 'Clean Up the Board', prompt: 'Capture both the black rook and bishop safely.', hint: 'Notice which piece is completely undefended first.', fen: '2r5/8/3b4/2P5/8/1P6/2B5/8 w - - 0 1', mode: 'capture_all' },
      { id: 'combat-p3', title: 'Queen + Pawns vs Rook & Knight', prompt: 'Win the knight and rook without losing your queen.', hint: 'Pick off the loose piece with your queen first.', fen: '1r6/8/5n2/3P4/4P1P1/1Q6/8/8 w - - 0 1', mode: 'capture_all' },
      { id: 'combat-p4', title: 'Knight & Pawn Assault', prompt: 'Win both enemy pieces cleanly.', hint: 'Use your knight to grab whichever piece is unguarded.', fen: '2r5/8/3N4/5b2/8/8/PPP5/8 w - - 0 1', mode: 'capture_all' },
      { id: 'combat-p5', title: 'Full Squad Cleanup', prompt: 'Out-calculate and capture the loose enemy pieces.', hint: 'Guard your own pieces while grabbing the queen or rook.', fen: '8/6q1/8/4P1P1/8/4B3/r2P2N1/8 w - - 0 1', mode: 'capture_all' }
    ]
  },
  {
    id: 'value',
    sectionId: 'learn_to_play',
    orderInSection: 10,
    globalOrder: 10,
    title: 'Piece Value',
    subtitle: 'Pawn 1 • N/B 3 • R 5 • Q 9',
    coachIntro: 'Always take the highest-value undefended piece on the board!',
    icon: 'queen',
    parts: [
      { id: 'value-p1', title: 'Queen Beats Bishop', prompt: 'Your pawn can capture the Queen or the Knight — take the biggest prize!', hint: 'The Queen is worth 9 points! Capture on c6.', fen: '8/8/2qrbnp1/3P4/8/8/8/8 w - - 0 1', mode: 'capture_best', bestMove: 'd5c6', arrows: [cleanArrow('d5', 'c6')] },
      { id: 'value-p2', title: 'Safe Value Trade', prompt: 'Choose the best piece to capture safely with your queen.', hint: 'Look at e6 (undefended bishop) vs g4 (guarded?).', fen: '8/8/4b3/1p6/6r1/8/4Q3/8 w - - 0 1', mode: 'capture_best', bestMove: 'e2e6' },
      { id: 'value-p3', title: 'Only Legal Capture', prompt: 'Capture the highest-value piece that leaves your king safe!', hint: 'Take the knight on e4 with your king.', fen: '5b2/8/6N1/2q5/3Kn3/2rp4/3B4/8 w - - 0 1', mode: 'capture_best', bestMove: 'd4e4' },
      { id: 'value-p4', title: 'Highest Free Piece', prompt: 'Take the most valuable enemy piece with a legal move.', hint: 'Check what your king on e2 can capture on d1.', fen: '1k4q1/pp6/8/3B4/2P5/1P1p2P1/P3Kr1P/3n4 w - - 0 1', mode: 'capture_best', bestMove: 'e2d1' },
      { id: 'value-p5', title: 'Spot the Free Rook', prompt: 'Grab the highest-value hanging piece!', hint: 'Your bishop on c1 stares straight at the rook on h6.', fen: '7k/3bqp1p/7r/5N2/6K1/6n1/PPP5/R1B5 w - - 0 1', mode: 'capture_best', bestMove: 'c1h6' }
    ]
  }
];

// ---------------------------------------------------------------------------
// SECTION 2: BEGINNER (10 Lessons × 5 Parts) — Lichess Learn + Wood/Iron Puzzles
// ---------------------------------------------------------------------------
let gOrder = 11;
const beginnerLessons = [
  {
    id: 'check1',
    sectionId: 'beginner',
    orderInSection: 1,
    globalOrder: gOrder++,
    title: 'Check in One',
    subtitle: 'Attack the enemy king',
    coachIntro: 'A check forces the enemy king to answer right away!',
    icon: 'rook',
    parts: [
      { id: 'check1-p1', title: 'Rook Check', prompt: 'Deliver a check to the black king in 1 move.', hint: 'Slide the rook across to e1.', fen: '4k3/8/2b5/8/8/8/8/R7 w - - 0 1', mode: 'make_check', arrows: [cleanArrow('a1', 'e1')] },
      { id: 'check1-p2', title: 'Queen Check', prompt: 'Attack the black king with your queen.', hint: 'Try e6, b3→b6, or f7? Check safely!', fen: '8/8/4k3/3n4/8/1Q6/8/8 w - - 0 1', mode: 'make_check' },
      { id: 'check1-p3', title: 'Bishop Check', prompt: 'Give check along a diagonal with your bishop.', hint: 'Aim your bishop at the e8 king.', fen: '3qk3/1pp5/3p4/4p3/8/3B4/6r1/8 w - - 0 1', mode: 'make_check' },
      { id: 'check1-p4', title: 'Knight Fork Check', prompt: 'Jump your knight to check the king.', hint: 'Check from d6 or c5!', fen: '2r2q2/2n5/8/4k3/8/2N1P3/3P2B1/8 w - - 0 1', mode: 'make_check' },
      { id: 'check1-p5', title: 'Royal Check', prompt: 'Find a move that gives check to the black king.', hint: 'Look at your knight and bishop diagonals.', fen: '8/2b1q2n/1ppk4/2N5/8/8/8/8 w - - 0 1', mode: 'make_check' }
    ]
  },
  {
    id: 'castling',
    sectionId: 'beginner',
    orderInSection: 2,
    globalOrder: gOrder++,
    title: 'Castling',
    subtitle: 'King safety & active rook',
    coachIntro: 'Castling tucks your king safely behind pawns and brings your rook into play in one move!',
    icon: 'king',
    parts: [
      { id: 'castle-p1', title: 'Kingside Castle (O-O)', prompt: 'Move your king two squares toward the h-rook to castle!', hint: 'Drag your king from e1 to g1.', fen: 'rnbqkbnr/pppppppp/8/8/2B5/4PN2/PPPP1PPP/RNBQK2R w KQkq - 0 1', mode: 'castle', bestMove: 'e1g1', arrows: [cleanArrow('e1', 'g1')] },
      { id: 'castle-p2', title: 'Queenside Castle (O-O-O)', prompt: 'Castle long on the queenside!', hint: 'Drag your king from e1 to c1.', fen: 'rnbqkbnr/pppppppp/8/8/4P3/1PN5/PBPPQPPP/R3KBNR w KQkq - 0 1', mode: 'castle', bestMove: 'e1c1', arrows: [cleanArrow('e1', 'c1')] },
      { id: 'castle-p3', title: 'Complete the Kingside Castle', prompt: 'Your path is clear — castle kingside to tuck the king away!', hint: 'Drag your king from e1 to g1.', fen: 'rnbqkbnr/pppppppp/8/8/8/4PN2/PPPPBPPP/RNBQK2R w KQkq - 0 1', mode: 'castle', bestMove: 'e1g1', arrows: [cleanArrow('e1', 'g1')] },
      { id: 'castle-p4', title: 'Shelter Behind Pawns', prompt: 'Castle kingside to protect the king immediately.', hint: 'Drag e1 to g1.', fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1', mode: 'castle', bestMove: 'e1g1' },
      { id: 'castle-p5', title: 'Connect the Rooks', prompt: 'Castle queenside to activate your a1 rook!', hint: 'Drag e1 to c1.', fen: 'r1bqkb1r/ppp2ppp/2np1n2/4p3/4P3/2NPB3/PPPQ1PPP/R3KBNR w KQkq - 0 1', mode: 'castle', bestMove: 'e1c1' }
    ]
  },
  makePuzzleLesson('beg-free-pieces', 'beginner', 3, gOrder++, 'Free Pieces', 'Spot hanging targets', 'Always check which enemy piece has zero defenders!', 'queen', ['wood'], /Hanging|Free|Capture|Win/i),
  makePuzzleLesson('beg-back-rank', 'beginner', 4, gOrder++, 'Back Rank Mate', 'Trap the sheltered king', 'When pawns block the king’s escape, invade the 8th rank!', 'rook', ['wood', 'iron'], /Back Rank/i),
  makePuzzleLesson('beg-mate-in-1', 'beginner', 5, gOrder++, 'Checkmate in 1', 'Deliver the final blow', 'Find the single move that leaves zero legal escapes.', 'queen', ['wood'], /Mate|Checkmate/i),
  makePuzzleLesson('beg-queen-mate', 'beginner', 6, gOrder++, 'Queen & Pawn Mates', 'Close the net', 'A queen backed up by a pawn delivers brutal close-range mates!', 'queen', ['wood', 'iron'], /Queen.*Mate|Supported/i),
  makePuzzleLesson('beg-knight-fork', 'beginner', 7, gOrder++, 'Knight Forks', 'Hit two pieces at once', 'Knights love jumping between kings and queens!', 'knight', ['wood', 'iron'], /Knight Fork/i),
  makePuzzleLesson('beg-pawn-fork', 'beginner', 8, gOrder++, 'Pawn Forks', 'Small piece, big prize', 'A tiny pawn attacking two pieces wins material for sure.', 'pawn', ['wood', 'iron'], /Pawn Fork/i),
  makePuzzleLesson('beg-ladder-mate', 'beginner', 9, gOrder++, 'Ladder Checkmate', 'Two rooks squeeze the king', 'Alternate straight checks rank-by-rank to finish the game.', 'rook', ['wood', 'iron'], /Ladder|Boxed/i),
  makePuzzleLesson('beg-queen-checks', 'beginner', 10, gOrder++, 'Winning Queen Checks', 'Check & scoop', 'Forcing checks let your queen pick up loose targets for free.', 'queen', ['wood', 'iron'], /Queen Check/i)
];

// ---------------------------------------------------------------------------
// SECTIONS 3..7 (50 Real Stockfish-Verified Lessons × 5 Parts = 250 Parts)
// ---------------------------------------------------------------------------
const intermediateLessons = [
  makePuzzleLesson('int-pins', 'intermediate', 1, gOrder++, 'Pins & Capture', 'Freeze defenders in place', 'A pinned piece cannot move without exposing a bigger prize behind it.', 'bishop', ['iron', 'bronze'], /Pin/i),
  makePuzzleLesson('int-deflection', 'intermediate', 2, gOrder++, 'Deflection Basics', 'Pull guards off duty', 'Attack the defender with a forcing threat so it abandons its post.', 'queen', ['iron', 'bronze'], /Deflection/i),
  makePuzzleLesson('int-overloading', 'intermediate', 3, gOrder++, 'Overloading', 'One piece, two jobs', 'A defender tied to two duties collapses the moment you hit both.', 'rook', ['iron', 'bronze', 'silver'], /Overload/i),
  makePuzzleLesson('int-back-rank-traps', 'intermediate', 4, gOrder++, 'Back Rank Traps', 'Punish careless kings', 'Even blocked back ranks shatter with a sharp deflection!', 'rook', ['iron', 'bronze'], /Back Rank/i),
  makePuzzleLesson('int-royal-tactics', 'intermediate', 5, gOrder++, 'Royal Forks', 'King & Queen double-hits', 'Check the king while aiming at the queen or rook.', 'knight', ['iron', 'bronze'], /Royal|Fork/i),
  makePuzzleLesson('int-battery', 'intermediate', 6, gOrder++, 'Diagonal Batteries', 'Line up Bishop + Queen', 'Double up long-range pieces toward the enemy king.', 'bishop', ['bronze', 'silver'], /Battery|Diagonal/i),
  makePuzzleLesson('int-mate-in-2', 'intermediate', 7, gOrder++, 'Mate in Two', 'Plan the follow-up', 'Visualize the forcing check AND the finishing mate together.', 'queen', ['bronze', 'silver'], /Mate in 2|Supported/i),
  makePuzzleLesson('int-exposed-king', 'intermediate', 8, gOrder++, 'Exposed King Hunts', 'Don’t let them breathe', 'Chain checks so the enemy king never finds cover.', 'queen', ['bronze', 'silver'], /Exposed|Check/i),
  makePuzzleLesson('int-clearance', 'intermediate', 9, gOrder++, 'Clearance Moves', 'Open the lane', 'Vacate a square with tempo to unleash the piece behind it.', 'bishop', ['bronze', 'silver'], /Clearance/i),
  makePuzzleLesson('int-counter', 'intermediate', 10, gOrder++, 'Tactical Combinations', 'Calculate before swinging', 'Put pins, forks, and checks together in one sharp sequence.', 'knight', ['iron', 'bronze'])
];

const advancedLessons = [
  makePuzzleLesson('adv-deflection', 'advanced', 1, gOrder++, 'Deep Deflection', 'Force fatal concessions', 'Sacrifice briefly to drag a vital defender off the mating square.', 'queen', ['silver', 'gold'], /Deflection/i),
  makePuzzleLesson('adv-abs-pin', 'advanced', 2, gOrder++, 'Absolute Pin Mates', 'Exploit frozen guards', 'When a piece is pinned to the king, even defended squares collapse.', 'bishop', ['silver', 'gold'], /Pin/i),
  makePuzzleLesson('adv-overload', 'advanced', 3, gOrder++, 'Double Overloads', 'Stretch defenders thin', 'Identify which enemy piece is doing double duty and strike!', 'rook', ['silver', 'gold'], /Overload/i),
  makePuzzleLesson('adv-clear', 'advanced', 4, gOrder++, 'Clearance Sacrifices', 'Create open highways', 'Step aside with check or threat to release your heavy artillery.', 'rook', ['silver', 'gold'], /Clearance/i),
  makePuzzleLesson('adv-queen-hunt', 'advanced', 5, gOrder++, 'Queen Traps & Forks', 'Snare the heavy piece', 'Look beyond direct mates — winning a queen decides everything.', 'queen', ['silver', 'gold'], /Queen/i),
  makePuzzleLesson('adv-back-rank', 'advanced', 6, gOrder++, 'Multi-Move Back Rank', 'Layered 8th-rank hits', 'Clear guards one by one before invading the back rank.', 'rook', ['silver', 'gold'], /Back Rank/i),
  makePuzzleLesson('adv-wedges', 'advanced', 7, gOrder++, 'Pawn Wedge Mates', 'Suffocate the king', 'Advanced pawns steal flight squares right beside the enemy king.', 'pawn', ['silver', 'gold'], /Pawn|Wedge/i),
  makePuzzleLesson('adv-royal', 'advanced', 8, gOrder++, 'Royal Attacks', 'Forcing king walks', 'Drag the opponent’s king into the crossfire.', 'king', ['silver', 'gold'], /Mate|Royal/i),
  makePuzzleLesson('adv-sharp-lines', 'advanced', 9, gOrder++, 'Sharp Middle-Game', 'Precision under pressure', 'Every candidate move matters — compare replies carefully.', 'knight', ['silver', 'gold']),
  makePuzzleLesson('adv-calc', 'advanced', 10, gOrder++, 'Deep Calculation', 'Read 3 moves ahead', 'Verify every enemy defense before committing to the tactic.', 'queen', ['silver', 'gold'])
];

const advancedStrategyLessons = [
  makePuzzleLesson('str-1', 'advanced_strategy', 1, gOrder++, 'Active Rook Lifts', 'Command open files', 'Open files and the 7th rank win games without guesswork.', 'rook', ['gold', 'platinum']),
  makePuzzleLesson('str-2', 'advanced_strategy', 2, gOrder++, 'Dominant Outposts', 'Plant unassailable pieces', 'Spot squares enemy pawns can never attack again.', 'knight', ['gold', 'platinum']),
  makePuzzleLesson('str-3', 'advanced_strategy', 3, gOrder++, 'Bishop Pair Power', 'Control both color complexes', 'Two bishops slice through open boards effortlessly.', 'bishop', ['gold', 'platinum']),
  makePuzzleLesson('str-4', 'advanced_strategy', 4, gOrder++, 'King Safety Races', 'Strike first, strike fast', 'When opposite sides attack, forcing tempo decides it.', 'king', ['gold', 'platinum']),
  makePuzzleLesson('str-5', 'advanced_strategy', 5, gOrder++, 'Pawn Structure Breaks', 'Rip open cramped walls', 'One timely pawn push wakes up every dormant piece.', 'pawn', ['gold', 'platinum']),
  makePuzzleLesson('str-6', 'advanced_strategy', 6, gOrder++, 'Deflection Plans', 'Undermine strongholds', 'Disrupt enemy coordination before launching the decisive blow.', 'queen', ['gold', 'platinum']),
  makePuzzleLesson('str-7', 'advanced_strategy', 7, gOrder++, 'Weak Square Exploits', 'Invade color holes', 'Infiltrate unguarded squares beside the castled king.', 'bishop', ['gold', 'platinum']),
  makePuzzleLesson('str-8', 'advanced_strategy', 8, gOrder++, 'Prophylactic Stops', 'Crush counterplay first', 'Spotting the opponent’s threat unlocks the strongest refutation.', 'rook', ['gold', 'platinum']),
  makePuzzleLesson('str-9', 'advanced_strategy', 9, gOrder++, 'Dynamic Sacrifices', 'Trade material for initiative', 'Initiative beats passive material every time when the king is bare.', 'queen', ['gold', 'platinum']),
  makePuzzleLesson('str-10', 'advanced_strategy', 10, gOrder++, 'Converting Edges', 'Close winning positions', 'Turn small advantages into clean forcing wins.', 'king', ['gold', 'platinum'])
];

const tacticalMasteryLessons = [
  makePuzzleLesson('tac-1', 'tactical_mastery', 1, gOrder++, 'Elite Forcing Lines', 'Zero wasted moves', 'Combine sacrifices, checks, and quiet killers cleanly.', 'queen', ['platinum', 'diamond']),
  makePuzzleLesson('tac-2', 'tactical_mastery', 2, gOrder++, 'Hidden Deflections', 'Surprise tactical shots', 'Look for the unexpected square that collapses defense.', 'rook', ['platinum', 'diamond']),
  makePuzzleLesson('tac-3', 'tactical_mastery', 3, gOrder++, 'Pin & Skewer Chains', 'Layered geometry', 'One pinned defender often hides a second tactical blow.', 'bishop', ['platinum', 'diamond']),
  makePuzzleLesson('tac-4', 'tactical_mastery', 4, gOrder++, 'Decoy Combinations', 'Lure pieces onto forks', 'Drag the king or queen straight onto a deadly landing square.', 'knight', ['platinum', 'diamond']),
  makePuzzleLesson('tac-5', 'tactical_mastery', 5, gOrder++, 'Quiet Killer Moves', 'Silent threats sting hardest', 'Not every knockout move is a check — watch for unstoppable mates.', 'queen', ['platinum', 'diamond']),
  makePuzzleLesson('tac-6', 'tactical_mastery', 6, gOrder++, 'Cross-Board Attacks', 'Sweeping diagonals & files', 'Bring your reserve rook or bishop right into the attack.', 'rook', ['platinum', 'diamond']),
  makePuzzleLesson('tac-7', 'tactical_mastery', 7, gOrder++, 'Interference & X-Rays', 'Break communication lines', 'Cut off defending pieces across files and diagonals.', 'bishop', ['platinum', 'diamond']),
  makePuzzleLesson('tac-8', 'tactical_mastery', 8, gOrder++, 'Knight Outpost Mates', 'Jumping around shields', 'Knights weave through jammed pawns to strike kings directly.', 'knight', ['platinum', 'diamond']),
  makePuzzleLesson('tac-9', 'tactical_mastery', 9, gOrder++, 'Precision Defenses', 'Turn tables sharply', 'Punish over-extended attacks with ice-cold refutations.', 'king', ['platinum', 'diamond']),
  makePuzzleLesson('tac-10', 'tactical_mastery', 10, gOrder++, 'Master Tactics Exam', 'Diamond-level sequences', 'Calculate cleanly to the very last forcing capture.', 'queen', ['platinum', 'diamond'])
];

const endgameMasteryLessons = [
  makePuzzleLesson('end-1', 'endgame_mastery', 1, gOrder++, 'Decisive King Moves', 'Activate the king late', 'In the endgame your king is an attacking powerhouse.', 'king', ['diamond', 'obsidian']),
  makePuzzleLesson('end-2', 'endgame_mastery', 2, gOrder++, 'Passed Pawn Races', 'Every tempo counts', 'Push passed pawns ruthlessly when defense lags behind.', 'pawn', ['diamond', 'obsidian']),
  makePuzzleLesson('end-3', 'endgame_mastery', 3, gOrder++, 'Rook Endgame Precision', 'Cut off the king', 'Use your rook actively behind passed pawns.', 'rook', ['diamond', 'obsidian']),
  makePuzzleLesson('end-4', 'endgame_mastery', 4, gOrder++, 'Mating Nets', 'Tighten the noose', 'Take away escape squares until mate is unavoidable.', 'queen', ['diamond', 'obsidian']),
  makePuzzleLesson('end-5', 'endgame_mastery', 5, gOrder++, 'Minor Piece Finesse', 'Bishop vs Knight subtleties', 'Use diagonals and zugzwang to outplay stubborn defense.', 'bishop', ['diamond', 'obsidian']),
  makePuzzleLesson('end-6', 'endgame_mastery', 6, gOrder++, 'Tactical Endgames', 'Swindles & knockouts', 'Even stripped-down boards hide razor-sharp forks and skewers.', 'knight', ['diamond', 'obsidian']),
  makePuzzleLesson('end-7', 'endgame_mastery', 7, gOrder++, 'Breakthrough Sacrifices', 'Sac to promote', 'Sometimes giving up one pawn clears the runaway path for another.', 'pawn', ['diamond', 'obsidian']),
  makePuzzleLesson('end-8', 'endgame_mastery', 8, gOrder++, 'Obsidian Conversion', 'Zero mistakes allowed', 'Find the sole winning move in razor-thin positions.', 'rook', ['diamond', 'obsidian']),
  makePuzzleLesson('end-9', 'endgame_mastery', 9, gOrder++, 'Apex Mating Studies', 'Grandmaster geometry', 'Force checkmate with minimal material remaining.', 'queen', ['diamond', 'obsidian']),
  makePuzzleLesson('end-10', 'endgame_mastery', 10, gOrder++, 'Grandmaster Finale', 'Ultimate mastery test', 'Finish the entire OnyxCoach curriculum with five apex tests!', 'king', ['diamond', 'obsidian'])
];

const SECTIONS = [
  {
    id: 'learn_to_play',
    title: 'Learn To Play',
    subtitle: 'Pieces, captures & value',
    accent: '#2dd4bf',
    tileBgA: '#163f3d',
    tileBgB: '#123331',
    glow: 'rgba(29, 181, 155, 0.24)',
    nodeTop: '#1db59b',
    nodeTopHi: '#42d9be',
    nodeRim: '#0e695a',
    nodeBorder: '#8ff5e2',
    lessons: learnToPlayLessons
  },
  {
    id: 'beginner',
    title: 'Beginner',
    subtitle: 'Checks, mates & forks',
    accent: '#a3e635',
    tileBgA: '#233b1d',
    tileBgB: '#1b2f16',
    glow: 'rgba(129, 182, 76, 0.22)',
    nodeTop: '#7cb543',
    nodeTopHi: '#9ad162',
    nodeRim: '#41691c',
    nodeBorder: '#c9f29b',
    lessons: beginnerLessons
  },
  {
    id: 'intermediate',
    title: 'Intermediate',
    subtitle: 'Pins, deflections & combos',
    accent: '#fb923c',
    tileBgA: '#3d2817',
    tileBgB: '#301f12',
    glow: 'rgba(234, 123, 53, 0.22)',
    nodeTop: '#e07a34',
    nodeTopHi: '#f59c5b',
    nodeRim: '#803c10',
    nodeBorder: '#ffd0ad',
    lessons: intermediateLessons
  },
  {
    id: 'advanced',
    title: 'Advanced',
    subtitle: 'Deep pins & calculation',
    accent: '#a78bfa',
    tileBgA: '#2b2242',
    tileBgB: '#221a36',
    glow: 'rgba(123, 95, 214, 0.22)',
    nodeTop: '#7b5fd6',
    nodeTopHi: '#9e84f0',
    nodeRim: '#442e8a',
    nodeBorder: '#d2c4ff',
    lessons: advancedLessons
  },
  {
    id: 'advanced_strategy',
    title: 'Advanced Strategy',
    subtitle: 'Plans, outposts & structure',
    accent: '#818cf8',
    tileBgA: '#1e2445',
    tileBgB: '#171c36',
    glow: 'rgba(79, 70, 229, 0.22)',
    nodeTop: '#5252e0',
    nodeTopHi: '#7878f5',
    nodeRim: '#29298a',
    nodeBorder: '#c7d2fe',
    lessons: advancedStrategyLessons
  },
  {
    id: 'tactical_mastery',
    title: 'Tactical Mastery',
    subtitle: 'Sacrifices & quiet killers',
    accent: '#f87171',
    tileBgA: '#3d1c22',
    tileBgB: '#30151a',
    glow: 'rgba(220, 38, 38, 0.22)',
    nodeTop: '#d63e45',
    nodeTopHi: '#f06268',
    nodeRim: '#7a191e',
    nodeBorder: '#fecaca',
    lessons: tacticalMasteryLessons
  },
  {
    id: 'endgame_mastery',
    title: 'Endgame Mastery',
    subtitle: 'Conversion & apex mates',
    accent: '#fbbf24',
    tileBgA: '#3b2d14',
    tileBgB: '#2e230f',
    glow: 'rgba(217, 119, 6, 0.22)',
    nodeTop: '#d98a16',
    nodeTopHi: '#f5b03d',
    nodeRim: '#7a4906',
    nodeBorder: '#fde68a',
    lessons: endgameMasteryLessons
  }
];

// Audit all puzzle-mode entries with chess.js right now!
let puzzleParts = 0;
let validPuzzleParts = 0;
const badParts = [];
for (const sec of SECTIONS) {
  for (const les of sec.lessons) {
    for (const part of les.parts) {
      if (part.mode === 'puzzle' || part.mode === 'castle') {
        puzzleParts++;
        try {
          const ch = new Chess(part.fen);
          const line = part.mode === 'castle' ? [part.bestMove] : part.solution;
          for (const uci of line) {
            const mv = ch.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' });
            if (!mv) throw new Error(`Illegal UCI ${uci} at ${ch.fen()}`);
          }
          validPuzzleParts++;
        } catch (err) {
          badParts.push({ id: part.id, err: err.message });
        }
      }
    }
  }
}

console.log(`Generated ${SECTIONS.length} sections, ${SECTIONS.reduce((a,s)=>a+s.lessons.length,0)} lessons, ${SECTIONS.reduce((a,s)=>a+s.lessons.reduce((b,l)=>b+l.parts.length,0),0)} total parts.`);
console.log(`Chess.js audit: ${validPuzzleParts}/${puzzleParts} legal puzzle/castle lines verified.`);
if (badParts.length) {
  console.error('BAD PARTS:', badParts);
  process.exit(1);
}

const out = `import type { LearnLesson, LearnSection } from '../types/learn';

export const LEARN_SECTIONS: LearnSection[] = ${JSON.stringify(SECTIONS, null, 2)};

export const ALL_LEARN_LESSONS: LearnLesson[] = LEARN_SECTIONS.flatMap((s) => s.lessons);
`;
fs.writeFileSync('/home/antigravity/src/data/learnCurriculum.ts', out, 'utf8');
console.log('Wrote /home/antigravity/src/data/learnCurriculum.ts');
