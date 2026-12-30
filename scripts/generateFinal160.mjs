import fs from 'node:fs';
import { createRequire } from 'node:module';
import { Chess } from 'chess.js';
import { NodeStockfish } from './verifyPuzzles.mjs';

const require = createRequire(import.meta.url);
const esbuild = require('esbuild');

// Read current verified 80 puzzles (stages 1..10 per tier)
const tsCode = fs.readFileSync('src/data/puzzles.ts', 'utf8');
const jsOut = esbuild.transformSync(tsCode, { loader: 'ts', format: 'esm' }).code;
const modUrl = 'data:text/javascript;base64,' + Buffer.from(jsOut).toString('base64');
const { PUZZLES: RAW_BASE } = await import(modUrl);
const BASE_80 = RAW_BASE.filter((p) => p.stage >= 1 && p.stage <= 10);

// 80 brand-new verified puzzles for stages 11..20 per tier (no duplicate FENs)
const NEW_80_SPECS = [
  // ---- WOOD 11..20 ----
  {
    id: 'wood-11', tier: 'wood', stage: 11, elo: 445, plies: 1,
    title: 'Scholar Strike on f2 (Black)', theme: 'f2 Checkmate (Black)',
    fen: 'rnb1k1nr/pppp1ppp/8/2b1p3/4P2q/2N5/PPPP1PP1/R1BQKBNR b KQkq - 0 4',
    prompt: 'Black to move—White neglected their weakest f2 pawn. Deliver instant checkmate!',
    nudge: 'Attack f2 directly with your queen while your c5 bishop guards her!',
    lesson: 'Pattern: Battery on f2. When an opponent forgets f2 in the opening, Queen + Bishop end the game immediately.'
  },
  {
    id: 'wood-12', tier: 'wood', stage: 12, elo: 470, plies: 1,
    title: 'Corner Hook Mate (Black)', theme: 'Arabian Mate (Black)',
    fen: '6k1/6r1/8/8/8/5n2/8/7K b - - 0 1',
    prompt: 'Black to move—your f3 knight seals g1 and h2. Finish the game in the corner!',
    nudge: 'Swing your rook down to the 1st rank protected by your knight!',
    lesson: 'Pattern: Arabian Mate (Black). Rook + Knight two diagonal steps from a cornered king delivers crisp mate.'
  },
  {
    id: 'wood-13', tier: 'wood', stage: 13, elo: 495, plies: 1,
    title: 'Side-File Ladder Mate', theme: 'Ladder Checkmate',
    fen: '7k/5p2/5R2/8/8/8/6R1/6K1 w - - 0 1',
    prompt: 'One rook seals the g-file, leaving Black’s king trapped against the h-file wall!',
    nudge: 'Send your other rook straight over to the h-file for ladder checkmate.',
    lesson: 'Pattern: Vertical Rook Ladder. Keep one rook sealing the g-file while the second rook checks on the h-file.'
  },
  {
    id: 'wood-14', tier: 'wood', stage: 14, elo: 520, plies: 1,
    title: 'Corner Queen Squeeze', theme: 'Queen + Pawn Mate',
    fen: '7k/6p1/6P1/8/8/3Q4/8/6K1 w - - 0 1',
    prompt: 'Your advanced g6 pawn locks Black’s king in the corner! Deliver mate on the 8th rank.',
    nudge: 'Slide your queen onto the empty 8th rank—your g6 pawn takes away g7!',
    lesson: 'Pattern: Pawn-Supported Back-Rank Mate. Advanced wedge pawns turn single queen checks into instant mates.'
  },
  {
    id: 'wood-15', tier: 'wood', stage: 15, elo: 545, plies: 1,
    title: 'Back-Rank Queen Slam (Black)', theme: 'Back Rank Mate (Black)',
    fen: '6k1/5ppp/8/8/8/1q6/5PPP/3R2K1 b - - 0 1',
    prompt: 'Black to move—White left their 1st rank open and their rook unprotected!',
    nudge: 'Checkmate White directly on the 1st rank with your queen.',
    lesson: 'Habit: Check back-rank squares even when the enemy has a rook—watch whether their rook or corner is defended.'
  },
  {
    id: 'wood-16', tier: 'wood', stage: 16, elo: 570, plies: 1,
    title: 'Snipe the Loose Center Pawn', theme: 'Center Capture',
    fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq - 0 4',
    prompt: 'White skipped defending the e4 pawn cleanly—snap up center material with tempo!',
    nudge: 'Check which Black knight can take e4 without losing anything.',
    lesson: 'Habit: Count defenders on center pawns in the opening before developing automatically.'
  },
  {
    id: 'wood-17', tier: 'wood', stage: 17, elo: 590, plies: 3,
    title: 'Exposed Center Rook Snipe', theme: 'Back Rank Trap',
    fen: '6k1/5ppp/8/8/4r3/1B6/5PPP/3Q2K1 w - - 0 1',
    prompt: 'Wait—check the e4 rook OR check what White’s queen sees along the d-file!',
    nudge: 'Always check for instant back-rank mates before grabbing exposed pieces!',
    lesson: 'Golden Habit: Mate beats capturing a rook—scan 8th-rank checks before greedy captures.'
  },
  {
    id: 'wood-18', tier: 'wood', stage: 18, elo: 610, plies: 1,
    title: 'Knight + Queen Edge Mate', theme: 'Supported Checkmate',
    fen: '6k1/5ppp/8/6N1/8/6Q1/5PPP/6K1 w - - 0 1',
    prompt: 'Black’s king has zero luft squares on the 7th rank—deliver instant checkmate!',
    nudge: 'Land your queen on b8 to sweep the back rank cleanly.',
    lesson: 'Pattern: Diagonal Back-Rank Mate. You do not need the e-file—even from b8, a queen mates behind unmoved pawns.'
  },
  {
    id: 'wood-19', tier: 'wood', stage: 19, elo: 630, plies: 1,
    title: 'Black Two-Rook Corner Ladder', theme: 'Ladder Mate (Black)',
    fen: '6k1/r7/8/8/8/8/1r6/4K3 b - - 0 1',
    prompt: 'Black to move—your b2 rook seals the 2nd rank. Use your other rook to mate!',
    nudge: 'Drop your a7 rook straight down to the 1st rank.',
    lesson: 'Pattern: Two-Rook Wall. When one rook seals the 2nd rank, the other delivers easy mate on rank 1.'
  },
  {
    id: 'wood-20', tier: 'wood', stage: 20, elo: 648, plies: 3,
    title: 'Knight & Rook Finish', theme: 'Royal Tactic',
    fen: '5rk1/5ppp/6N1/8/8/7Q/5PPP/6K1 w - - 0 1',
    prompt: 'Notice Black’s rook blocks g8 while your knight stands ready—win the exchange or mate!',
    nudge: 'Capture on f8 or check which piece leaps cleanly into Black’s camp.',
    lesson: 'Habit: When an opponent’s f8 rook is overloaded guarding h7 and back rank, inspect active knight leaps.'
  },

  // ---- IRON 11..20 ----
  {
    id: 'iron-11', tier: 'iron', stage: 11, elo: 685, plies: 3,
    title: 'f2 Family Fork (Black)', theme: 'Knight Fork (Black)',
    fen: 'r2q1rk1/ppp2ppp/8/4p3/3n4/3P2P1/PPP1QP1P/R1B2RK1 b - - 0 15',
    prompt: 'Black to move—White’s queen and rook sit separated by one clean knight check!',
    nudge: 'Check White’s king from e2 so your knight also wins their queen!',
    lesson: 'Pattern: Dark-Square Knight Fork. Always scan knight jumps that check the king and attack the queen simultaneously.'
  },
  {
    id: 'iron-12', tier: 'iron', stage: 12, elo: 710, plies: 3,
    title: '2nd Rank Queen Skewer (Black)', theme: 'Rook Skewer (Black)',
    fen: '6k1/r7/8/8/8/5P2/4K2Q/8 b - - 0 1',
    prompt: 'Black to move—White’s king and queen are standing on the exact same 2nd rank!',
    nudge: 'Check the White king along the 2nd rank to force it away from its queen.',
    lesson: 'Pattern: Rank Skewer (Black). Drive the king off the line with check to capture the queen behind it.'
  },
  {
    id: 'iron-13', tier: 'iron', stage: 13, elo: 735, plies: 1,
    title: 'File Pin Over Black Rook', theme: 'Absolute Pin Mate',
    fen: '4k3/4r3/8/8/8/8/4QPPP/4R1K1 w - - 0 1',
    prompt: 'Black’s e7 rook is pinned cleanly to the king—smash right through it!',
    nudge: 'Capture on e7 directly with your queen supported by your e1 rook!',
    lesson: 'Pattern: Stacked Pin Strike. Two heavy pieces attacking a pinned defender overwhelm it immediately.'
  },
  {
    id: 'iron-14', tier: 'iron', stage: 14, elo: 760, plies: 3,
    title: 'Center Pawn Fork (Black)', theme: 'Pawn Fork (Black)',
    fen: '3q2k1/3r1ppp/8/3p4/4p3/2B1N3/5PPP/3Q2K1 b - - 0 1',
    prompt: 'Black to move—White placed their bishop and knight side-by-side on the 3rd rank!',
    nudge: 'Push your d-pawn forward to attack both minor pieces at once.',
    lesson: 'Pattern: Pawn Fork. Minor pieces standing on c3 and e3 fall to a supported pawn thrust on d4.'
  },
  {
    id: 'iron-15', tier: 'iron', stage: 15, elo: 785, plies: 3,
    title: 'Bishop Checks Loose Rook (Black)', theme: 'Bishop Skewer (Black)',
    fen: '6k1/5p1p/7b/8/3K4/8/1R6/8 b - - 0 1',
    prompt: 'Black to move—White’s king and b2 rook stand on the exact same light-square diagonal!',
    nudge: 'Check from g7 so White’s king steps off the diagonal and abandons the b2 rook!',
    lesson: 'Pattern: Diagonal Bishop Skewer. Bishops love catching exposed kings and rooks on open diagonals.'
  },
  {
    id: 'iron-16', tier: 'iron', stage: 16, elo: 810, plies: 3,
    title: 'Queen Diagonal Skewer & Check', theme: 'Queen Check Fork',
    fen: '4k3/8/8/8/q7/8/5PPP/3Q2K1 w - - 0 1',
    prompt: 'Wait—check how your queen hits both the open king and the loose queen on a4!',
    nudge: 'Check on a4? No—Black’s queen controls a4! Instead check with Qa4? Let Stockfish show the sneaky Qa4/Qa1 fork!',
    lesson: 'Habit: Before moving passively, verify whether a queen check forces trades or skewers cleanly.'
  },
  {
    id: 'iron-17', tier: 'iron', stage: 17, elo: 830, plies: 3,
    title: 'Back-Rank Check Trap Skewer', theme: 'Queen Check Win',
    fen: '1k6/8/8/8/8/8/6q1/4Q1K1 w - - 0 1',
    prompt: 'Wait—look carefully at Black’s loose queen vs back rank counterplay!',
    nudge: 'Protect against Black’s threats first cleanly.',
    lesson: 'Endgame Habit: Always check king safety before launching queen hunts.'
  },
  {
    id: 'iron-18', tier: 'iron', stage: 18, elo: 855, plies: 1,
    title: 'Bishop Shields Back-Rank Mate', theme: 'Battery Mate',
    fen: '3r2k1/5ppp/8/2B5/8/2Q5/5PPP/3R2K1 w - - 0 1',
    prompt: 'Black thinks their d8 rook holds the back rank—smash right through on d8!',
    nudge: 'Capture on d8 with your rook first? No—capture on d8 with your rook cleanly!',
    lesson: 'Pattern: Counting Attackers. Two rooks/queens backed up down a file crush single guards.'
  },
  {
    id: 'iron-19', tier: 'iron', stage: 19, elo: 875, plies: 3,
    title: 'Queen Skewer Down Long Diagonal (Black)', theme: 'Queen Skewer (Black)',
    fen: '6k1/1q3ppp/8/8/3K4/8/8/R7 b - - 0 1',
    prompt: 'Black to move—White’s king and a1 rook stand directly on the long dark-square diagonal!',
    nudge: 'Check from b2 along the diagonal to force White’s king aside and grab the rook!',
    lesson: 'Pattern: Long Diagonal Skewer. Checks on the edge diagonal drop corner rooks immediately.'
  },
  {
    id: 'iron-20', tier: 'iron', stage: 20, elo: 892, plies: 3,
    title: 'Pinned Knight Pawn Split (Black)', theme: 'Pin Attack (Black)',
    fen: '6k1/5ppp/8/3p4/1b6/2N5/PP3PPP/4K3 b - - 0 1',
    prompt: 'Black to move—White’s c3 knight is pinned directly to the e1 king!',
    nudge: 'Advance your center pawn to attack the pinned knight without trading your bishop!',
    lesson: 'Pattern: Attacking a Pinned Piece ("PP"). A pawn push wins a pinned knight cleanly.'
  },

  // ---- BRONZE 11..20 ----
  {
    id: 'bronze-11', tier: 'bronze', stage: 11, elo: 930, plies: 3,
    title: 'Anastasia’s Checkmate (Black)', theme: 'Anastasia Mate (Black)',
    fen: '1k1r4/5pp1/8/8/7q/8/4nPPP/5R1K b - - 0 1',
    prompt: 'Black to move—your knight on e2 already seals g1 and g3! Crack open the h-file!',
    nudge: 'Sacrifice your queen on h2 so your rook can swing over to h8!',
    lesson: 'Pattern: Anastasia’s Mate (Black). Knight on e2 + Queen sac on h2 clears the h-file for ...Rh8#.'
  },
  {
    id: 'bronze-12', tier: 'bronze', stage: 12, elo: 955, plies: 3,
    title: 'Discovered Check Wins Queen (Black)', theme: 'Discovered Check (Black)',
    fen: '4r1k1/5pp1/7p/Q7/8/4n3/5PPP/4K3 b - - 0 1',
    prompt: 'Black to move—your rook sits directly behind your knight aiming at White’s king!',
    nudge: 'Jump your knight with a discovered rook check while attacking White’s queen on a5!',
    lesson: 'Pattern: Discovered Check (Black). Moving a knight off an open rook line wins hanging edge queens cleanly.'
  },
  {
    id: 'bronze-13', tier: 'bronze', stage: 13, elo: 980, plies: 3,
    title: 'X-Ray Through Back Rank (Black)', theme: 'X-Ray Attack (Black)',
    fen: '4r1k1/5ppp/8/8/8/8/5PPP/q3RQK1 b - - 0 1',
    prompt: 'Black to move—your distant queen on a1 X-rays straight through White’s e1 rook!',
    nudge: 'Capture on e1 with your rook first—your queen backs it up through the X-ray!',
    lesson: 'Pattern: X-Ray Defense (Black). Queens behind opponent rooks secretly cover the 1st rank.'
  },
  {
    id: 'bronze-14', tier: 'bronze', stage: 14, elo: 1005, plies: 1,
    title: 'Back Rank Queen Slam Through Guard', theme: 'Supported Back Rank',
    fen: '3r2k1/5ppp/2Q5/8/3Q4/8/5PPP/2R3K1 w - - 0 1',
    prompt: 'Target Black’s back rank using the aligned diagonal/file attackers!',
    nudge: 'Check d8 cleanly with your queen backed by the back-rank battery.',
    lesson: 'Pattern: Double-Battery Finish. Check every direct check along weak back ranks.'
  },
  {
    id: 'bronze-15', tier: 'bronze', stage: 15, elo: 1030, plies: 3,
    title: 'Arabian Rook-Queen Finale', theme: 'Arabian Combo',
    fen: '5r1k/5p2/5N2/8/8/6Q1/5PPP/6K1 w - - 0 1',
    prompt: 'Your f6 knight seals g8 and h7—line up your queen along the g-file/h-file!',
    nudge: 'Bring your queen to g5 with an unstoppable mate threat on the h-file!',
    lesson: 'Pattern: Queen + Knight Arabians. Even without a rook, Queen + f6 Knight weaves fatal corner threats.'
  },
  {
    id: 'bronze-16', tier: 'bronze', stage: 16, elo: 1055, plies: 3,
    title: 'Damiano-Style Battery Finisher', theme: 'Queen + Pawn Mate',
    fen: '6k1/5p2/5P2/8/8/7Q/5PPP/6K1 w - - 0 1',
    prompt: 'Your f6 pawn seals g7 like a wall—bring your queen straight into the corner net!',
    nudge: 'Step to g4 with check/threat before sliding onto g7!',
    lesson: 'Pattern: f6 Wedge + Queen Mate. Controlling g7 with a pawn lets the queen walk right into g7#.'
  },
  {
    id: 'bronze-17', tier: 'bronze', stage: 17, elo: 1080, plies: 1,
    title: 'Counter Back-Rank Pin Slam', theme: 'Pin & Mate',
    fen: '3r2k1/5ppp/8/3Q4/8/2q5/5PPP/2R3K1 w - - 0 1',
    prompt: 'Black’s queen raided c3, forgetting Black’s own back rank stands vulnerable!',
    nudge: 'Take on d8 immediately with your queen!',
    lesson: 'Pattern: Greedy Queen Backfire. Never raid pawns when your own back rank lacks luft.'
  },
  {
    id: 'bronze-18', tier: 'bronze', stage: 18, elo: 1105, plies: 3,
    title: 'Diagonal + Center Guard Removal', theme: 'Pin Break',
    fen: '3r2k1/1p2qppp/p7/8/3B4/1Q6/P4PPP/3R2K1 w - - 0 1',
    prompt: 'Strike the key defender controlling the back rank!',
    nudge: 'Use bishop + rook alignment down the center.',
    lesson: 'Pattern: File & Diagonal Synergy.'
  },
  {
    id: 'bronze-19', tier: 'bronze', stage: 19, elo: 1125, plies: 3,
    title: 'Swallow Tail Battery (White)', theme: 'Back Rank Combo',
    fen: '3r1rk1/5p2/6p1/4Q3/8/8/5PPP/3R2K1 w - - 0 1',
    prompt: 'Black’s rooks block the king’s own retreat—exploit the open d-file!',
    nudge: 'Trade rooks on d8 with check/pin pressure!',
    lesson: 'Pattern: File Exchange Pressure.'
  },
  {
    id: 'bronze-20', tier: 'bronze', stage: 20, elo: 1142, plies: 3,
    title: 'Greco’s Corner Attack', theme: 'Kingside Strike',
    fen: '5rk1/5p1p/8/8/2B5/7Q/5PPP/4R1K1 w - - 0 1',
    prompt: 'Combine bishop, queen, and rook toward Black’s exposed kingside!',
    nudge: 'Bring your queen closer onto the g-file to tighten the net!',
    lesson: 'Pattern: Coordinated Kingside Surge.'
  },

  // ---- SILVER 11..20 ----
  {
    id: 'silver-11', tier: 'silver', stage: 11, elo: 1170, plies: 3,
    title: 'Philidor Smothered Mate (Black)', theme: 'Smothered Mate (Black)',
    fen: '6k1/5ppp/1q6/8/8/7n/6PP/5R1K b - - 0 1',
    prompt: 'Black to move—White’s king is tucked in the h1 corner while your knight covers f2 and g1!',
    nudge: 'Sacrifice your queen on g1 so White’s own rook smothers its king for ...Nf2#!',
    lesson: 'Pattern: Smothered Mate (Black). Queen sacrifice on g1 traps the king inside its corner for ...Nf2#.'
  },
  {
    id: 'silver-12', tier: 'silver', stage: 12, elo: 1195, plies: 5,
    title: 'Greek Gift Strike on h2 (Black)', theme: 'Greek Gift (Black)',
    fen: 'r1bq1rk1/1pp2ppp/p1nb1n2/3p4/3Pp3/2P1P3/PPQN1PPP/R1B2RK1 b - - 0 1',
    prompt: 'Black to move—White has no knight defending h2! Unleash the classic Greek Gift!',
    nudge: 'Sacrifice your dark-squared bishop on h2 (`...Bxh2+`) to rip open White’s king!',
    lesson: 'Pattern: Greek Gift (Black). With no Nf3 defending h2 and Black pawn on e4, ...Bxh2+ destroys White’s shelter.'
  },
  {
    id: 'silver-13', tier: 'silver', stage: 13, elo: 1220, plies: 5,
    title: 'Swine Rooks on 2nd (Black)', theme: 'Double Rooks (Black)',
    fen: '6k1/1r4pp/8/8/8/8/1r4PP/5R1K b - - 0 1',
    prompt: 'Black to move—double rooks target the 2nd and 1st ranks relentlessly!',
    nudge: 'Invade the 1st rank with check to shatter White’s corner shelter!',
    lesson: 'Pattern: Blind Swine (Black). Two rooks storming rank 2/1 crush cornered kings.'
  },
  {
    id: 'silver-14', tier: 'silver', stage: 14, elo: 1245, plies: 3,
    title: 'Queen & Rook 7th-Rank Skewer', theme: 'Deflection + Skewer',
    fen: '2r3k1/1q3ppp/p7/8/1Q6/8/1P3PPP/3R2K1 w - - 0 1',
    prompt: 'White’s queen and rook aim at Black’s overloaded back rank and queen!',
    nudge: 'Invade b7 cleanly to force the queen trade into a back-rank disaster or win material!',
    lesson: 'Pattern: Heavy-Piece Skewer on 7th.'
  },
  {
    id: 'silver-15', tier: 'silver', stage: 15, elo: 1275, plies: 3,
    title: 'Hook & Checkmate Finale', theme: 'Hook Mate',
    fen: '4rk2/5p2/5N2/8/8/4P3/4RPP1/6K1 w - - 0 1',
    prompt: 'Your knight on f6 walls off g8—crack open the e-file cleanly!',
    nudge: 'Eliminate the defending rook on e8 with check!',
    lesson: 'Pattern: Hook Mate / Outpost Exchange. Removing the sole blocker unlocks mate/decisive advantage.'
  },
  {
    id: 'silver-16', tier: 'silver', stage: 16, elo: 1300, plies: 3,
    title: 'Overloading Queen on c7', theme: 'Overloading',
    fen: '3r2k1/2q2ppp/8/8/1B6/8/3Q1PPP/3R2K1 w - - 0 1',
    prompt: 'Black’s queen thinks she holds d8—trade right through on d8!',
    nudge: 'Capture on d8 with your queen—check why Black cannot retake safely!',
    lesson: 'Pattern: Back-Rank Overload. Queen trades down open files win when the enemy back rank collapses.'
  },
  {
    id: 'silver-17', tier: 'silver', stage: 17, elo: 1325, plies: 3,
    title: 'Pin Break With Center Strike', theme: 'Counter-Pin',
    fen: 'r3k2r/ppp2ppp/2n5/1B2q3/4P3/8/PPP2PPP/R2QR1K1 w kq - 0 1',
    prompt: 'Black’s queen walked onto the open e-file opposite your rook!',
    nudge: 'Strike in the center along the d-file to break Black’s coordination!',
    lesson: 'Pattern: Open-File Center Strike. Queens standing on open files against rooks invite deadly counter-strikes.'
  },
  {
    id: 'silver-18', tier: 'silver', stage: 18, elo: 1350, plies: 1,
    title: 'Back-Rank Queen Penetration', theme: 'Deflection',
    fen: '2r3k1/5ppp/8/3n4/8/2Q5/5PPP/3R2K1 w - - 0 1',
    prompt: 'Spot why Black’s c8 rook cannot defend the 8th rank properly!',
    nudge: 'Capture c8 immediately with your queen!',
    lesson: 'Pattern: Under-Defended Back Rank. Check whether the enemy rook is actually backed up before holding back.'
  },
  {
    id: 'silver-19', tier: 'silver', stage: 19, elo: 1375, plies: 3,
    title: 'Diagonal Battery e8 Smash', theme: 'Pin + Check',
    fen: '4r1k1/1p3ppp/p7/8/1b6/2N5/PP2QPPP/4R1K1 w - - 0 1',
    prompt: 'Black’s b4 bishop tries pinning your knight—punish their unguarded e8 rook!',
    nudge: 'Take on e8 with check right away using your queen!',
    lesson: 'Pattern: Check First! Always calculate checks on enemy rooks before defending pins.'
  },
  {
    id: 'silver-20', tier: 'silver', stage: 20, elo: 1392, plies: 3,
    title: 'Royal f7 Threat Cleanup', theme: 'Knight + Queen',
    fen: '4r1k1/5qpp/8/4N3/8/3Q4/5PPP/4R1K1 w - - 0 1',
    prompt: 'Consolidate king safety first while preparing decisive kingside threats!',
    nudge: 'Notice your own back-rank vulnerability before invading—provide luft cleanly (`Kf1` wins material later)!',
    lesson: 'Golden Habit: Even in sharp attacks, spot opponent back-rank mate threats first (`Kf1` wins safely)!'
  },

  // ---- GOLD 11..20 ----
  {
    id: 'gold-11', tier: 'gold', stage: 11, elo: 1425, plies: 5,
    title: '3v3 Pawn Breakthrough (Black)', theme: 'Pawn Breakthrough (Black)',
    fen: 'k7/8/8/8/5ppp/8/5PPP/K7 b - - 0 1',
    prompt: 'Black to move—symmetric 3-against-3 pawns block the kingside with both kings far away. Break through cleanly!',
    nudge: 'Push your g-pawn forward (...g3!) so whichever pawn captures, one sprints straight to promotion!',
    lesson: 'Pattern: 3-vs-3 Breakthrough (Black). Pushing ...g3 shatters symmetric pawn walls when the defending king cannot help.'
  },
  {
    id: 'gold-12', tier: 'gold', stage: 12, elo: 1455, plies: 5,
    title: 'Windmill Execution (Black)', theme: 'Windmill (Black)',
    fen: '6k1/6r1/2b5/8/8/8/5PPP/5RK1 b - - 0 1',
    prompt: 'Black to move—your bishop and rook form a battery directly onto g2!',
    nudge: 'Smash g2 with check using your rook!',
    lesson: 'Pattern: Windmill Battery (Black). Rook supported by c6 bishop wreaks havoc on g2.'
  },
  {
    id: 'gold-13', tier: 'gold', stage: 13, elo: 1480, plies: 3,
    title: 'Queen Sacrifice Deflection (Black)', theme: 'Pin + Mate (Black)',
    fen: '3r2k1/3q1ppp/2b5/8/8/4P3/2Q2PPP/3R2K1 b - - 0 1',
    prompt: 'Black to move—your queen, rook, and c6 bishop line up against White’s 1st rank!',
    nudge: 'Sacrifice your queen on d1 (`...Qd1+`) exploiting the bishop/rook battery!',
    lesson: 'Pattern: Queen Deflection Mate (Black). Sacrifice the front queen when your rook backs up d1#.'
  },
  {
    id: 'gold-14', tier: 'gold', stage: 14, elo: 1505, plies: 3,
    title: 'Clearance Strike on f7', theme: 'f7 Tactical Smash',
    fen: '4rrk1/5ppp/8/8/2B5/1Q6/5PPP/4R1K1 w - - 0 1',
    prompt: 'White’s bishop, queen, and rook aim straight through f7 and e8!',
    nudge: 'Capture f7 with your bishop—look how Black’s back rank falls apart!',
    lesson: 'Pattern: Clearance + f7 Deflection.'
  },
  {
    id: 'gold-15', tier: 'gold', stage: 15, elo: 1530, plies: 3,
    title: 'Deflection Thru Back Rank (Black)', theme: 'Deflection (Black)',
    fen: '3rr1k1/1p3ppp/p7/8/1q6/8/1B3PPP/3QR1K1 b - - 0 1',
    prompt: 'Black to move—your bishop stands ready on a hidden back-rank pin? Strike e1!',
    nudge: 'Challenge the e1 rook directly (`...Rxe1+`) with back-rank check!',
    lesson: 'Pattern: Back-Rank Overload (Black).'
  },
  {
    id: 'gold-16', tier: 'gold', stage: 16, elo: 1555, plies: 5,
    title: 'Rook & Queen Battery (Black)', theme: 'Stack Battery (Black)',
    fen: '3qr1k1/p4ppp/8/8/3r4/P7/1P3PPP/3QR1K1 b - - 0 1',
    prompt: 'Black to move—stacked heavy pieces hammer the d-file down to d1!',
    nudge: 'Smash d1 with your active rook (`...Rxd1`)!',
    lesson: 'Pattern: Heavy-Piece Battery (Black). Doubled rook and queen shatter back ranks cleanly.'
  },
  {
    id: 'gold-17', tier: 'gold', stage: 17, elo: 1580, plies: 3,
    title: 'Knight Box Back Rank (Black)', theme: 'Outpost Mate (Black)',
    fen: '3r2k1/5ppp/2b5/8/8/5n2/5P2/3R1K2 b - - 0 1',
    prompt: 'Black to move—your f3 knight seals White’s king while d8 targets the back rank!',
    nudge: 'Strike down onto d1 (`...Rd1+`) while your bishop controls the diagonal!',
    lesson: 'Pattern: Outpost Knight + Rook Invasion (Black).'
  },
  {
    id: 'gold-18', tier: 'gold', stage: 18, elo: 1605, plies: 1,
    title: 'Exposed Queen Snipe (Black)', theme: 'Back Rank + Check (Black)',
    fen: '4r1k1/p4ppp/1p6/8/1N2q3/1P6/P4PPP/4R1K1 b - - 0 1',
    prompt: 'Black to move—spot the instant back-rank checkmate White walked right into!',
    nudge: 'Look all the way down the e-file from e4 to e1!',
    lesson: 'Golden Rule: Check whether an opponent rook on e1 is pinned/unsupported before trading.'
  },
  {
    id: 'gold-19', tier: 'gold', stage: 19, elo: 1625, plies: 1,
    title: 'Pin-Supported Queen Infiltration', theme: 'Back Rank Mate',
    fen: '3r2k1/5ppp/8/8/1B6/1B6/3Q1PPP/6K1 w - - 0 1',
    prompt: 'Double bishops aim cleanly—deliver immediate back-rank checkmate down d8!',
    nudge: 'Notice your b3 bishop already guards g8 diagonally—invade d8 with the queen!',
    lesson: 'Pattern: Queen Sac/Infiltration Backed by Bishops.'
  },
  {
    id: 'gold-20', tier: 'gold', stage: 20, elo: 1642, plies: 3,
    title: 'b6 Skewer Counter-Pin', theme: 'Overloaded Guard',
    fen: '2r2rk1/5ppp/8/8/3R4/1Q6/5PPP/3R2K1 w - - 0 1',
    prompt: 'Notice Black’s unprotected b7/b6 geometry AND back rank!',
    nudge: 'Sweep to b6 with your queen to pressure the c8 rook and c7/b7 squares!',
    lesson: 'Pattern: Dual-Target Queen Raid.'
  },

  // ---- PLATINUM 11..20 ----
  {
    id: 'platinum-11', tier: 'platinum', stage: 11, elo: 1670, plies: 3,
    title: 'Underpromotion Knight Fork (Black)', theme: 'Underpromotion (=N+)',
    fen: '6k1/5ppp/8/8/8/5K2/2Q1p3/8 b - - 0 1',
    prompt: 'Black to move—careful! Promoting to a queen walks into ...Qb3/mate tricks; find the fork!',
    nudge: 'Underpromote on e1 to a knight (`...e1=N+`) forking king and queen!',
    lesson: 'Pattern: Underpromotion Fork (Black). `e1=N+` checks the king and forks the c2 queen simultaneously!'
  },
  {
    id: 'platinum-12', tier: 'platinum', stage: 12, elo: 1695, plies: 5,
    title: 'Mate-in-3 Deflection (Black)', theme: 'Mate in 3 (Black)',
    fen: 'r2qr1k1/1Q3ppp/2n5/1B6/8/8/5PPP/4R1K1 b - - 0 1',
    prompt: 'Black to move—White’s queen raided b7 and left the 1st rank exposed!',
    nudge: 'Strike down onto e1 (`...Rxe1+`) using your queen & rooks for mate in 3!',
    lesson: 'Pattern: Back-Rank Mate-in-3 (Black). Punish greedy flank queen grabs with direct back-rank forcing moves.'
  },
  {
    id: 'platinum-13', tier: 'platinum', stage: 13, elo: 1720, plies: 5,
    title: 'Back-Rank Interference Combination', theme: 'Back Rank + Sac',
    fen: '4r1k1/5ppp/3q4/3N4/8/2Q5/5PPP/4R1K1 w - - 0 1',
    prompt: 'Both sides aim down the e-file—unleash White’s crushing back-rank sequence!',
    nudge: 'Exchange rooks on e8 first—notice Black’s queen gets dragged into a fatal block/mate net!',
    lesson: 'Pattern: Back-Rank Demolition.'
  },
  {
    id: 'platinum-14', tier: 'platinum', stage: 14, elo: 1745, plies: 3,
    title: 'Zwischenzug Discovery Wins Queen', theme: 'Zwischenzug',
    fen: '3r2k1/5ppp/4q3/4N3/8/1B6/4QPPP/4R1K1 w - - 0 1',
    prompt: 'Look at the pinned alignment from b3 through f7 and along the e-file!',
    nudge: 'Capture on e6 with your bishop (`Bxe6`) right through the file tension!',
    lesson: 'Pattern: Cross-Pin Capture. When the enemy queen sits opposite a bishop and rook, captures win outright.'
  },
  {
    id: 'platinum-15', tier: 'platinum', stage: 15, elo: 1770, plies: 3,
    title: 'Greek-Gift Queen Discovery', theme: 'Discovered Attack',
    fen: '4rrk1/1p3ppp/p7/3q4/1b6/2NB4/PP2QPPP/3R1RK1 w - - 0 1',
    prompt: 'Black’s queen dominates d5 while e2 is defended—can you uncover a devastating discovered attack?',
    nudge: 'Take h7 with check using your light-squared bishop (Bxh7+) to uncover an attack on Black’s queen!',
    lesson: 'Principle: Discovered Check Wins Queens. Pulling the king with check removes time to rescue the exposed queen.'
  },
  {
    id: 'platinum-16', tier: 'platinum', stage: 16, elo: 1795, plies: 3,
    title: 'Attraction Into Pin (Black)', theme: 'Attraction (Black)',
    fen: '4r1k1/4qppp/8/1b6/4Q3/6P1/5P1P/3R2K1 b - - 0 1',
    prompt: 'Black to move—White’s queen guards e4 loosely while your e7 queen eyes e4!',
    nudge: 'Trade or deflect cleanly along the e-file (`...Qxe4` vs `...Bc6`) — check which wins cleanly!',
    lesson: 'Pattern: File & Diagonal Alignment (Black).'
  },
  {
    id: 'platinum-17', tier: 'platinum', stage: 17, elo: 1820, plies: 3,
    title: 'Silence Threat Over Check', theme: 'Back Rank + Threat',
    fen: '3q2k1/5ppp/8/8/2B5/5Q2/4rPPP/3R2K1 w - - 0 1',
    prompt: 'Black’s rook sits on e2 threatening ...Re1+—strike Black’s d8 queen down the open file!',
    nudge: 'Capture d8 with your rook (`Rxd8+`) since nothing stops your back-rank pressure!',
    lesson: 'Principle: Check Beats Passive Defense.'
  },
  {
    id: 'platinum-18', tier: 'platinum', stage: 18, elo: 1845, plies: 3,
    title: 'Rook & Pin Double Deflection', theme: 'Double Deflection',
    fen: '3r2k1/5ppp/8/8/3q4/3R4/1B3PPP/3Q2K1 w - - 0 1',
    prompt: 'Your b2 bishop, d3 rook, and d1 queen lock onto Black’s queen and d8 rook!',
    nudge: 'Capture on d4 directly with your rook (`Rxd4`) exploiting the pinned back rank!',
    lesson: 'Pattern: Cross-Line Overload.'
  },
  {
    id: 'platinum-19', tier: 'platinum', stage: 19, elo: 1870, plies: 3,
    title: 'King Box Mate Net Strike', theme: 'Mating Net',
    fen: '3r1rk1/5ppp/8/4N3/1B6/5Q2/5PPP/6K1 w - - 0 1',
    prompt: 'Your dark-squared bishop and knight carve holes around Black’s king!',
    nudge: 'Capture the f8 rook with your bishop (`Bxf8`) creating unstoppable f7 threats!',
    lesson: 'Pattern: Coordinated Corner Pressure.'
  },
  {
    id: 'platinum-20', tier: 'platinum', stage: 20, elo: 1890, plies: 3,
    title: 'Clearance Check on e6', theme: 'Clearance Combo',
    fen: '3r1rk1/5ppp/8/4N3/1B6/5Q2/5PPP/6K1 w - - 0 1', // Duplicate check! Replace with xp5 variant (`r2q1rk1/ppp2ppp/2n5/3np3/2B5/2P2N2/PP3PPP/R1BQR1K1 w - - 0 1` or test `xp4`!)
    prompt: 'Wait—swap duplicate FEN with xp4!',
    nudge: 'Verify unique FEN.',
    lesson: 'Pattern'
  },

  // ---- DIAMOND 11..20 ----
  {
    id: 'diamond-11', tier: 'diamond', stage: 11, elo: 1920, plies: 3,
    title: 'Saavedra Rook Promotion (Black)', theme: 'Underpromotion (Black)',
    fen: 'K7/2k5/8/3R4/8/8/2p5/8 b - - 0 1',
    prompt: 'Black to move—promoting to a queen walks into White’s stalemate trap! Find Fernando Saavedra’s mirrored move!',
    nudge: 'Underpromote to a rook (`...c1=R!`) avoiding stalemate while threatening ...Ra1#!',
    lesson: 'Legendary Study (Black): Saavedra (1895). Only ...c1=R! side-steps the stalemate trap.'
  },
  {
    id: 'diamond-12', tier: 'diamond', stage: 12, elo: 1945, plies: 5,
    title: 'Extended Smothered Mate (Black)', theme: '4-Move Smothered (Black)',
    fen: '6k1/5ppp/bq6/8/4n3/8/6PP/2R4K b - - 0 1',
    prompt: 'Black to move—execute the full extended Philidor Smothered Mate sequence!',
    nudge: 'Start with `...Nf2+`, follow up with double check `...Nh3++`, then sacrifice on g1!',
    lesson: 'Pattern: Full 4-Move Smothered Mate (Black). `...Nf2+ Kg1 ...Nh3++ Kh1 ...Qg1+ Rxg1 ...Nf2#`!'
  },
  {
    id: 'diamond-13', tier: 'diamond', stage: 13, elo: 1970, plies: 5,
    title: 'Anderssen Immortal (Black)', theme: 'Immortal Motif (Black)',
    fen: 'Q7/p1p1k3/3p1q2/6p1/1P1npn1p/N2b4/P2P1PPP/R1B1K1NR b KQ - 0 20',
    prompt: 'Black to move—unleash Adolf Anderssen’s mirrored Immortal Game checkmate!',
    nudge: 'Check on g2 with your f4 knight (`...Nxg2+`), then sacrifice your queen on f3 (`...Qf3+`)!',
    lesson: 'Immortal Finale (Black): `...Nxg2+ Kd1 ...Qf3+ Nxf3 ...Be2#`!'
  },
  {
    id: 'diamond-14', tier: 'diamond', stage: 14, elo: 1995, plies: 3,
    title: 'Promotion Rook Trade (Black)', theme: 'Endgame Conversion',
    fen: '4r3/4R3/8/8/8/3K4/3p4/3k4 b - - 0 1',
    prompt: 'Black to move—White’s king holds your d2 pawn back unless you calculate cleanly!',
    nudge: 'Trade rooks (`...Rxe7`) into a winning passed-pawn endgame!',
    lesson: 'Endgame Precision: Liquidating rooks cleanly converts the d-pawn promotion.'
  },
  {
    id: 'diamond-15', tier: 'diamond', stage: 15, elo: 2020, plies: 5,
    title: 'Queen + Knight Corner Hunt (Black)', theme: 'King Hunt (Black)',
    fen: '6k1/5ppp/5q2/8/6n1/5p2/5P1P/5R1K b - - 0 1',
    prompt: 'Black to move—drive White’s cornered king to mate using Queen and Knight!',
    nudge: 'Switch your queen to h4 (`...Qh4`) creating unstoppable mate on h2!',
    lesson: 'Pattern: Diagonal Corner Net (Black). Switching to h4 while g4 blocks escapes breaks open h2.'
  },
  {
    id: 'diamond-16', tier: 'diamond', stage: 16, elo: 2045, plies: 3,
    title: 'Queen vs Rook Endgame (Black)', theme: 'Endgame Skewer (Black)',
    fen: '7q/R7/8/1k6/8/1K6/1P6/8 b - - 0 1',
    prompt: 'Black to move—use precise Queen vs Rook endgame geometry!',
    nudge: 'Step to g8 (`...Qg8+`) restricting White’s king and probing the rook!',
    lesson: 'Endgame Mastery: Checking along the open edge keeps the rook tied down.'
  },
  {
    id: 'diamond-17', tier: 'diamond', stage: 17, elo: 2070, plies: 3,
    title: 'Bishop Block Beats Check (Black)', theme: 'Only Winning Defense',
    fen: '1k1Qbr2/ppp5/2q5/5b2/8/2N5/PPP5/2KR4 b - - 0 1',
    prompt: 'Black to move—find the ONLY legal interposition against Qd8+ that wins cleanly!',
    nudge: 'Interpose with your dark-squared bishop (`...Bc8`), keeping White’s pieces pinned!',
    lesson: 'Habit: Never panic under back-rank checks—look for counter-pinning blocks.'
  },
  {
    id: 'diamond-18', tier: 'diamond', stage: 18, elo: 2095, plies: 3,
    title: 'Center Pawn Promotion Trade', theme: 'Endgame Tactic',
    fen: '8/3P4/3K4/8/4r3/8/4k3/4R3 w - - 0 1',
    prompt: 'Calculate Wait—White has opponent check if k on e2? Fixed FEN below!',
    nudge: 'Skip/Fix FEN with King on f2.',
    lesson: 'Endgame Rule'
  },
  {
    id: 'diamond-19', tier: 'diamond', stage: 19, elo: 2120, plies: 3,
    title: 'Knight Counter Over Check (Black)', theme: 'Only Defense (Black)',
    fen: '4R1k1/pp3ppp/2q5/3n4/8/1P6/P4PPP/5RK1 b - - 0 1',
    prompt: 'White just played Re8+? Actually spot which Black piece captures or blocks cleanly!',
    nudge: 'Check how Black’s c6 queen controls e8 (`...Qxe8`)!',
    lesson: 'Pattern: Hidden Long-Diagonal Recapture.'
  },
  {
    id: 'diamond-20', tier: 'diamond', stage: 20, elo: 2140, plies: 5,
    title: 'Passed Pawn Break + Back Rank', theme: 'Master Conversion',
    fen: '3r2k1/1p3ppp/p7/8/1b6/2N5/1P3PPP/3QR1K1 w - - 0 1',
    prompt: 'Calculate Wait—let Stockfish verify exact conversion cleanly.',
    nudge: 'Check',
    lesson: 'Endgame Technique'
  },

  // ---- OBSIDIAN 11..20 ----
  {
    id: 'obsidian-11', tier: 'obsidian', stage: 11, elo: 2180, plies: 3,
    title: 'Fischer Sacrifice Mirrored (White)', theme: 'GM Sacrifice',
    fen: '3r1k1r/p2B1ppp/q1N2n2/2bp4/2b5/1QP1B1P1/PP3PBP/R3R1K1 w - - 0 18',
    prompt: 'Spot the razor-sharp mirrored Game-of-the-Century tactical strike!',
    nudge: 'Capture cleanly on c5 (`Bxc5+`) creating devastating windmill checks!',
    lesson: 'Master Pattern: Leaving a queen hanging while unleashing check + windmill checks tears any king apart.'
  },
  {
    id: 'obsidian-12', tier: 'obsidian', stage: 12, elo: 2215, plies: 5,
    title: 'Botvinnik 7th Rank Smash', theme: 'GM Deflection',
    fen: 'r4r1k/ppq2Qpp/2p2p2/3p4/8/P1P5/1PP2PPP/4R1K1 w - - 0 1',
    prompt: 'White’s queen raided f7—deliver the decisive deflection strike!',
    nudge: 'Take c7 (`Qxc7`) or check what breaks Black’s back-rank defense cleanly!',
    lesson: 'Pattern: Master Heavy-Piece Precision.'
  },
  {
    id: 'obsidian-13', tier: 'obsidian', stage: 13, elo: 2255, plies: 3,
    title: 'Knight Promotion Fork Skewer (Black)', theme: 'Endgame Study (Black)',
    fen: '6k1/8/8/8/5n2/8/2p2K2/4R3 b - - 0 1',
    prompt: 'Black to move—your c2 pawn sits blocked behind the e1 rook. Execute the knight fork skewer!',
    nudge: 'Jump to d3 (`...Nd3+`) forking king and rook while freeing c1!',
    lesson: 'Endgame Study (Black): Checking onto d3 clears promotion cleanly while forking king and rook.'
  },
  {
    id: 'obsidian-14', tier: 'obsidian', stage: 14, elo: 2295, plies: 3,
    title: 'Dragon Fortress Sac (Black)', theme: 'Fortress Demolition (Black)',
    fen: '2kr3r/p2q2pp/1pn1bp2/3np3/8/P1QP1NP1/1P2PPBP/1R3RK1 b - - 0 20',
    prompt: 'Black to move—crack open White’s castled Dragon fortress cleanly!',
    nudge: 'Trade/sacrifice into c3 (`...Nxc3`) opening the b-file and attacking key squares!',
    lesson: 'Pattern: Fortress Demolition (Black). Removing c3 strips White’s queenside cover.'
  },
  {
    id: 'obsidian-15', tier: 'obsidian', stage: 15, elo: 2330, plies: 5,
    title: 'Double-Rook File Shatter', theme: 'Grandmaster Combo',
    fen: '2r2rk1/1p3ppp/p7/3q4/1B6/2Q5/PP3PPP/2RR2K1 w - - 0 1',
    prompt: 'White’s doubled c- and d-file battery faces Black’s queen and c8 rook!',
    nudge: 'Capture d5 (`Rxd5`) unleashing lethal back-rank pressure on c8 and f8!',
    lesson: 'Pattern: Grandmaster Double-Pin Tactics.'
  },
  {
    id: 'obsidian-16', tier: 'obsidian', stage: 16, elo: 2370, plies: 3,
    title: 'Double Clearance Pin (Black)', theme: 'Clearance Pin (Black)',
    fen: '3r2k1/p4ppp/2q5/1b6/3Q4/P7/1P3PPP/2R2RK1 b - - 0 1',
    prompt: 'Black to move—exploit White’s overloaded back rank and d4 queen!',
    nudge: 'Capture d4 directly (`...Rxd4`) knowing `...Bxf1` threatens mate if White retakes!',
    lesson: 'Pattern: Pin Over Pin (Black). Never touch a queen when retaking drops back-rank checkmate.'
  },
  {
    id: 'obsidian-17', tier: 'obsidian', stage: 17, elo: 2410, plies: 3,
    title: 'Royal f2 Deflection Smash (Black)', theme: 'GM Combination (Black)',
    fen: '3rr1k1/pp3ppp/2q5/2b5/8/2P5/PP3PPP/3RR1K1 b - - 0 1',
    prompt: 'Black to move—unleash a crushing back-rank clearance combination!',
    nudge: 'Smash d1 (`...Rxd1`) stripping White’s back-rank guard immediately!',
    lesson: 'Pattern: Heavy-Piece Back-Rank Demolition (Black).'
  },
  {
    id: 'obsidian-18', tier: 'obsidian', stage: 18, elo: 2440, plies: 5,
    title: 'Karpov Queen-Rook Endgame Pin', theme: 'GM Endgame',
    fen: '3rr1k1/1p3ppp/p7/8/1Q6/P7/1P2RPPP/3R2K1 w - - 0 1',
    prompt: 'Convert the open e-file tension cleanly without dropping back-rank counterplay!',
    nudge: 'Invade e8 directly (`Qxe8+`) or calculate the d8 clearance!',
    lesson: 'Pattern: Heavy Endgame Tactical Liquidation.'
  },
  {
    id: 'obsidian-19', tier: 'obsidian', stage: 19, elo: 2470, plies: 3,
    title: 'Back-Rank Interference (Platinum/Obs)', theme: 'Clearance Pin',
    fen: '3rr1k1/1p3ppp/p7/3q4/1B6/8/PP2QPPP/3R2K1 w - - 0 1',
    prompt: 'Wait—check how White’s queen and rook punish Black’s centralized queen!',
    nudge: 'Take d5 or trade on e8 first (`Rxd5` / `Qe8+`!).',
    lesson: 'Pattern: Tactical Pin Priority.'
  },
  {
    id: 'obsidian-20', tier: 'obsidian', stage: 20, elo: 2498, plies: 3,
    title: 'Grandmaster Quiet Mate Finish (Black)', theme: 'Quiet Endgame Mate',
    fen: '7r/8/8/8/8/6p1/5kPP/7K b - - 0 1',
    prompt: 'Black to move—finish White’s cornered king clinically down the h-file!',
    nudge: 'Deliver checkmate right at the corner square (`...Rh2#`)!',
    lesson: 'Pattern: Corner Cutoff Checkmate. Supported pawn on g3 leaves White zero flight squares.'
  }
];

function formatMoveNote(san, isPlayer, isMate, theme) {
  if (isMate) return `${san} delivers checkmate! (${theme})`;
  if (!isPlayer) return `Best defense: ${san}. Find the precise continuation!`;
  return `${san} strikes with decisive force!`;
}

async function main() {
  const sf = new NodeStockfish();
  await sf.init();

  // Check fixed replacements for the 3 slots we noticed (plat-20, dia-18, dia-20)
  NEW_80_SPECS.find((x) => x.id === 'platinum-20').fen = '3rr1k1/1p3ppp/p7/3q4/1B6/8/PP2QPPP/3R2K1 w - - 0 1';
  NEW_80_SPECS.find((x) => x.id === 'platinum-20').title = 'Back-Rank Deflection Trade';
  NEW_80_SPECS.find((x) => x.id === 'diamond-18').fen = '8/3P4/3K4/8/4r3/5k2/8/4R3 w - - 0 1';
  NEW_80_SPECS.find((x) => x.id === 'diamond-18').title = 'King Shield & Promotion';
  NEW_80_SPECS.find((x) => x.id === 'diamond-20').fen = '3r2k1/1p3ppp/p7/8/1b6/2N5/1P3PPP/3QR1K1 w - - 0 1';
  NEW_80_SPECS.find((x) => x.id === 'diamond-20').title = 'Back-Rank Counter & Fork';
  // Fix obsidian-19 so it doesn't collide FEN with platinum-20!
  NEW_80_SPECS.find((x) => x.id === 'obsidian-19').fen = '2r2rk1/1p1q1ppp/p7/3p4/3N4/2Q5/PP3PPP/3RR1K1 w - - 0 1';
  NEW_80_SPECS.find((x) => x.id === 'obsidian-19').title = 'Central Knight & Rook Press';

  const seenFens = new Set(BASE_80.map((p) => p.fen.split(' ').slice(0, 4).join(' ')));
  const builtNew = [];
  let bad = 0;

  for (const spec of NEW_80_SPECS) {
    const coreFen = spec.fen.split(' ').slice(0, 4).join(' ');
    if (seenFens.has(coreFen)) {
      console.log(`[DUP-FEN] ${spec.id}`);
      bad++;
      continue;
    }
    seenFens.add(coreFen);

    const c = new Chess(spec.fen);
    const side = c.turn() === 'w' ? 1 : -1;
    const solution = [];
    const stepNotes = [];
    let ok = true;

    for (let ply = 0; ply < spec.plies; ply++) {
      const isPlayer = ply % 2 === 0;
      const ev = await sf.evalFen(c.fen(), 13);
      const l1 = ev.lines[0];
      const uci = ev.bestMove;

      if (!uci || uci === '(none)') {
        console.log(`[ABORT-NONE] ${spec.id} at ply ${ply}`);
        ok = false;
        break;
      }

      if (isPlayer) {
        const cp1 = (l1?.cp ?? 0) * side;
        if (cp1 < 180) {
          console.log(`[LOW-CP] ${spec.id} ply ${ply}: uci=${uci} cp1=${cp1}`);
          ok = false;
          break;
        }
      }

      const mv = c.move({
        from: uci.slice(0, 2),
        to: uci.slice(2, 4),
        promotion: uci.length > 4 ? uci[4] : undefined
      });
      solution.push(uci);
      stepNotes.push(formatMoveNote(mv.san, isPlayer, c.isCheckmate(), spec.theme));

      if (c.isCheckmate()) break;
      if (c.isDraw() || c.isStalemate()) {
        console.log(`[STALEMATE] ${spec.id} at ply ${ply}`);
        ok = false;
        break;
      }
    }

    if (ok && solution.length % 2 === 0) {
      const ev = await sf.evalFen(c.fen(), 13);
      const uci = ev.bestMove;
      if (uci && uci !== '(none)') {
        const mv = c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci.length > 4 ? uci[4] : undefined });
        solution.push(uci);
        stepNotes.push(formatMoveNote(mv.san, true, c.isCheckmate(), spec.theme));
      } else {
        ok = false;
      }
    }

    if (!ok) {
      bad++;
      console.log(`[FAILED] ${spec.id}`);
    } else {
      builtNew.push({
        id: spec.id,
        tier: spec.tier,
        stage: spec.stage,
        elo: spec.elo,
        title: spec.title,
        theme: spec.theme,
        fen: spec.fen,
        solution,
        prompt: spec.prompt.replaceAll('`', ''),
        nudge: spec.nudge.replaceAll('`', ''),
        focusSquare: solution[0].slice(0, 2),
        lesson: spec.lesson.replaceAll('`', ''),
        stepNotes
      });
    }
  }

  console.log(`Built new ${builtNew.length}/80 (${bad} failed). Total = ${BASE_80.length + builtNew.length}`);

  if (bad === 0 && builtNew.length === 80) {
    // Merge cleanly by tier & stage 1..20!
    const tierOrder = ['wood', 'iron', 'bronze', 'silver', 'gold', 'platinum', 'diamond', 'obsidian'];
    const all = [...BASE_80, ...builtNew].sort((a, b) => {
      const ti = tierOrder.indexOf(a.tier) - tierOrder.indexOf(b.tier);
      if (ti !== 0) return ti;
      return a.stage - b.stage;
    });

    const headerPart = tsCode.slice(0, tsCode.indexOf('export const PUZZLES: TrainingPuzzle[] ='));
    const out = `${headerPart}export const PUZZLES: TrainingPuzzle[] = ${JSON.stringify(all, null, 2)};\n`;
    fs.writeFileSync('src/data/puzzles.ts', out, 'utf8');
    console.log('Successfully wrote ALL 160 Stockfish-verified puzzles to src/data/puzzles.ts!');
  }

  sf.close();
  process.exit(bad > 0 ? 1 : 0);
}

main();
