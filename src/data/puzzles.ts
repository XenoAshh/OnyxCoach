import type { PuzzleTierId, PuzzleTierMeta, TrainingPuzzle } from '../types/puzzles';

export const PUZZLE_TIERS: PuzzleTierMeta[] = [
  {
    id: 'wood',
    rank: 1,
    name: 'Wood',
    eloRange: '400–650',
    minElo: 400,
    maxElo: 650,
    accent: '#a3e635',
    tileBg: 'rgba(132, 204, 22, 0.14)',
    tileBorder: 'rgba(163, 230, 53, 0.38)',
    zoneTint: 'rgba(101, 163, 13, 0.08)',
    subtitle: 'Free Pieces & 1-Move Mates',
    coachTip: 'Always scan checks and undefended pieces before making a quiet move.'
  },
  {
    id: 'iron',
    rank: 2,
    name: 'Iron',
    eloRange: '650–900',
    minElo: 650,
    maxElo: 900,
    accent: '#cbd5e1',
    tileBg: 'rgba(148, 163, 184, 0.14)',
    tileBorder: 'rgba(203, 213, 225, 0.38)',
    zoneTint: 'rgba(148, 163, 184, 0.06)',
    subtitle: 'Knight Forks, Pins & Skewers',
    coachTip: 'Doing puzzles every day makes it easier to see your opponents’ mistakes.'
  },
  {
    id: 'bronze',
    rank: 3,
    name: 'Bronze',
    eloRange: '900–1150',
    minElo: 900,
    maxElo: 1150,
    accent: '#fb923c',
    tileBg: 'rgba(249, 115, 22, 0.14)',
    tileBorder: 'rgba(251, 146, 60, 0.4)',
    zoneTint: 'rgba(234, 88, 12, 0.06)',
    subtitle: 'Removing Defenders & Mate-in-2',
    coachTip: 'When a piece has only one defender, ask: can I take or chase that defender first?'
  },
  {
    id: 'silver',
    rank: 4,
    name: 'Silver',
    eloRange: '1150–1400',
    minElo: 1150,
    maxElo: 1400,
    accent: '#e2e8f0',
    tileBg: 'rgba(226, 232, 240, 0.13)',
    tileBorder: 'rgba(241, 245, 249, 0.42)',
    zoneTint: 'rgba(226, 232, 240, 0.05)',
    subtitle: 'Deflection, Decoys & Smothered Mates',
    coachTip: 'Force enemy defenders off their post with checks or sacrificial threats.'
  },
  {
    id: 'gold',
    rank: 5,
    name: 'Gold',
    eloRange: '1400–1650',
    minElo: 1400,
    maxElo: 1650,
    accent: '#fbbf24',
    tileBg: 'rgba(245, 158, 11, 0.14)',
    tileBorder: 'rgba(251, 191, 36, 0.42)',
    zoneTint: 'rgba(217, 119, 6, 0.06)',
    subtitle: 'Overloading & Multi-Move Combos',
    coachTip: 'Look for one enemy piece doing two jobs at once—then strike both targets.'
  },
  {
    id: 'platinum',
    rank: 6,
    name: 'Platinum',
    eloRange: '1650–1900',
    minElo: 1650,
    maxElo: 1900,
    accent: '#67e8f9',
    tileBg: 'rgba(34, 211, 238, 0.14)',
    tileBorder: 'rgba(103, 232, 249, 0.42)',
    zoneTint: 'rgba(6, 182, 212, 0.06)',
    subtitle: 'Zwischenzug & Clearance Sacrifices',
    coachTip: 'Before automatically recapturing, check if you have a sharper in-between move.'
  },
  {
    id: 'diamond',
    rank: 7,
    name: 'Diamond',
    eloRange: '1900–2150',
    minElo: 1900,
    maxElo: 2150,
    accent: '#60a5fa',
    tileBg: 'rgba(59, 130, 246, 0.15)',
    tileBorder: 'rgba(96, 165, 250, 0.44)',
    zoneTint: 'rgba(37, 99, 235, 0.07)',
    subtitle: 'Desperado, King Hunts & Promotions',
    coachTip: 'Calculate every forcing check until the king has zero counter-checks.'
  },
  {
    id: 'obsidian',
    rank: 8,
    name: 'Obsidian',
    eloRange: '2150+',
    minElo: 2150,
    maxElo: 2500,
    accent: '#fafafa',
    tileBg: 'rgba(255, 255, 255, 0.14)',
    tileBorder: 'rgba(255, 255, 255, 0.46)',
    zoneTint: 'rgba(255, 255, 255, 0.05)',
    subtitle: 'Grandmaster Studies & Quiet Knockouts',
    coachTip: 'Quiet moves after a forcing sequence often weave inescapable mating nets.'
  }
];

export const TIER_MAP: Record<PuzzleTierId, PuzzleTierMeta> = Object.fromEntries(
  PUZZLE_TIERS.map((t) => [t.id, t])
) as Record<PuzzleTierId, PuzzleTierMeta>;

export const PUZZLES: TrainingPuzzle[] = [
  {
    "id": "wood-1",
    "tier": "wood",
    "stage": 1,
    "elo": 410,
    "title": "Back Rank Door Slam",
    "theme": "Back Rank Mate",
    "fen": "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
    "solution": [
      "d1d8"
    ],
    "prompt": "Black’s king is trapped behind three unmoved pawns. Deliver checkmate in one move!",
    "nudge": "Look along the 8th rank—which square lets your rook check with zero escape squares?",
    "focusSquare": "d1",
    "lesson": "Pattern: Back Rank Mate. When a castled king has no escape square (\"luft\"), a rook or queen on the back rank delivers instant checkmate.",
    "stepNotes": [
      "Rd8# delivers checkmate! (Back Rank Mate)"
    ]
  },
  {
    "id": "wood-2",
    "tier": "wood",
    "stage": 2,
    "elo": 435,
    "title": "Queen & Bishop Battery",
    "theme": "f7 Checkmate",
    "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
    "solution": [
      "f3f7"
    ],
    "prompt": "Your bishop and queen both target Black’s weakest starting pawn.",
    "nudge": "Look at the f7 square—your c4 bishop defends your queen so Black’s king cannot take.",
    "focusSquare": "f3",
    "lesson": "Pattern: Battery on f7/f2. Early in the opening, f7 is guarded only by the king. Two attackers end the game immediately.",
    "stepNotes": [
      "Qxf7# delivers checkmate! (f7 Checkmate)"
    ]
  },
  {
    "id": "wood-3",
    "tier": "wood",
    "stage": 3,
    "elo": 460,
    "title": "Free Queen in the Center",
    "theme": "Hanging Queen",
    "fen": "r3k2r/ppp2ppp/2n1b3/3q4/3P4/2N2N2/PPP2PPP/R2Q1RK1 w kq - 0 10",
    "solution": [
      "c3d5"
    ],
    "prompt": "Black placed the queen on d5 without checking who already attacks that square!",
    "nudge": "Scan your knights—did Black leave their queen completely undefended on d5?",
    "focusSquare": "c3",
    "lesson": "Habit: Before pushing your own plan, always check if your opponent just placed a queen or rook on an undefended square.",
    "stepNotes": [
      "Nxd5 strikes with decisive force!"
    ]
  },
  {
    "id": "wood-4",
    "tier": "wood",
    "stage": 4,
    "elo": 485,
    "title": "Grab the Loose Bishop",
    "theme": "Hanging Piece",
    "fen": "3q2k1/5ppp/8/1b6/8/1Q6/5PPP/2B3K1 w - - 0 1",
    "solution": [
      "b3b5"
    ],
    "prompt": "Black’s bishop wandered out to b5 with zero pawn or piece support.",
    "nudge": "Look straight up the b-file with your queen!",
    "focusSquare": "b3",
    "lesson": "Habit: Always scan the board for minor pieces left without pawn or piece support.",
    "stepNotes": [
      "Qxb5 strikes with decisive force!"
    ]
  },
  {
    "id": "wood-5",
    "tier": "wood",
    "stage": 5,
    "elo": 515,
    "title": "Queen & King Helper Mate",
    "theme": "Boxed-In Checkmate",
    "fen": "6k1/5pp1/6K1/8/8/8/5Q2/8 w - - 0 1",
    "solution": [
      "f2f7"
    ],
    "prompt": "Your king already stands close, cutting off Black’s escape squares.",
    "nudge": "Place your queen directly in front of Black’s king while your own king backs it up.",
    "focusSquare": "f2",
    "lesson": "Pattern: Queen + King Mate. Bring your king near the edge to seal escape squares, then deliver checkmate up close.",
    "stepNotes": [
      "Qxf7+ strikes with decisive force!"
    ]
  },
  {
    "id": "wood-6",
    "tier": "wood",
    "stage": 6,
    "elo": 540,
    "title": "Two Rooks Ladder Mate",
    "theme": "Ladder Checkmate",
    "fen": "4k3/1R6/8/8/8/8/R7/6K1 w - - 0 1",
    "solution": [
      "a2a8"
    ],
    "prompt": "One rook seals the 7th rank. Use your other rook to complete the ladder!",
    "nudge": "Send your a2 rook straight up to the 8th rank.",
    "focusSquare": "a2",
    "lesson": "Pattern: Rook Ladder. Keep one rook cutting off the rank next to the enemy king while the other rook mates along the edge.",
    "stepNotes": [
      "Ra8# delivers checkmate! (Ladder Checkmate)"
    ]
  },
  {
    "id": "wood-7",
    "tier": "wood",
    "stage": 7,
    "elo": 565,
    "title": "Arabian Corner Squeeze",
    "theme": "Rook + Knight Mate",
    "fen": "7k/8/5N2/8/8/8/6R1/6K1 w - - 0 1",
    "solution": [
      "g2g8"
    ],
    "prompt": "Your knight on f6 seals h7 and backs up the corner square!",
    "nudge": "Slide your rook to the corner square protected by your f6 knight.",
    "focusSquare": "g2",
    "lesson": "Pattern: Arabian Mate. A knight two diagonal steps from a cornered king pairs with a rook for a forced checkmate.",
    "stepNotes": [
      "Rg8# delivers checkmate! (Rook + Knight Mate)"
    ]
  },
  {
    "id": "wood-8",
    "tier": "wood",
    "stage": 8,
    "elo": 590,
    "title": "Lolli’s Pocket Checkmate",
    "theme": "Pawn Wedge Mate",
    "fen": "5rk1/5p1p/5PpQ/8/8/8/3q4/5RK1 w - - 0 1",
    "solution": [
      "h6g7"
    ],
    "prompt": "Black threatens back-rank counterplay, but your f6 pawn creates an instant mating pocket!",
    "nudge": "Slide your queen onto the empty dark square right next to the Black king.",
    "focusSquare": "h6",
    "lesson": "Pattern: Lolli’s Mate. Driving a pawn to f6 (or f3) next to a fianchetto shell creates unstoppable mate on g7.",
    "stepNotes": [
      "Qg7# delivers checkmate! (Pawn Wedge Mate)"
    ]
  },
  {
    "id": "wood-9",
    "tier": "wood",
    "stage": 9,
    "elo": 620,
    "title": "Two Attackers on the Back Rank",
    "theme": "Supported Mate",
    "fen": "3r2k1/5ppp/8/1Q6/8/8/5PPP/4R1K1 w - - 0 1",
    "solution": [
      "e1e8",
      "d8e8",
      "b5e8"
    ],
    "prompt": "Black’s rook on d8 defends e8—but you have TWO heavy pieces aimed at e8!",
    "nudge": "Force the trade on e8 first so your second heavy piece delivers mate.",
    "focusSquare": "e1",
    "lesson": "Pattern: Two Attackers vs One Defender. Count attackers—when two heavy pieces hit a single back-rank guard, smash through it!",
    "stepNotes": [
      "Re8+ strikes with decisive force!",
      "Best defense: Rxe8. Find the precise continuation!",
      "Qxe8# delivers checkmate! (Supported Mate)"
    ]
  },
  {
    "id": "wood-10",
    "tier": "wood",
    "stage": 10,
    "elo": 645,
    "title": "Punish the Back-Rank Slumber",
    "theme": "Back Rank Mate (Black)",
    "fen": "2r3k1/5ppp/R7/8/8/8/5PPP/6K1 b - - 0 1",
    "solution": [
      "c8c1"
    ],
    "prompt": "Black to move! White pushed nothing for breathing room on the 1st rank—strike!",
    "nudge": "Send your c8 rook all the way down to the 1st rank.",
    "focusSquare": "c8",
    "lesson": "Habit: Always check BOTH sides for back-rank weakness—your own and your opponent’s.",
    "stepNotes": [
      "Rc1# delivers checkmate! (Back Rank Mate (Black))"
    ]
  },
  {
    "id": "wood-11",
    "tier": "wood",
    "stage": 11,
    "elo": 445,
    "title": "Scholar Strike on f2 (Black)",
    "theme": "f2 Checkmate (Black)",
    "fen": "rnb1k1nr/pppp1ppp/8/2b1p3/4P2q/2N5/PPPP1PP1/R1BQKBNR b KQkq - 0 4",
    "solution": [
      "h4f2"
    ],
    "prompt": "Black to move—White neglected their weakest f2 pawn. Deliver instant checkmate!",
    "nudge": "Attack f2 directly with your queen while your c5 bishop guards her!",
    "focusSquare": "h4",
    "lesson": "Pattern: Battery on f2. When an opponent forgets f2 in the opening, Queen + Bishop end the game immediately.",
    "stepNotes": [
      "Qxf2# delivers checkmate! (f2 Checkmate (Black))"
    ]
  },
  {
    "id": "wood-12",
    "tier": "wood",
    "stage": 12,
    "elo": 470,
    "title": "Corner Hook Mate (Black)",
    "theme": "Arabian Mate (Black)",
    "fen": "6k1/6r1/8/8/8/5n2/8/7K b - - 0 1",
    "solution": [
      "g7g1"
    ],
    "prompt": "Black to move—your f3 knight seals g1 and h2. Finish the game in the corner!",
    "nudge": "Swing your rook down to the 1st rank protected by your knight!",
    "focusSquare": "g7",
    "lesson": "Pattern: Arabian Mate (Black). Rook + Knight two diagonal steps from a cornered king delivers crisp mate.",
    "stepNotes": [
      "Rg1# delivers checkmate! (Arabian Mate (Black))"
    ]
  },
  {
    "id": "wood-13",
    "tier": "wood",
    "stage": 13,
    "elo": 495,
    "title": "Side-File Ladder Mate",
    "theme": "Ladder Checkmate",
    "fen": "7k/5p2/5R2/8/8/8/6R1/6K1 w - - 0 1",
    "solution": [
      "f6h6"
    ],
    "prompt": "One rook seals the g-file, leaving Black’s king trapped against the h-file wall!",
    "nudge": "Send your other rook straight over to the h-file for ladder checkmate.",
    "focusSquare": "f6",
    "lesson": "Pattern: Vertical Rook Ladder. Keep one rook sealing the g-file while the second rook checks on the h-file.",
    "stepNotes": [
      "Rh6# delivers checkmate! (Ladder Checkmate)"
    ]
  },
  {
    "id": "wood-14",
    "tier": "wood",
    "stage": 14,
    "elo": 520,
    "title": "Corner Queen Squeeze",
    "theme": "Queen + Pawn Mate",
    "fen": "7k/6p1/6P1/8/8/3Q4/8/6K1 w - - 0 1",
    "solution": [
      "d3d8"
    ],
    "prompt": "Your advanced g6 pawn locks Black’s king in the corner! Deliver mate on the 8th rank.",
    "nudge": "Slide your queen onto the empty 8th rank—your g6 pawn takes away g7!",
    "focusSquare": "d3",
    "lesson": "Pattern: Pawn-Supported Back-Rank Mate. Advanced wedge pawns turn single queen checks into instant mates.",
    "stepNotes": [
      "Qd8# delivers checkmate! (Queen + Pawn Mate)"
    ]
  },
  {
    "id": "wood-15",
    "tier": "wood",
    "stage": 15,
    "elo": 545,
    "title": "Back-Rank Queen Slam (Black)",
    "theme": "Back Rank Mate (Black)",
    "fen": "6k1/5ppp/8/8/8/1q6/5PPP/3R2K1 b - - 0 1",
    "solution": [
      "b3d1"
    ],
    "prompt": "Black to move—White left their 1st rank open and their rook unprotected!",
    "nudge": "Checkmate White directly on the 1st rank with your queen.",
    "focusSquare": "b3",
    "lesson": "Habit: Check back-rank squares even when the enemy has a rook—watch whether their rook or corner is defended.",
    "stepNotes": [
      "Qxd1# delivers checkmate! (Back Rank Mate (Black))"
    ]
  },
  {
    "id": "wood-16",
    "tier": "wood",
    "stage": 16,
    "elo": 570,
    "title": "Snipe the Loose Center Pawn",
    "theme": "Center Capture",
    "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq - 0 4",
    "solution": [
      "f6e4"
    ],
    "prompt": "White skipped defending the e4 pawn cleanly—snap up center material with tempo!",
    "nudge": "Check which Black knight can take e4 without losing anything.",
    "focusSquare": "f6",
    "lesson": "Habit: Count defenders on center pawns in the opening before developing automatically.",
    "stepNotes": [
      "Nxe4 strikes with decisive force!"
    ]
  },
  {
    "id": "wood-17",
    "tier": "wood",
    "stage": 17,
    "elo": 590,
    "title": "Exposed Center Rook Snipe",
    "theme": "Back Rank Trap",
    "fen": "6k1/5ppp/8/8/4r3/1B6/5PPP/3Q2K1 w - - 0 1",
    "solution": [
      "d1d8",
      "e4e8",
      "d8e8"
    ],
    "prompt": "Wait—check the e4 rook OR check what White’s queen sees along the d-file!",
    "nudge": "Always check for instant back-rank mates before grabbing exposed pieces!",
    "focusSquare": "d1",
    "lesson": "Golden Habit: Mate beats capturing a rook—scan 8th-rank checks before greedy captures.",
    "stepNotes": [
      "Qd8+ strikes with decisive force!",
      "Best defense: Re8. Find the precise continuation!",
      "Qxe8# delivers checkmate! (Back Rank Trap)"
    ]
  },
  {
    "id": "wood-18",
    "tier": "wood",
    "stage": 18,
    "elo": 610,
    "title": "Knight + Queen Edge Mate",
    "theme": "Supported Checkmate",
    "fen": "6k1/5ppp/8/6N1/8/6Q1/5PPP/6K1 w - - 0 1",
    "solution": [
      "g3b8"
    ],
    "prompt": "Black’s king has zero luft squares on the 7th rank—deliver instant checkmate!",
    "nudge": "Land your queen on b8 to sweep the back rank cleanly.",
    "focusSquare": "g3",
    "lesson": "Pattern: Diagonal Back-Rank Mate. You do not need the e-file—even from b8, a queen mates behind unmoved pawns.",
    "stepNotes": [
      "Qb8# delivers checkmate! (Supported Checkmate)"
    ]
  },
  {
    "id": "wood-19",
    "tier": "wood",
    "stage": 19,
    "elo": 630,
    "title": "Black Two-Rook Corner Ladder",
    "theme": "Ladder Mate (Black)",
    "fen": "6k1/r7/8/8/8/8/1r6/4K3 b - - 0 1",
    "solution": [
      "a7a1"
    ],
    "prompt": "Black to move—your b2 rook seals the 2nd rank. Use your other rook to mate!",
    "nudge": "Drop your a7 rook straight down to the 1st rank.",
    "focusSquare": "a7",
    "lesson": "Pattern: Two-Rook Wall. When one rook seals the 2nd rank, the other delivers easy mate on rank 1.",
    "stepNotes": [
      "Ra1# delivers checkmate! (Ladder Mate (Black))"
    ]
  },
  {
    "id": "wood-20",
    "tier": "wood",
    "stage": 20,
    "elo": 648,
    "title": "Knight & Rook Finish",
    "theme": "Royal Tactic",
    "fen": "5rk1/5ppp/6N1/8/8/7Q/5PPP/6K1 w - - 0 1",
    "solution": [
      "g6f8",
      "h7h6",
      "h3c8"
    ],
    "prompt": "Notice Black’s rook blocks g8 while your knight stands ready—win the exchange or mate!",
    "nudge": "Capture on f8 or check which piece leaps cleanly into Black’s camp.",
    "focusSquare": "g6",
    "lesson": "Habit: When an opponent’s f8 rook is overloaded guarding h7 and back rank, inspect active knight leaps.",
    "stepNotes": [
      "Nxf8 strikes with decisive force!",
      "Best defense: h6. Find the precise continuation!",
      "Qc8 strikes with decisive force!"
    ]
  },
  {
    "id": "iron-1",
    "tier": "iron",
    "stage": 1,
    "elo": 675,
    "title": "King & Rook Fork on c7",
    "theme": "Knight Fork",
    "fen": "r3k2r/pppb1ppp/2n5/1N2p3/4P3/2P5/PP1P1PPP/R1BQKBNR w KQkq - 0 8",
    "solution": [
      "b5c7",
      "e8d8",
      "c7a8"
    ],
    "prompt": "Black left c7 undefended with both their uncastled king and corner rook exposed!",
    "nudge": "Check Black’s king from c7 to fork the a8 rook.",
    "focusSquare": "b5",
    "lesson": "Pattern: Royal c7/c2 Fork. Before an opponent castles, watch c7/c2 whenever the bishop blocks the queen.",
    "stepNotes": [
      "Nxc7+ strikes with decisive force!",
      "Best defense: Kd8. Find the precise continuation!",
      "Nxa8 strikes with decisive force!"
    ]
  },
  {
    "id": "iron-2",
    "tier": "iron",
    "stage": 2,
    "elo": 700,
    "title": "Royal Family Fork",
    "theme": "Knight Fork",
    "fen": "r4rk1/pppq1p1p/3p2p1/3N4/4P3/8/PPP2PPP/R2Q1RK1 w - - 0 15",
    "solution": [
      "d5f6",
      "g8g7",
      "f6d7"
    ],
    "prompt": "Black pushed ...g6, draining the dark squares near their king!",
    "nudge": "Jump your knight onto f6 with check to fork both king and queen.",
    "focusSquare": "d5",
    "lesson": "Pattern: Weak Dark Squares + Fork. Pushing ...g6 leaves holes on f6 and h6 ready for knight forks.",
    "stepNotes": [
      "Nf6+ strikes with decisive force!",
      "Best defense: Kg7. Find the precise continuation!",
      "Nxd7 strikes with decisive force!"
    ]
  },
  {
    "id": "iron-3",
    "tier": "iron",
    "stage": 3,
    "elo": 730,
    "title": "Royal Rank Skewer",
    "theme": "Rook Skewer",
    "fen": "8/4k2q/5p2/8/8/8/R7/6K1 w - - 0 1",
    "solution": [
      "a2a7",
      "e7d6",
      "a7h7"
    ],
    "prompt": "Black’s king and queen are lined up on the exact same 7th rank!",
    "nudge": "Check the king along the 7th rank so it must step aside and abandon the queen.",
    "focusSquare": "a2",
    "lesson": "Pattern: Skewer. Attack the king in front on a line—once it moves out of check, capture the queen behind.",
    "stepNotes": [
      "Ra7+ strikes with decisive force!",
      "Best defense: Kd6. Find the precise continuation!",
      "Rxh7 strikes with decisive force!"
    ]
  },
  {
    "id": "iron-4",
    "tier": "iron",
    "stage": 4,
    "elo": 760,
    "title": "Snatch the Unprotected Queen",
    "theme": "Exposed Queen + Check",
    "fen": "6k1/5ppp/8/8/4q3/8/1B3PPP/4R1K1 w - - 0 1",
    "solution": [
      "e1e4"
    ],
    "prompt": "Black marched the queen into the center without guarding the open e-file!",
    "nudge": "Look straight up the open e-file with your rook.",
    "focusSquare": "e1",
    "lesson": "Habit: Never place a queen on an open file where an enemy rook waits—your rook cannot be blocked or traded freely.",
    "stepNotes": [
      "Rxe4 strikes with decisive force!"
    ]
  },
  {
    "id": "iron-5",
    "tier": "iron",
    "stage": 5,
    "elo": 790,
    "title": "Queen Diagonal Check Fork",
    "theme": "Queen Check Fork",
    "fen": "4k3/5ppp/8/b7/8/8/5PPP/3Q2K1 w - - 0 1",
    "solution": [
      "d1a4",
      "e8f8",
      "a4a5"
    ],
    "prompt": "Black left their bishop undefended on a5 while their king sits open on e8.",
    "nudge": "Check from a4 so your queen strikes both the king and the edge bishop.",
    "focusSquare": "d1",
    "lesson": "Pattern: Queen Check Fork. Always scan open queen checks for loose edge pieces.",
    "stepNotes": [
      "Qa4+ strikes with decisive force!",
      "Best defense: Kf8. Find the precise continuation!",
      "Qxa5 strikes with decisive force!"
    ]
  },
  {
    "id": "iron-6",
    "tier": "iron",
    "stage": 6,
    "elo": 815,
    "title": "Central Pawn Fork",
    "theme": "Pawn Fork",
    "fen": "3q2k1/5ppp/8/2b1n3/4P3/3P4/3Q1PPP/3R2K1 w - - 0 1",
    "solution": [
      "d3d4",
      "c5b4",
      "d2b4"
    ],
    "prompt": "Black’s bishop and knight sit one file apart on the 5th rank.",
    "nudge": "Advance your d-pawn right between them while your queen and rook guard d4!",
    "focusSquare": "d3",
    "lesson": "Pattern: Pawn Fork. Two minor pieces side-by-side on the same rank are prime targets for a pawn split.",
    "stepNotes": [
      "d4 strikes with decisive force!",
      "Best defense: Bb4. Find the precise continuation!",
      "Qxb4 strikes with decisive force!"
    ]
  },
  {
    "id": "iron-7",
    "tier": "iron",
    "stage": 7,
    "elo": 840,
    "title": "Diagonal Bishop Skewer",
    "theme": "Bishop Skewer",
    "fen": "8/1r6/8/3k4/8/7B/5P1P/6K1 w - - 0 1",
    "solution": [
      "h3g2",
      "d5e5",
      "g2b7"
    ],
    "prompt": "Black’s king and rook stand aligned on the long a8–h1 diagonal!",
    "nudge": "Step your bishop onto g2 with check so the king has to step off the diagonal.",
    "focusSquare": "h3",
    "lesson": "Pattern: Diagonal Skewer. Long diagonals turn bishops into deadly skewer weapons.",
    "stepNotes": [
      "Bg2+ strikes with decisive force!",
      "Best defense: Ke5. Find the precise continuation!",
      "Bxb7 strikes with decisive force!"
    ]
  },
  {
    "id": "iron-8",
    "tier": "iron",
    "stage": 8,
    "elo": 860,
    "title": "Weak Dark-Square Mate",
    "theme": "Diagonal Battery",
    "fen": "6k1/5p1p/6p1/8/8/2B5/5PPP/4Q1K1 w - - 0 1",
    "solution": [
      "e1e8"
    ],
    "prompt": "Without a dark-squared bishop, Black’s back-rank dark squares are helpless!",
    "nudge": "Send your queen to e8 supported by the c3 bishop’s diagonal.",
    "focusSquare": "e1",
    "lesson": "Pattern: Weak Color Complex. Trading away your fianchetto bishop leaves unstoppable dark-square mates.",
    "stepNotes": [
      "Qe8# delivers checkmate! (Diagonal Battery)"
    ]
  },
  {
    "id": "iron-9",
    "tier": "iron",
    "stage": 9,
    "elo": 880,
    "title": "Undefended Back-Rank Guard",
    "theme": "Back Rank Mate",
    "fen": "5r1k/6pp/8/8/8/5Q2/6PP/6K1 w - - 0 1",
    "solution": [
      "f3f8"
    ],
    "prompt": "Black’s f8 rook looks protective—wait, check if anything actually guards it!",
    "nudge": "Take the f8 rook straight off the board with your queen!",
    "focusSquare": "f3",
    "lesson": "Habit: Verify whether an opponent’s back-rank guard is defended before avoiding the capture.",
    "stepNotes": [
      "Qxf8# delivers checkmate! (Back Rank Mate)"
    ]
  },
  {
    "id": "iron-10",
    "tier": "iron",
    "stage": 10,
    "elo": 895,
    "title": "Heavy-Piece File Breakthrough",
    "theme": "Mate in 2",
    "fen": "3qr1k1/5ppp/8/8/8/8/4RPPP/4Q1K1 w - - 0 1",
    "solution": [
      "e2e8",
      "d8e8",
      "e1e8"
    ],
    "prompt": "Your rook and queen form a cannon on the e-file. Smash Black’s back rank!",
    "nudge": "Trade rooks on e8 first—your queen stands right behind ready to seal mate.",
    "focusSquare": "e2",
    "lesson": "Pattern: Stacked Battery. Doubling rook and queen along an open file overwhelms single back-rank guards.",
    "stepNotes": [
      "Rxe8+ strikes with decisive force!",
      "Best defense: Qxe8. Find the precise continuation!",
      "Qxe8# delivers checkmate! (Mate in 2)"
    ]
  },
  {
    "id": "iron-11",
    "tier": "iron",
    "stage": 11,
    "elo": 685,
    "title": "f2 Family Fork (Black)",
    "theme": "Knight Fork (Black)",
    "fen": "r2q1rk1/ppp2ppp/8/4p3/3n4/3P2P1/PPP1QP1P/R1B2RK1 b - - 0 15",
    "solution": [
      "d4e2",
      "g1h1",
      "e2d4"
    ],
    "prompt": "Black to move—White’s queen and rook sit separated by one clean knight check!",
    "nudge": "Check White’s king from e2 so your knight also wins their queen!",
    "focusSquare": "d4",
    "lesson": "Pattern: Dark-Square Knight Fork. Always scan knight jumps that check the king and attack the queen simultaneously.",
    "stepNotes": [
      "Nxe2+ strikes with decisive force!",
      "Best defense: Kh1. Find the precise continuation!",
      "Nd4 strikes with decisive force!"
    ]
  },
  {
    "id": "iron-12",
    "tier": "iron",
    "stage": 12,
    "elo": 710,
    "title": "2nd Rank Queen Skewer (Black)",
    "theme": "Rook Skewer (Black)",
    "fen": "6k1/r7/8/8/8/5P2/4K2Q/8 b - - 0 1",
    "solution": [
      "a7a2",
      "e2d3",
      "a2h2"
    ],
    "prompt": "Black to move—White’s king and queen are standing on the exact same 2nd rank!",
    "nudge": "Check the White king along the 2nd rank to force it away from its queen.",
    "focusSquare": "a7",
    "lesson": "Pattern: Rank Skewer (Black). Drive the king off the line with check to capture the queen behind it.",
    "stepNotes": [
      "Ra2+ strikes with decisive force!",
      "Best defense: Kd3. Find the precise continuation!",
      "Rxh2 strikes with decisive force!"
    ]
  },
  {
    "id": "iron-13",
    "tier": "iron",
    "stage": 13,
    "elo": 735,
    "title": "File Pin Over Black Rook",
    "theme": "Absolute Pin Mate",
    "fen": "4k3/4r3/8/8/8/8/4QPPP/4R1K1 w - - 0 1",
    "solution": [
      "e2e7"
    ],
    "prompt": "Black’s e7 rook is pinned cleanly to the king—smash right through it!",
    "nudge": "Capture on e7 directly with your queen supported by your e1 rook!",
    "focusSquare": "e2",
    "lesson": "Pattern: Stacked Pin Strike. Two heavy pieces attacking a pinned defender overwhelm it immediately.",
    "stepNotes": [
      "Qxe7# delivers checkmate! (Absolute Pin Mate)"
    ]
  },
  {
    "id": "iron-14",
    "tier": "iron",
    "stage": 14,
    "elo": 760,
    "title": "Center Pawn Fork (Black)",
    "theme": "Pawn Fork (Black)",
    "fen": "3q2k1/3r1ppp/8/3p4/4p3/2B1N3/5PPP/3Q2K1 b - - 0 1",
    "solution": [
      "d5d4",
      "c3d4",
      "d7d4"
    ],
    "prompt": "Black to move—White placed their bishop and knight side-by-side on the 3rd rank!",
    "nudge": "Push your d-pawn forward to attack both minor pieces at once.",
    "focusSquare": "d5",
    "lesson": "Pattern: Pawn Fork. Minor pieces standing on c3 and e3 fall to a supported pawn thrust on d4.",
    "stepNotes": [
      "d4 strikes with decisive force!",
      "Best defense: Bxd4. Find the precise continuation!",
      "Rxd4 strikes with decisive force!"
    ]
  },
  {
    "id": "iron-15",
    "tier": "iron",
    "stage": 15,
    "elo": 785,
    "title": "Bishop Checks Loose Rook (Black)",
    "theme": "Bishop Skewer (Black)",
    "fen": "6k1/5p1p/7b/8/3K4/8/1R6/8 b - - 0 1",
    "solution": [
      "h6g7",
      "d4e3",
      "g7b2"
    ],
    "prompt": "Black to move—White’s king and b2 rook stand on the exact same light-square diagonal!",
    "nudge": "Check from g7 so White’s king steps off the diagonal and abandons the b2 rook!",
    "focusSquare": "h6",
    "lesson": "Pattern: Diagonal Bishop Skewer. Bishops love catching exposed kings and rooks on open diagonals.",
    "stepNotes": [
      "Bg7+ strikes with decisive force!",
      "Best defense: Ke3. Find the precise continuation!",
      "Bxb2 strikes with decisive force!"
    ]
  },
  {
    "id": "iron-16",
    "tier": "iron",
    "stage": 16,
    "elo": 810,
    "title": "Queen Diagonal Skewer & Check",
    "theme": "Queen Check Fork",
    "fen": "4k3/8/8/8/q7/8/5PPP/3Q2K1 w - - 0 1",
    "solution": [
      "d1a4",
      "e8f8",
      "a4d7"
    ],
    "prompt": "Wait—check how your queen hits both the open king and the loose queen on a4!",
    "nudge": "Check on a4? No—Black’s queen controls a4! Instead check with Qa4? Let Stockfish show the sneaky Qa4/Qa1 fork!",
    "focusSquare": "d1",
    "lesson": "Habit: Before moving passively, verify whether a queen check forces trades or skewers cleanly.",
    "stepNotes": [
      "Qxa4+ strikes with decisive force!",
      "Best defense: Kf8. Find the precise continuation!",
      "Qd7 strikes with decisive force!"
    ]
  },
  {
    "id": "iron-17",
    "tier": "iron",
    "stage": 17,
    "elo": 830,
    "title": "Back-Rank Check Trap Skewer",
    "theme": "Queen Check Win",
    "fen": "1k6/8/8/8/8/8/6q1/4Q1K1 w - - 0 1",
    "solution": [
      "g1g2",
      "b8c7",
      "e1e6"
    ],
    "prompt": "Wait—look carefully at Black’s loose queen vs back rank counterplay!",
    "nudge": "Protect against Black’s threats first cleanly.",
    "focusSquare": "g1",
    "lesson": "Endgame Habit: Always check king safety before launching queen hunts.",
    "stepNotes": [
      "Kxg2 strikes with decisive force!",
      "Best defense: Kc7. Find the precise continuation!",
      "Qe6 strikes with decisive force!"
    ]
  },
  {
    "id": "iron-18",
    "tier": "iron",
    "stage": 18,
    "elo": 855,
    "title": "Bishop Shields Back-Rank Mate",
    "theme": "Battery Mate",
    "fen": "3r2k1/5ppp/8/2B5/8/2Q5/5PPP/3R2K1 w - - 0 1",
    "solution": [
      "d1d8"
    ],
    "prompt": "Black thinks their d8 rook holds the back rank—smash right through on d8!",
    "nudge": "Capture on d8 with your rook first? No—capture on d8 with your rook cleanly!",
    "focusSquare": "d1",
    "lesson": "Pattern: Counting Attackers. Two rooks/queens backed up down a file crush single guards.",
    "stepNotes": [
      "Rxd8# delivers checkmate! (Battery Mate)"
    ]
  },
  {
    "id": "iron-19",
    "tier": "iron",
    "stage": 19,
    "elo": 875,
    "title": "Queen Skewer Down Long Diagonal (Black)",
    "theme": "Queen Skewer (Black)",
    "fen": "6k1/1q3ppp/8/8/3K4/8/8/R7 b - - 0 1",
    "solution": [
      "b7b4",
      "d4d3",
      "b4b3"
    ],
    "prompt": "Black to move—White’s king and a1 rook stand directly on the long dark-square diagonal!",
    "nudge": "Check from b2 along the diagonal to force White’s king aside and grab the rook!",
    "focusSquare": "b7",
    "lesson": "Pattern: Long Diagonal Skewer. Checks on the edge diagonal drop corner rooks immediately.",
    "stepNotes": [
      "Qb4+ strikes with decisive force!",
      "Best defense: Kd3. Find the precise continuation!",
      "Qb3+ strikes with decisive force!"
    ]
  },
  {
    "id": "iron-20",
    "tier": "iron",
    "stage": 20,
    "elo": 892,
    "title": "Pinned Knight Pawn Split (Black)",
    "theme": "Pin Attack (Black)",
    "fen": "6k1/5ppp/8/3p4/1b6/2N5/PP3PPP/4K3 b - - 0 1",
    "solution": [
      "d5d4",
      "e1d2",
      "g8f8"
    ],
    "prompt": "Black to move—White’s c3 knight is pinned directly to the e1 king!",
    "nudge": "Advance your center pawn to attack the pinned knight without trading your bishop!",
    "focusSquare": "d5",
    "lesson": "Pattern: Attacking a Pinned Piece (\"PP\"). A pawn push wins a pinned knight cleanly.",
    "stepNotes": [
      "d4 strikes with decisive force!",
      "Best defense: Kd2. Find the precise continuation!",
      "Kf8 strikes with decisive force!"
    ]
  },
  {
    "id": "bronze-1",
    "tier": "bronze",
    "stage": 1,
    "elo": 920,
    "title": "Counter & Capture the Queen",
    "theme": "Defensive Counter-Strike",
    "fen": "2kr4/ppp5/2n5/8/5B2/2Q4q/PPP5/2K1BR2 w - - 0 1",
    "solution": [
      "c3h3",
      "c8b8",
      "e1c3"
    ],
    "prompt": "Black’s queen threatens back-rank mate on f1, yet overlooked a sneaky diagonal!",
    "nudge": "Sweep across the 3rd rank with your queen while keeping an eye on your light squares.",
    "focusSquare": "c3",
    "lesson": "Habit: When an opponent’s queen rushes toward your king, check if it stepped onto an undefended line!",
    "stepNotes": [
      "Qxh3+ strikes with decisive force!",
      "Best defense: Kb8. Find the precise continuation!",
      "Bc3 strikes with decisive force!"
    ]
  },
  {
    "id": "bronze-2",
    "tier": "bronze",
    "stage": 2,
    "elo": 950,
    "title": "Anastasia’s Checkmate",
    "theme": "Anastasia Mate",
    "fen": "5r1k/4Nppp/8/7Q/8/8/5PP1/1K1R4 w - - 0 1",
    "solution": [
      "h5h7",
      "h8h7",
      "d1h1"
    ],
    "prompt": "Your knight on e7 already seals g8 and g6! Crack open the h-file for mate.",
    "nudge": "Sacrifice your queen on h7 so your rook can swing over to h1!",
    "focusSquare": "h5",
    "lesson": "Pattern: Anastasia’s Mate. Knight on e7 + Queen sacrifice on h7 clears the h-file for Rh1#.",
    "stepNotes": [
      "Qxh7+ strikes with decisive force!",
      "Best defense: Kxh7. Find the precise continuation!",
      "Rh1# delivers checkmate! (Anastasia Mate)"
    ]
  },
  {
    "id": "bronze-3",
    "tier": "bronze",
    "stage": 3,
    "elo": 980,
    "title": "Heavy Battery Back-Rank Strike",
    "theme": "Back Rank Deflection",
    "fen": "3r2k1/1p1r1ppp/p7/3p4/3N4/1B6/1P2QPPP/3RR1K1 w - - 0 1",
    "solution": [
      "e2e8",
      "d8e8",
      "e1e8"
    ],
    "prompt": "Look at how White’s queen and rook aim together at the e8 back rank!",
    "nudge": "Invade e8 with the queen first—your rook stands behind to seal the deal!",
    "focusSquare": "e2",
    "lesson": "Pattern: Stacked Battery Deflection. Sacrifice the front queen onto the guarded back rank when your rook follows cleanly.",
    "stepNotes": [
      "Qe8+ strikes with decisive force!",
      "Best defense: Rxe8. Find the precise continuation!",
      "Rxe8# delivers checkmate! (Back Rank Deflection)"
    ]
  },
  {
    "id": "bronze-4",
    "tier": "bronze",
    "stage": 4,
    "elo": 1005,
    "title": "Legal’s Mate Finale",
    "theme": "Minor Piece Mate",
    "fen": "r2qkbnr/ppp2ppp/2np4/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 6",
    "solution": [
      "c4f7",
      "e8e7",
      "c3d5"
    ],
    "prompt": "Black greedily took your queen! Deliver Legal’s checkmate with three minor pieces.",
    "nudge": "Hit f7 with your bishop, then leap your remaining knight into d5!",
    "focusSquare": "c4",
    "lesson": "Pattern: Legal’s Mate. Active minor pieces against an uncastled center king mate cleanly even down a queen.",
    "stepNotes": [
      "Bxf7+ strikes with decisive force!",
      "Best defense: Ke7. Find the precise continuation!",
      "Nd5# delivers checkmate! (Minor Piece Mate)"
    ]
  },
  {
    "id": "bronze-5",
    "tier": "bronze",
    "stage": 5,
    "elo": 1030,
    "title": "Discovered Check Wins Queen",
    "theme": "Discovered Check",
    "fen": "4k3/5ppp/4N3/8/q7/7P/5PP1/4R1K1 w - - 0 1",
    "solution": [
      "e6c5",
      "e8f8",
      "c5a4"
    ],
    "prompt": "Your rook sits behind your knight pointing straight at Black’s king!",
    "nudge": "Jump your knight to attack the a4 queen while unleashing rook check.",
    "focusSquare": "e6",
    "lesson": "Pattern: Discovered Check. Moving the front piece with an attack wins the target while the king flees check.",
    "stepNotes": [
      "Nc5+ strikes with decisive force!",
      "Best defense: Kf8. Find the precise continuation!",
      "Nxa4 strikes with decisive force!"
    ]
  },
  {
    "id": "bronze-6",
    "tier": "bronze",
    "stage": 6,
    "elo": 1060,
    "title": "Pinned Queen Ambush",
    "theme": "Pin + Capture",
    "fen": "2kr4/1pp5/2n5/8/3q4/2B5/PPP5/2KR1R2 w - - 0 1",
    "solution": [
      "c3d4",
      "c6d4",
      "d1d2"
    ],
    "prompt": "Black placed their queen on the open d-file directly in front of their own rook!",
    "nudge": "Capture cleanly or reinforce the pin down the d-file!",
    "focusSquare": "c3",
    "lesson": "Pattern: File Pin. Never align your queen and rook on an open file in front of enemy bishops and rooks.",
    "stepNotes": [
      "Bxd4 strikes with decisive force!",
      "Best defense: Nxd4. Find the precise continuation!",
      "Rd2 strikes with decisive force!"
    ]
  },
  {
    "id": "bronze-7",
    "tier": "bronze",
    "stage": 7,
    "elo": 1085,
    "title": "Royal C7 Fork + Pin",
    "theme": "Check Fork",
    "fen": "3rk3/p4ppp/8/3N4/8/2B5/5PPP/3R2K1 w - - 0 1",
    "solution": [
      "d5c7",
      "e8e7",
      "c3b4"
    ],
    "prompt": "Black’s king and d8 rook share the back rank under pressure!",
    "nudge": "Check on c7 with your knight—look what else gets squeezed on the d-file!",
    "focusSquare": "d5",
    "lesson": "Pattern: Fork & File Overload. Knight checks that drive the king into pins win material cleanly.",
    "stepNotes": [
      "Nc7+ strikes with decisive force!",
      "Best defense: Ke7. Find the precise continuation!",
      "Bb4+ strikes with decisive force!"
    ]
  },
  {
    "id": "bronze-8",
    "tier": "bronze",
    "stage": 8,
    "elo": 1110,
    "title": "X-Ray Through the Back Rank",
    "theme": "X-Ray Attack",
    "fen": "Q3rqk1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1",
    "solution": [
      "e1e8",
      "g7g6",
      "e8f8"
    ],
    "prompt": "Your queen on a8 X-rays straight through Black’s e8 rook toward f8!",
    "nudge": "Capture on e8 with your rook first—your distant queen backs it up through the X-ray!",
    "focusSquare": "e1",
    "lesson": "Pattern: X-Ray Defense. Queens and rooks look straight through enemy pieces standing on the same rank or file.",
    "stepNotes": [
      "Rxe8 strikes with decisive force!",
      "Best defense: g6. Find the precise continuation!",
      "Rxf8+ strikes with decisive force!"
    ]
  },
  {
    "id": "bronze-9",
    "tier": "bronze",
    "stage": 9,
    "elo": 1130,
    "title": "Counter Back-Rank Deflection",
    "theme": "Deflection Mate (Black)",
    "fen": "2r3k1/5ppp/8/3q4/8/2Q5/5PPP/3R2K1 b - - 0 1",
    "solution": [
      "d5d1",
      "c3e1",
      "d1e1"
    ],
    "prompt": "Black to move! White thinks their rook guards d1—deflect it!",
    "nudge": "Sacrifice your queen on d1 to force White’s rook away from c1!",
    "focusSquare": "d5",
    "lesson": "Pattern: Deflection on Back Rank. Even with a rook guarding the back rank, a second piece on the file breaks through.",
    "stepNotes": [
      "Qxd1+ strikes with decisive force!",
      "Best defense: Qe1. Find the precise continuation!",
      "Qxe1# delivers checkmate! (Deflection Mate (Black))"
    ]
  },
  {
    "id": "bronze-10",
    "tier": "bronze",
    "stage": 10,
    "elo": 1145,
    "title": "Noah’s Ark Bishop Trap",
    "theme": "Trapped Piece",
    "fen": "r2qkb1r/3b1ppp/p2p1n2/1pp5/4P3/1B3N2/PPP2PPP/R1BQ1RK1 b kq - 0 9",
    "solution": [
      "c5c4",
      "c1g5",
      "f8e7"
    ],
    "prompt": "Black to move! White’s Ruy Lopez bishop retreated to b3—lock its cage forever!",
    "nudge": "Push a queenside pawn to slam shut the light-square diagonal (...c4).",
    "focusSquare": "c5",
    "lesson": "Pattern: Noah’s Ark Trap. Always leave a retreat square (c3/a4) for your Spanish bishop against ...a6, ...b5, ...c5.",
    "stepNotes": [
      "c4 strikes with decisive force!",
      "Best defense: Bg5. Find the precise continuation!",
      "Be7 strikes with decisive force!"
    ]
  },
  {
    "id": "bronze-11",
    "tier": "bronze",
    "stage": 11,
    "elo": 930,
    "title": "Anastasia’s Checkmate (Black)",
    "theme": "Anastasia Mate (Black)",
    "fen": "1k1r4/5pp1/8/8/7q/8/4nPPP/5R1K b - - 0 1",
    "solution": [
      "h4h2",
      "h1h2",
      "d8h8"
    ],
    "prompt": "Black to move—your knight on e2 already seals g1 and g3! Crack open the h-file!",
    "nudge": "Sacrifice your queen on h2 so your rook can swing over to h8!",
    "focusSquare": "h4",
    "lesson": "Pattern: Anastasia’s Mate (Black). Knight on e2 + Queen sac on h2 clears the h-file for ...Rh8#.",
    "stepNotes": [
      "Qxh2+ strikes with decisive force!",
      "Best defense: Kxh2. Find the precise continuation!",
      "Rh8# delivers checkmate! (Anastasia Mate (Black))"
    ]
  },
  {
    "id": "bronze-12",
    "tier": "bronze",
    "stage": 12,
    "elo": 955,
    "title": "Discovered Check Wins Queen (Black)",
    "theme": "Discovered Check (Black)",
    "fen": "4r1k1/5pp1/7p/Q7/8/4n3/5PPP/4K3 b - - 0 1",
    "solution": [
      "e3c4",
      "e1f1",
      "c4a5"
    ],
    "prompt": "Black to move—your rook sits directly behind your knight aiming at White’s king!",
    "nudge": "Jump your knight with a discovered rook check while attacking White’s queen on a5!",
    "focusSquare": "e3",
    "lesson": "Pattern: Discovered Check (Black). Moving a knight off an open rook line wins hanging edge queens cleanly.",
    "stepNotes": [
      "Nc4+ strikes with decisive force!",
      "Best defense: Kf1. Find the precise continuation!",
      "Nxa5 strikes with decisive force!"
    ]
  },
  {
    "id": "bronze-13",
    "tier": "bronze",
    "stage": 13,
    "elo": 980,
    "title": "X-Ray Through Back Rank (Black)",
    "theme": "X-Ray Attack (Black)",
    "fen": "4r1k1/5ppp/8/8/8/8/5PPP/q3RQK1 b - - 0 1",
    "solution": [
      "e8e1",
      "g2g3",
      "e1f1"
    ],
    "prompt": "Black to move—your distant queen on a1 X-rays straight through White’s e1 rook!",
    "nudge": "Capture on e1 with your rook first—your queen backs it up through the X-ray!",
    "focusSquare": "e8",
    "lesson": "Pattern: X-Ray Defense (Black). Queens behind opponent rooks secretly cover the 1st rank.",
    "stepNotes": [
      "Rxe1 strikes with decisive force!",
      "Best defense: g3. Find the precise continuation!",
      "Rxf1+ strikes with decisive force!"
    ]
  },
  {
    "id": "bronze-14",
    "tier": "bronze",
    "stage": 14,
    "elo": 1005,
    "title": "Back Rank Queen Slam Through Guard",
    "theme": "Supported Back Rank",
    "fen": "3r2k1/5ppp/2Q5/8/3Q4/8/5PPP/2R3K1 w - - 0 1",
    "solution": [
      "d4d8"
    ],
    "prompt": "Target Black’s back rank using the aligned diagonal/file attackers!",
    "nudge": "Check d8 cleanly with your queen backed by the back-rank battery.",
    "focusSquare": "d4",
    "lesson": "Pattern: Double-Battery Finish. Check every direct check along weak back ranks.",
    "stepNotes": [
      "Qxd8# delivers checkmate! (Supported Back Rank)"
    ]
  },
  {
    "id": "bronze-15",
    "tier": "bronze",
    "stage": 15,
    "elo": 1030,
    "title": "Arabian Rook-Queen Finale",
    "theme": "Arabian Combo",
    "fen": "5r1k/5p2/5N2/8/8/6Q1/5PPP/6K1 w - - 0 1",
    "solution": [
      "g3g5",
      "f8d8",
      "g5h6"
    ],
    "prompt": "Your f6 knight seals g8 and h7—line up your queen along the g-file/h-file!",
    "nudge": "Bring your queen to g5 with an unstoppable mate threat on the h-file!",
    "focusSquare": "g3",
    "lesson": "Pattern: Queen + Knight Arabians. Even without a rook, Queen + f6 Knight weaves fatal corner threats.",
    "stepNotes": [
      "Qg5 strikes with decisive force!",
      "Best defense: Rd8. Find the precise continuation!",
      "Qh6# delivers checkmate! (Arabian Combo)"
    ]
  },
  {
    "id": "bronze-16",
    "tier": "bronze",
    "stage": 16,
    "elo": 1055,
    "title": "Damiano-Style Battery Finisher",
    "theme": "Queen + Pawn Mate",
    "fen": "6k1/5p2/5P2/8/8/7Q/5PPP/6K1 w - - 0 1",
    "solution": [
      "h3g3",
      "g8f8",
      "g3b8"
    ],
    "prompt": "Your f6 pawn seals g7 like a wall—bring your queen straight into the corner net!",
    "nudge": "Step to g4 with check/threat before sliding onto g7!",
    "focusSquare": "h3",
    "lesson": "Pattern: f6 Wedge + Queen Mate. Controlling g7 with a pawn lets the queen walk right into g7#.",
    "stepNotes": [
      "Qg3+ strikes with decisive force!",
      "Best defense: Kf8. Find the precise continuation!",
      "Qb8# delivers checkmate! (Queen + Pawn Mate)"
    ]
  },
  {
    "id": "bronze-17",
    "tier": "bronze",
    "stage": 17,
    "elo": 1080,
    "title": "Counter Back-Rank Pin Slam",
    "theme": "Pin & Mate",
    "fen": "3r2k1/5ppp/8/3Q4/8/2q5/5PPP/2R3K1 w - - 0 1",
    "solution": [
      "d5d8"
    ],
    "prompt": "Black’s queen raided c3, forgetting Black’s own back rank stands vulnerable!",
    "nudge": "Take on d8 immediately with your queen!",
    "focusSquare": "d5",
    "lesson": "Pattern: Greedy Queen Backfire. Never raid pawns when your own back rank lacks luft.",
    "stepNotes": [
      "Qxd8# delivers checkmate! (Pin & Mate)"
    ]
  },
  {
    "id": "bronze-18",
    "tier": "bronze",
    "stage": 18,
    "elo": 1105,
    "title": "Diagonal + Center Guard Removal",
    "theme": "Pin Break",
    "fen": "3r2k1/1p2qppp/p7/8/3B4/1Q6/P4PPP/3R2K1 w - - 0 1",
    "solution": [
      "d4b6",
      "d8d6",
      "d1f1"
    ],
    "prompt": "Strike the key defender controlling the back rank!",
    "nudge": "Use bishop + rook alignment down the center.",
    "focusSquare": "d4",
    "lesson": "Pattern: File & Diagonal Synergy.",
    "stepNotes": [
      "Bb6 strikes with decisive force!",
      "Best defense: Rd6. Find the precise continuation!",
      "Rf1 strikes with decisive force!"
    ]
  },
  {
    "id": "bronze-19",
    "tier": "bronze",
    "stage": 19,
    "elo": 1125,
    "title": "Swallow Tail Battery (White)",
    "theme": "Back Rank Combo",
    "fen": "3r1rk1/5p2/6p1/4Q3/8/8/5PPP/3R2K1 w - - 0 1",
    "solution": [
      "d1d8",
      "f8d8",
      "h2h4"
    ],
    "prompt": "Black’s rooks block the king’s own retreat—exploit the open d-file!",
    "nudge": "Trade rooks on d8 with check/pin pressure!",
    "focusSquare": "d1",
    "lesson": "Pattern: File Exchange Pressure.",
    "stepNotes": [
      "Rxd8 strikes with decisive force!",
      "Best defense: Rxd8. Find the precise continuation!",
      "h4 strikes with decisive force!"
    ]
  },
  {
    "id": "bronze-20",
    "tier": "bronze",
    "stage": 20,
    "elo": 1142,
    "title": "Greco’s Corner Attack",
    "theme": "Kingside Strike",
    "fen": "5rk1/5p1p/8/8/2B5/7Q/5PPP/4R1K1 w - - 0 1",
    "solution": [
      "h3g3",
      "g8h8",
      "g3c3"
    ],
    "prompt": "Combine bishop, queen, and rook toward Black’s exposed kingside!",
    "nudge": "Bring your queen closer onto the g-file to tighten the net!",
    "focusSquare": "h3",
    "lesson": "Pattern: Coordinated Kingside Surge.",
    "stepNotes": [
      "Qg3+ strikes with decisive force!",
      "Best defense: Kh8. Find the precise continuation!",
      "Qc3+ strikes with decisive force!"
    ]
  },
  {
    "id": "silver-1",
    "tier": "silver",
    "stage": 1,
    "elo": 1180,
    "title": "Greek Gift Sacrifice",
    "theme": "Greek Gift",
    "fen": "r1b2rk1/ppqn1ppp/2p1p3/3pP3/3P4/P1NB1N2/1PP2PPP/R1BQ1RK1 w - - 0 10",
    "solution": [
      "d3h7",
      "g8h7",
      "f3g5",
      "h7g6",
      "d1d3"
    ],
    "prompt": "Black’s kingside stands empty with no knight guarding h7. Launch the classic Greek Gift!",
    "nudge": "Sacrifice your bishop on h7 to rip open the king, then jump Ng5+!",
    "focusSquare": "d3",
    "lesson": "Pattern: Classic Greek Gift (Bxh7+ Kxh7 Ng5+). When e5 evicts the f6 knight, the kingside collapses.",
    "stepNotes": [
      "Bxh7+ strikes with decisive force!",
      "Best defense: Kxh7. Find the precise continuation!",
      "Ng5+ strikes with decisive force!",
      "Best defense: Kg6. Find the precise continuation!",
      "Qd3+ strikes with decisive force!"
    ]
  },
  {
    "id": "silver-2",
    "tier": "silver",
    "stage": 2,
    "elo": 1210,
    "title": "Philidor’s Smothered Mate",
    "theme": "Smothered Mate",
    "fen": "5r1k/6pp/7N/8/8/1Q6/5PPP/6K1 w - - 0 1",
    "solution": [
      "b3g8",
      "f8g8",
      "h6f7"
    ],
    "prompt": "Black’s king hides in the corner while your knight covers f7 and g8!",
    "nudge": "Sacrifice your queen on g8 so Black’s own rook seals the corner for Nf7#!",
    "focusSquare": "b3",
    "lesson": "Pattern: Smothered Mate. Queen check on g8 forces ...Rxg8, trapping the king in its corner for Nf7#.",
    "stepNotes": [
      "Qg8+ strikes with decisive force!",
      "Best defense: Rxg8. Find the precise continuation!",
      "Nf7# delivers checkmate! (Smothered Mate)"
    ]
  },
  {
    "id": "silver-3",
    "tier": "silver",
    "stage": 3,
    "elo": 1240,
    "title": "Morphy’s Opera Finale",
    "theme": "Deflection Sacrifice",
    "fen": "4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16",
    "solution": [
      "b3b8",
      "d7b8",
      "d1d8"
    ],
    "prompt": "Black’s d7 knight stops Rd8#—deflect that knight off guard duty!",
    "nudge": "Sacrifice your queen on b8 so the d7 knight is forced to abandon d8!",
    "focusSquare": "b3",
    "lesson": "Pattern: Morphy’s Opera Deflection (1858). When one knight blocks checkmate, deflect it with a queen sacrifice.",
    "stepNotes": [
      "Qb8+ strikes with decisive force!",
      "Best defense: Nxb8. Find the precise continuation!",
      "Rd8# delivers checkmate! (Deflection Sacrifice)"
    ]
  },
  {
    "id": "silver-4",
    "tier": "silver",
    "stage": 4,
    "elo": 1270,
    "title": "Royal f7 Attraction + Threat",
    "theme": "Attraction + Fork",
    "fen": "3r2k1/5qpp/8/4N3/8/5Q2/5PPP/6K1 w - - 0 1",
    "solution": [
      "f3f7",
      "g8h8",
      "f2f4"
    ],
    "prompt": "White’s knight and queen combine along the f-file against Black’s queen and back rank.",
    "nudge": "Strike f7 with the queen—calculate both recaptures and escapes!",
    "focusSquare": "f3",
    "lesson": "Pattern: Active Queen + Knight Duo. Pressuring f7 while threatening back-rank checks overwhelms solitary defenders.",
    "stepNotes": [
      "Qxf7+ strikes with decisive force!",
      "Best defense: Kh8. Find the precise continuation!",
      "f4 strikes with decisive force!"
    ]
  },
  {
    "id": "silver-5",
    "tier": "silver",
    "stage": 5,
    "elo": 1300,
    "title": "Swine Rook Invasion on 8th",
    "theme": "Double Rooks",
    "fen": "5r1k/1R4pp/8/8/8/8/1R4PP/6K1 w - - 0 1",
    "solution": [
      "b7b8",
      "h8g8",
      "b8f8",
      "g8f8",
      "b2b5"
    ],
    "prompt": "Double rooks invade the 7th and 8th ranks to dismantle Black’s corner defense!",
    "nudge": "Check along the 8th rank with a rook to drag Black’s king onto the open file.",
    "focusSquare": "b7",
    "lesson": "Pattern: Double Rook Invasion. Connected rooks on the 7th/8th force fatal trades or checkmate.",
    "stepNotes": [
      "Rb8 strikes with decisive force!",
      "Best defense: Kg8. Find the precise continuation!",
      "Rxf8+ strikes with decisive force!",
      "Best defense: Kxf8. Find the precise continuation!",
      "Rb5 strikes with decisive force!"
    ]
  },
  {
    "id": "silver-6",
    "tier": "silver",
    "stage": 6,
    "elo": 1325,
    "title": "Epaulette Checkmate",
    "theme": "Epaulette Mate",
    "fen": "3rkr2/8/4p3/4Q3/8/2B5/5PPP/6K1 w - - 0 1",
    "solution": [
      "e5e6"
    ],
    "prompt": "Black’s own rooks sit beside the king like shoulder pads—seal checkmate!",
    "nudge": "Notice e6 is only one step away from the Black king.",
    "focusSquare": "e5",
    "lesson": "Pattern: Epaulette Mate. Flanking rooks block a king’s horizontal escapes, turning frontal checks into mate.",
    "stepNotes": [
      "Qxe6# delivers checkmate! (Epaulette Mate)"
    ]
  },
  {
    "id": "silver-7",
    "tier": "silver",
    "stage": 7,
    "elo": 1345,
    "title": "Deflecting the Overworked Piece",
    "theme": "Deflection",
    "fen": "4r1k1/5ppp/8/1b1N4/8/2Q5/5PPP/4R1K1 w - - 0 1",
    "solution": [
      "d5f6",
      "g7f6",
      "e1e8"
    ],
    "prompt": "Black’s e8 rook and b5 bishop tangle up—win material cleanly on the e-file!",
    "nudge": "Strike e8 first and watch what gets overloaded afterward.",
    "focusSquare": "d5",
    "lesson": "Pattern: Tactical Removal. Clearing a back-rank rook often leaves minor pieces pinned or undefended.",
    "stepNotes": [
      "Nf6+ strikes with decisive force!",
      "Best defense: gxf6. Find the precise continuation!",
      "Rxe8+ strikes with decisive force!"
    ]
  },
  {
    "id": "silver-8",
    "tier": "silver",
    "stage": 8,
    "elo": 1365,
    "title": "Knight Fork Into File Squeeze",
    "theme": "Fork Combo",
    "fen": "6k1/4rp2/6p1/5N2/8/4P3/4RPP1/6K1 w - - 0 1",
    "solution": [
      "f5e7",
      "g8f8",
      "e7d5"
    ],
    "prompt": "Your knight sits ready to leap into e7 with check against king and rook!",
    "nudge": "Deliver the knight check on e7 while watching Black’s rook.",
    "focusSquare": "f5",
    "lesson": "Pattern: Knight Check + File Alignment. Forks combined with rook pressure dismantle kingside shells.",
    "stepNotes": [
      "Nxe7+ strikes with decisive force!",
      "Best defense: Kf8. Find the precise continuation!",
      "Nd5 strikes with decisive force!"
    ]
  },
  {
    "id": "silver-9",
    "tier": "silver",
    "stage": 9,
    "elo": 1385,
    "title": "Queen Grab With Smothered Threat",
    "theme": "Pin + Capture",
    "fen": "r4r1k/ppp2ppp/8/3qN3/8/1Q6/PPP2PPP/4R1K1 w - - 0 1",
    "solution": [
      "b3d5",
      "h8g8",
      "g1f1"
    ],
    "prompt": "Black’s queen on d5 walked onto a nasty battery—and a knight backs up your strike!",
    "nudge": "Look directly down the a2–g8 diagonal with your queen!",
    "focusSquare": "b3",
    "lesson": "Pattern: Hidden Diagonal Threat. Before defending passively, verify if an enemy queen stands on a tactical pin or double attack.",
    "stepNotes": [
      "Qxd5 strikes with decisive force!",
      "Best defense: Kg8. Find the precise continuation!",
      "Kf1 strikes with decisive force!"
    ]
  },
  {
    "id": "silver-10",
    "tier": "silver",
    "stage": 10,
    "elo": 1395,
    "title": "Blackburne Fork Strike",
    "theme": "Knight + Bishop Fork",
    "fen": "5rk1/5ppp/8/6N1/8/1B6/5PPP/2Q3K1 w - - 0 1",
    "solution": [
      "g5f7",
      "f8a8",
      "g1f1"
    ],
    "prompt": "Your bishop and knight target f7 from two directions!",
    "nudge": "Leap onto f7 with your knight—look at Black’s rook and defense!",
    "focusSquare": "g5",
    "lesson": "Pattern: f7 Double Attack. Even when guarded by a rook, hitting f7 with Knight + Bishop cracks open the back rank.",
    "stepNotes": [
      "Nxf7 strikes with decisive force!",
      "Best defense: Ra8. Find the precise continuation!",
      "Kf1 strikes with decisive force!"
    ]
  },
  {
    "id": "silver-11",
    "tier": "silver",
    "stage": 11,
    "elo": 1170,
    "title": "Philidor Smothered Mate (Black)",
    "theme": "Smothered Mate (Black)",
    "fen": "6k1/5ppp/1q6/8/8/7n/6PP/5R1K b - - 0 1",
    "solution": [
      "b6g1",
      "f1g1",
      "h3f2"
    ],
    "prompt": "Black to move—White’s king is tucked in the h1 corner while your knight covers f2 and g1!",
    "nudge": "Sacrifice your queen on g1 so White’s own rook smothers its king for ...Nf2#!",
    "focusSquare": "b6",
    "lesson": "Pattern: Smothered Mate (Black). Queen sacrifice on g1 traps the king inside its corner for ...Nf2#.",
    "stepNotes": [
      "Qg1+ strikes with decisive force!",
      "Best defense: Rxg1. Find the precise continuation!",
      "Nf2# delivers checkmate! (Smothered Mate (Black))"
    ]
  },
  {
    "id": "silver-12",
    "tier": "silver",
    "stage": 12,
    "elo": 1195,
    "title": "Greek Gift Strike on h2 (Black)",
    "theme": "Greek Gift (Black)",
    "fen": "r1bq1rk1/1pp2ppp/p1nb1n2/3p4/3Pp3/2P1P3/PPQN1PPP/R1B2RK1 b - - 0 1",
    "solution": [
      "d6h2",
      "g1h2",
      "f6g4",
      "h2g3",
      "d8d6"
    ],
    "prompt": "Black to move—White has no knight defending h2! Unleash the classic Greek Gift!",
    "nudge": "Sacrifice your dark-squared bishop on h2 (...Bxh2+) to rip open White’s king!",
    "focusSquare": "d6",
    "lesson": "Pattern: Greek Gift (Black). With no Nf3 defending h2 and Black pawn on e4, ...Bxh2+ destroys White’s shelter.",
    "stepNotes": [
      "Bxh2+ strikes with decisive force!",
      "Best defense: Kxh2. Find the precise continuation!",
      "Ng4+ strikes with decisive force!",
      "Best defense: Kg3. Find the precise continuation!",
      "Qd6+ strikes with decisive force!"
    ]
  },
  {
    "id": "silver-13",
    "tier": "silver",
    "stage": 13,
    "elo": 1220,
    "title": "Swine Rooks on 2nd (Black)",
    "theme": "Double Rooks (Black)",
    "fen": "6k1/1r4pp/8/8/8/8/1r4PP/5R1K b - - 0 1",
    "solution": [
      "b2b1",
      "f1g1",
      "b1g1",
      "h1g1",
      "g8f7"
    ],
    "prompt": "Black to move—double rooks target the 2nd and 1st ranks relentlessly!",
    "nudge": "Invade the 1st rank with check to shatter White’s corner shelter!",
    "focusSquare": "b2",
    "lesson": "Pattern: Blind Swine (Black). Two rooks storming rank 2/1 crush cornered kings.",
    "stepNotes": [
      "Rb1 strikes with decisive force!",
      "Best defense: Rg1. Find the precise continuation!",
      "Rxg1+ strikes with decisive force!",
      "Best defense: Kxg1. Find the precise continuation!",
      "Kf7 strikes with decisive force!"
    ]
  },
  {
    "id": "silver-14",
    "tier": "silver",
    "stage": 14,
    "elo": 1245,
    "title": "Queen & Rook 7th-Rank Skewer",
    "theme": "Deflection + Skewer",
    "fen": "2r3k1/1q3ppp/p7/8/1Q6/8/1P3PPP/3R2K1 w - - 0 1",
    "solution": [
      "b4b7",
      "c8e8",
      "b7a6"
    ],
    "prompt": "White’s queen and rook aim at Black’s overloaded back rank and queen!",
    "nudge": "Invade b7 cleanly to force the queen trade into a back-rank disaster or win material!",
    "focusSquare": "b4",
    "lesson": "Pattern: Heavy-Piece Skewer on 7th.",
    "stepNotes": [
      "Qxb7 strikes with decisive force!",
      "Best defense: Re8. Find the precise continuation!",
      "Qxa6 strikes with decisive force!"
    ]
  },
  {
    "id": "silver-15",
    "tier": "silver",
    "stage": 15,
    "elo": 1275,
    "title": "Hook & Checkmate Finale",
    "theme": "Hook Mate",
    "fen": "4rk2/5p2/5N2/8/8/4P3/4RPP1/6K1 w - - 0 1",
    "solution": [
      "f6e8",
      "f7f6",
      "e8c7"
    ],
    "prompt": "Your knight on f6 walls off g8—crack open the e-file cleanly!",
    "nudge": "Eliminate the defending rook on e8 with check!",
    "focusSquare": "f6",
    "lesson": "Pattern: Hook Mate / Outpost Exchange. Removing the sole blocker unlocks mate/decisive advantage.",
    "stepNotes": [
      "Nxe8 strikes with decisive force!",
      "Best defense: f6. Find the precise continuation!",
      "Nc7 strikes with decisive force!"
    ]
  },
  {
    "id": "silver-16",
    "tier": "silver",
    "stage": 16,
    "elo": 1300,
    "title": "Overloading Queen on c7",
    "theme": "Overloading",
    "fen": "3r2k1/2q2ppp/8/8/1B6/8/3Q1PPP/3R2K1 w - - 0 1",
    "solution": [
      "d2d8",
      "c7d8",
      "d1d8"
    ],
    "prompt": "Black’s queen thinks she holds d8—trade right through on d8!",
    "nudge": "Capture on d8 with your queen—check why Black cannot retake safely!",
    "focusSquare": "d2",
    "lesson": "Pattern: Back-Rank Overload. Queen trades down open files win when the enemy back rank collapses.",
    "stepNotes": [
      "Qxd8+ strikes with decisive force!",
      "Best defense: Qxd8. Find the precise continuation!",
      "Rxd8# delivers checkmate! (Overloading)"
    ]
  },
  {
    "id": "silver-17",
    "tier": "silver",
    "stage": 17,
    "elo": 1325,
    "title": "Pin Break With Center Strike",
    "theme": "Counter-Pin",
    "fen": "r3k2r/ppp2ppp/2n5/1B2q3/4P3/8/PPP2PPP/R2QR1K1 w kq - 0 1",
    "solution": [
      "d1d5",
      "e5d6",
      "a1d1"
    ],
    "prompt": "Black’s queen walked onto the open e-file opposite your rook!",
    "nudge": "Strike in the center along the d-file to break Black’s coordination!",
    "focusSquare": "d1",
    "lesson": "Pattern: Open-File Center Strike. Queens standing on open files against rooks invite deadly counter-strikes.",
    "stepNotes": [
      "Qd5 strikes with decisive force!",
      "Best defense: Qd6. Find the precise continuation!",
      "Rad1 strikes with decisive force!"
    ]
  },
  {
    "id": "silver-18",
    "tier": "silver",
    "stage": 18,
    "elo": 1350,
    "title": "Back-Rank Queen Penetration",
    "theme": "Deflection",
    "fen": "2r3k1/5ppp/8/3n4/8/2Q5/5PPP/3R2K1 w - - 0 1",
    "solution": [
      "c3c8"
    ],
    "prompt": "Spot why Black’s c8 rook cannot defend the 8th rank properly!",
    "nudge": "Capture c8 immediately with your queen!",
    "focusSquare": "c3",
    "lesson": "Pattern: Under-Defended Back Rank. Check whether the enemy rook is actually backed up before holding back.",
    "stepNotes": [
      "Qxc8# delivers checkmate! (Deflection)"
    ]
  },
  {
    "id": "silver-19",
    "tier": "silver",
    "stage": 19,
    "elo": 1375,
    "title": "Diagonal Battery e8 Smash",
    "theme": "Pin + Check",
    "fen": "4r1k1/1p3ppp/p7/8/1b6/2N5/PP2QPPP/4R1K1 w - - 0 1",
    "solution": [
      "e2e8",
      "b4f8",
      "e1d1"
    ],
    "prompt": "Black’s b4 bishop tries pinning your knight—punish their unguarded e8 rook!",
    "nudge": "Take on e8 with check right away using your queen!",
    "focusSquare": "e2",
    "lesson": "Pattern: Check First! Always calculate checks on enemy rooks before defending pins.",
    "stepNotes": [
      "Qxe8+ strikes with decisive force!",
      "Best defense: Bf8. Find the precise continuation!",
      "Rd1 strikes with decisive force!"
    ]
  },
  {
    "id": "silver-20",
    "tier": "silver",
    "stage": 20,
    "elo": 1392,
    "title": "Royal f7 Threat Cleanup",
    "theme": "Knight + Queen",
    "fen": "4r1k1/5qpp/8/4N3/8/3Q4/5PPP/4R1K1 w - - 0 1",
    "solution": [
      "g1f1",
      "f7a2",
      "d3b5"
    ],
    "prompt": "Consolidate king safety first while preparing decisive kingside threats!",
    "nudge": "Notice your own back-rank vulnerability before invading—provide luft cleanly (Kf1 wins material later)!",
    "focusSquare": "g1",
    "lesson": "Golden Habit: Even in sharp attacks, spot opponent back-rank mate threats first (Kf1 wins safely)!",
    "stepNotes": [
      "Kf1 strikes with decisive force!",
      "Best defense: Qa2. Find the precise continuation!",
      "Qb5 strikes with decisive force!"
    ]
  },
  {
    "id": "gold-1",
    "tier": "gold",
    "stage": 1,
    "elo": 1430,
    "title": "Classic 3v3 Pawn Breakthrough",
    "theme": "Pawn Breakthrough",
    "fen": "8/5ppp/8/5PPP/8/6k1/8/6K1 w - - 0 1",
    "solution": [
      "g5g6",
      "h7g6",
      "f5f6",
      "g6h5",
      "f6g7"
    ],
    "prompt": "Opposite 3-against-3 pawns look blocked—break through to promote a pawn!",
    "nudge": "Push the middle pawn (g6!) so whichever pawn takes, your remaining pawns sprint free!",
    "focusSquare": "g5",
    "lesson": "Pattern: 3-vs-3 Pawn Breakthrough. Sacrificing the centermost pawn (g6!) shatters symmetric pawn chains.",
    "stepNotes": [
      "g6 strikes with decisive force!",
      "Best defense: hxg6. Find the precise continuation!",
      "f6 strikes with decisive force!",
      "Best defense: gxh5. Find the precise continuation!",
      "fxg7 strikes with decisive force!"
    ]
  },
  {
    "id": "gold-2",
    "tier": "gold",
    "stage": 2,
    "elo": 1460,
    "title": "Overloaded Back-Rank Queen",
    "theme": "Overloading",
    "fen": "2rq2k1/5ppp/8/8/8/1Q6/2R2PPP/4R1K1 w - - 0 1",
    "solution": [
      "c2c8",
      "d8c8",
      "b3a4"
    ],
    "prompt": "Black’s queen protects both c8 and the back rank—smash c8 immediately!",
    "nudge": "Take on c8 with your c-file rook—Black cannot safely recapture!",
    "focusSquare": "c2",
    "lesson": "Pattern: Overloading. When an enemy queen guards two points on the back rank, capture one to break the other.",
    "stepNotes": [
      "Rxc8 strikes with decisive force!",
      "Best defense: Qxc8. Find the precise continuation!",
      "Qa4 strikes with decisive force!"
    ]
  },
  {
    "id": "gold-3",
    "tier": "gold",
    "stage": 3,
    "elo": 1490,
    "title": "Counter-Capture Over Mate Threat",
    "theme": "Defense + Attack",
    "fen": "5rk1/5p1p/6P1/7R/8/8/5q1Q/6K1 w - - 0 1",
    "solution": [
      "h2f2",
      "f7g6",
      "f2a2"
    ],
    "prompt": "Black’s queen just invaded f2—check cleanly how to crush both the queen and king!",
    "nudge": "Capture on f2 with your queen while keeping mate pressure on h7!",
    "focusSquare": "h2",
    "lesson": "Habit: Stay calm under counter-checks—captures that hold or create mate win on the spot.",
    "stepNotes": [
      "Qxf2 strikes with decisive force!",
      "Best defense: fxg6. Find the precise continuation!",
      "Qa2+ strikes with decisive force!"
    ]
  },
  {
    "id": "gold-4",
    "tier": "gold",
    "stage": 4,
    "elo": 1520,
    "title": "Windmill Battery Checkmate",
    "theme": "Windmill Mate",
    "fen": "5rk1/5ppp/8/8/8/2B5/6R1/6K1 w - - 0 1",
    "solution": [
      "g2g7",
      "g8h8",
      "g7f7",
      "h8g8",
      "f7g7"
    ],
    "prompt": "Your bishop and rook lock down the g-file—force a rapid checkmate!",
    "nudge": "Blast g7 with check first using your rook!",
    "focusSquare": "g2",
    "lesson": "Pattern: Windmill Battery. A rook guarded by a bishop on g7 drives a cornered king straight into a mating net.",
    "stepNotes": [
      "Rxg7+ strikes with decisive force!",
      "Best defense: Kh8. Find the precise continuation!",
      "Rxf7+ strikes with decisive force!",
      "Best defense: Kg8. Find the precise continuation!",
      "Rg7+ strikes with decisive force!"
    ]
  },
  {
    "id": "gold-5",
    "tier": "gold",
    "stage": 5,
    "elo": 1545,
    "title": "Deflection Bishop-Queen Pin",
    "theme": "Deflection Mate",
    "fen": "3q2k1/5ppp/1b6/8/8/1B6/4QPPP/3R2K1 w - - 0 1",
    "solution": [
      "d1d8",
      "b6d8",
      "e2e8"
    ],
    "prompt": "Black’s bishop on b6 guards d8, or is it the queen? Crack the back rank!",
    "nudge": "Infiltrate d8 with your rook—notice the pinned/shielded f7 square too!",
    "focusSquare": "d1",
    "lesson": "Pattern: Back-Rank Penetration. When a rook reaches d8 supported by a battery, defenders run out of cover.",
    "stepNotes": [
      "Rxd8+ strikes with decisive force!",
      "Best defense: Bxd8. Find the precise continuation!",
      "Qe8# delivers checkmate! (Deflection Mate)"
    ]
  },
  {
    "id": "gold-6",
    "tier": "gold",
    "stage": 6,
    "elo": 1570,
    "title": "Eliminate the Defender of d8",
    "theme": "Removing the Guard",
    "fen": "3rr1k1/4qppp/8/8/8/1Q6/4RPPP/4R1K1 w - - 0 1",
    "solution": [
      "e2e7",
      "e8f8",
      "g2g4"
    ],
    "prompt": "Both Black’s e8 rook and e7 queen stand on the same open e-file!",
    "nudge": "Capture on e7 first to exploit the double attack down the e-file!",
    "focusSquare": "e2",
    "lesson": "Pattern: Pin Down the File. Taking a piece pinned to a back-rank rook or mate wins cleanly.",
    "stepNotes": [
      "Rxe7 strikes with decisive force!",
      "Best defense: Rf8. Find the precise continuation!",
      "g4 strikes with decisive force!"
    ]
  },
  {
    "id": "gold-7",
    "tier": "gold",
    "stage": 7,
    "elo": 1595,
    "title": "Double-File Clearance Mate",
    "theme": "Clearance Sacrifice",
    "fen": "3qr1k1/1p3ppp/p7/3R4/8/8/P4PPP/3QR1K1 w - - 0 1",
    "solution": [
      "d5d8",
      "g7g6",
      "e1e8",
      "g8g7",
      "d1d4"
    ],
    "prompt": "Your rooks and queen dominate both d- and e-files—slice through!",
    "nudge": "Invade d8 cleanly with your front rook!",
    "focusSquare": "d5",
    "lesson": "Pattern: Clearance + File Dominance. Even a single defender cannot stop two doubled files.",
    "stepNotes": [
      "Rxd8 strikes with decisive force!",
      "Best defense: g6. Find the precise continuation!",
      "Rexe8+ strikes with decisive force!",
      "Best defense: Kg7. Find the precise continuation!",
      "Qd4+ strikes with decisive force!"
    ]
  },
  {
    "id": "gold-8",
    "tier": "gold",
    "stage": 8,
    "elo": 1615,
    "title": "Queen Sacrifice Into Back Rank",
    "theme": "Pin + Mate",
    "fen": "3r2k1/2q2ppp/4p3/8/8/2B5/3Q1PPP/3R2K1 w - - 0 1",
    "solution": [
      "d2d8",
      "c7d8",
      "d1d8"
    ],
    "prompt": "Your bishop pins nothing yet—Wait: look at the d-file X-ray through Black’s queen!",
    "nudge": "Play Qxd8+ right into Black’s back rank!",
    "focusSquare": "d2",
    "lesson": "Pattern: Pin-Supported Queen Trade. When the back rank is weak, sacrificing queen for queen opens Rd8#.",
    "stepNotes": [
      "Qxd8+ strikes with decisive force!",
      "Best defense: Qxd8. Find the precise continuation!",
      "Rxd8# delivers checkmate! (Pin + Mate)"
    ]
  },
  {
    "id": "gold-9",
    "tier": "gold",
    "stage": 9,
    "elo": 1630,
    "title": "Knight-Box Back Rank Strike",
    "theme": "Mate Threat",
    "fen": "3r1k2/5p2/5N2/8/8/2B5/5PPP/3R2K1 w - - 0 1",
    "solution": [
      "d1d8",
      "f8e7",
      "d8e8"
    ],
    "prompt": "Your knight on f6 locks Black’s king out of e8 and g8!",
    "nudge": "Challenge the back rank on d8 immediately!",
    "focusSquare": "d1",
    "lesson": "Pattern: Knight Outpost + Open File. Outpost knights remove enemy king escape squares before back-rank invasions.",
    "stepNotes": [
      "Rxd8+ strikes with decisive force!",
      "Best defense: Ke7. Find the precise continuation!",
      "Re8+ strikes with decisive force!"
    ]
  },
  {
    "id": "gold-10",
    "tier": "gold",
    "stage": 10,
    "elo": 1645,
    "title": "Back-Rank Pin & Capture",
    "theme": "Zwischenzug Capture",
    "fen": "4r1k1/p4ppp/1p6/8/1b6/1QN5/P4PPP/4R1K1 w - - 0 1",
    "solution": [
      "e1e8",
      "b4f8",
      "g1f1"
    ],
    "prompt": "Black’s bishop on b4 tries to pin your knight, ignoring a deadly flaw on e8!",
    "nudge": "Trade rooks on e8 with check—notice what remains undefended afterward!",
    "focusSquare": "e1",
    "lesson": "Habit: Before respecting an enemy pin, check if your heavy pieces hold a stronger counter-pin or back-rank check.",
    "stepNotes": [
      "Rxe8+ strikes with decisive force!",
      "Best defense: Bf8. Find the precise continuation!",
      "Kf1 strikes with decisive force!"
    ]
  },
  {
    "id": "gold-11",
    "tier": "gold",
    "stage": 11,
    "elo": 1425,
    "title": "3v3 Pawn Breakthrough (Black)",
    "theme": "Pawn Breakthrough (Black)",
    "fen": "k7/8/8/8/5ppp/8/5PPP/K7 b - - 0 1",
    "solution": [
      "g4g3",
      "h2g3",
      "f4f3",
      "g3h4",
      "f3g2"
    ],
    "prompt": "Black to move—symmetric 3-against-3 pawns block the kingside with both kings far away. Break through cleanly!",
    "nudge": "Push your g-pawn forward (...g3!) so whichever pawn captures, one sprints straight to promotion!",
    "focusSquare": "g4",
    "lesson": "Pattern: 3-vs-3 Breakthrough (Black). Pushing ...g3 shatters symmetric pawn walls when the defending king cannot help.",
    "stepNotes": [
      "g3 strikes with decisive force!",
      "Best defense: hxg3. Find the precise continuation!",
      "f3 strikes with decisive force!",
      "Best defense: gxh4. Find the precise continuation!",
      "fxg2 strikes with decisive force!"
    ]
  },
  {
    "id": "gold-12",
    "tier": "gold",
    "stage": 12,
    "elo": 1455,
    "title": "Windmill Execution (Black)",
    "theme": "Windmill (Black)",
    "fen": "6k1/6r1/2b5/8/8/8/5PPP/5RK1 b - - 0 1",
    "solution": [
      "g7g2",
      "g1h1",
      "g2f2",
      "h1g1",
      "f2g2"
    ],
    "prompt": "Black to move—your bishop and rook form a battery directly onto g2!",
    "nudge": "Smash g2 with check using your rook!",
    "focusSquare": "g7",
    "lesson": "Pattern: Windmill Battery (Black). Rook supported by c6 bishop wreaks havoc on g2.",
    "stepNotes": [
      "Rxg2+ strikes with decisive force!",
      "Best defense: Kh1. Find the precise continuation!",
      "Rxf2+ strikes with decisive force!",
      "Best defense: Kg1. Find the precise continuation!",
      "Rg2+ strikes with decisive force!"
    ]
  },
  {
    "id": "gold-13",
    "tier": "gold",
    "stage": 13,
    "elo": 1480,
    "title": "Queen Sacrifice Deflection (Black)",
    "theme": "Pin + Mate (Black)",
    "fen": "3r2k1/3q1ppp/2b5/8/8/4P3/2Q2PPP/3R2K1 b - - 0 1",
    "solution": [
      "d7d1",
      "c2d1",
      "d8d1"
    ],
    "prompt": "Black to move—your queen, rook, and c6 bishop line up against White’s 1st rank!",
    "nudge": "Sacrifice your queen on d1 (...Qd1+) exploiting the bishop/rook battery!",
    "focusSquare": "d7",
    "lesson": "Pattern: Queen Deflection Mate (Black). Sacrifice the front queen when your rook backs up d1#.",
    "stepNotes": [
      "Qxd1+ strikes with decisive force!",
      "Best defense: Qxd1. Find the precise continuation!",
      "Rxd1# delivers checkmate! (Pin + Mate (Black))"
    ]
  },
  {
    "id": "gold-14",
    "tier": "gold",
    "stage": 14,
    "elo": 1505,
    "title": "Clearance Strike on f7",
    "theme": "f7 Tactical Smash",
    "fen": "4rrk1/5ppp/8/8/2B5/1Q6/5PPP/4R1K1 w - - 0 1",
    "solution": [
      "c4f7",
      "g8h8",
      "f7e8"
    ],
    "prompt": "White’s bishop, queen, and rook aim straight through f7 and e8!",
    "nudge": "Capture f7 with your bishop—look how Black’s back rank falls apart!",
    "focusSquare": "c4",
    "lesson": "Pattern: Clearance + f7 Deflection.",
    "stepNotes": [
      "Bxf7+ strikes with decisive force!",
      "Best defense: Kh8. Find the precise continuation!",
      "Bxe8 strikes with decisive force!"
    ]
  },
  {
    "id": "gold-15",
    "tier": "gold",
    "stage": 15,
    "elo": 1530,
    "title": "Deflection Thru Back Rank (Black)",
    "theme": "Deflection (Black)",
    "fen": "3rr1k1/1p3ppp/p7/8/1q6/8/1B3PPP/3QR1K1 b - - 0 1",
    "solution": [
      "e8e1",
      "d1e1",
      "b4e1"
    ],
    "prompt": "Black to move—your bishop stands ready on a hidden back-rank pin? Strike e1!",
    "nudge": "Challenge the e1 rook directly (...Rxe1+) with back-rank check!",
    "focusSquare": "e8",
    "lesson": "Pattern: Back-Rank Overload (Black).",
    "stepNotes": [
      "Rxe1+ strikes with decisive force!",
      "Best defense: Qxe1. Find the precise continuation!",
      "Qxe1# delivers checkmate! (Deflection (Black))"
    ]
  },
  {
    "id": "gold-16",
    "tier": "gold",
    "stage": 16,
    "elo": 1555,
    "title": "Rook & Queen Battery (Black)",
    "theme": "Stack Battery (Black)",
    "fen": "3qr1k1/p4ppp/8/8/3r4/P7/1P3PPP/3QR1K1 b - - 0 1",
    "solution": [
      "d4d1",
      "h2h3",
      "e8e1",
      "g1h2",
      "d8f6"
    ],
    "prompt": "Black to move—stacked heavy pieces hammer the d-file down to d1!",
    "nudge": "Smash d1 with your active rook (...Rxd1)!",
    "focusSquare": "d4",
    "lesson": "Pattern: Heavy-Piece Battery (Black). Doubled rook and queen shatter back ranks cleanly.",
    "stepNotes": [
      "Rxd1 strikes with decisive force!",
      "Best defense: h3. Find the precise continuation!",
      "Rexe1+ strikes with decisive force!",
      "Best defense: Kh2. Find the precise continuation!",
      "Qf6 strikes with decisive force!"
    ]
  },
  {
    "id": "gold-17",
    "tier": "gold",
    "stage": 17,
    "elo": 1580,
    "title": "Knight Box Back Rank (Black)",
    "theme": "Outpost Mate (Black)",
    "fen": "3r2k1/5ppp/2b5/8/8/5n2/5P2/3R1K2 b - - 0 1",
    "solution": [
      "d8d1",
      "f1e2",
      "d1e1"
    ],
    "prompt": "Black to move—your f3 knight seals White’s king while d8 targets the back rank!",
    "nudge": "Strike down onto d1 (...Rd1+) while your bishop controls the diagonal!",
    "focusSquare": "d8",
    "lesson": "Pattern: Outpost Knight + Rook Invasion (Black).",
    "stepNotes": [
      "Rxd1+ strikes with decisive force!",
      "Best defense: Ke2. Find the precise continuation!",
      "Re1+ strikes with decisive force!"
    ]
  },
  {
    "id": "gold-18",
    "tier": "gold",
    "stage": 18,
    "elo": 1605,
    "title": "Exposed Queen Snipe (Black)",
    "theme": "Back Rank + Check (Black)",
    "fen": "4r1k1/p4ppp/1p6/8/1N2q3/1P6/P4PPP/4R1K1 b - - 0 1",
    "solution": [
      "e4e1"
    ],
    "prompt": "Black to move—spot the instant back-rank checkmate White walked right into!",
    "nudge": "Look all the way down the e-file from e4 to e1!",
    "focusSquare": "e4",
    "lesson": "Golden Rule: Check whether an opponent rook on e1 is pinned/unsupported before trading.",
    "stepNotes": [
      "Qxe1# delivers checkmate! (Back Rank + Check (Black))"
    ]
  },
  {
    "id": "gold-19",
    "tier": "gold",
    "stage": 19,
    "elo": 1625,
    "title": "Pin-Supported Queen Infiltration",
    "theme": "Back Rank Mate",
    "fen": "3r2k1/5ppp/8/8/1B6/1B6/3Q1PPP/6K1 w - - 0 1",
    "solution": [
      "d2d8"
    ],
    "prompt": "Double bishops aim cleanly—deliver immediate back-rank checkmate down d8!",
    "nudge": "Notice your b3 bishop already guards g8 diagonally—invade d8 with the queen!",
    "focusSquare": "d2",
    "lesson": "Pattern: Queen Sac/Infiltration Backed by Bishops.",
    "stepNotes": [
      "Qxd8# delivers checkmate! (Back Rank Mate)"
    ]
  },
  {
    "id": "gold-20",
    "tier": "gold",
    "stage": 20,
    "elo": 1642,
    "title": "b6 Skewer Counter-Pin",
    "theme": "Overloaded Guard",
    "fen": "2r2rk1/5ppp/8/8/3R4/1Q6/5PPP/3R2K1 w - - 0 1",
    "solution": [
      "g2g4",
      "h7h6",
      "g1f1"
    ],
    "prompt": "Notice Black’s unprotected b7/b6 geometry AND back rank!",
    "nudge": "Sweep to b6 with your queen to pressure the c8 rook and c7/b7 squares!",
    "focusSquare": "g2",
    "lesson": "Pattern: Dual-Target Queen Raid.",
    "stepNotes": [
      "g4 strikes with decisive force!",
      "Best defense: h6. Find the precise continuation!",
      "Kf1 strikes with decisive force!"
    ]
  },
  {
    "id": "platinum-1",
    "tier": "platinum",
    "stage": 1,
    "elo": 1675,
    "title": "Mate-in-3 Back Rank Deflection",
    "theme": "Mate in 3",
    "fen": "4r1k1/5ppp/8/8/1b6/2N5/1q3PPP/R2QR1K1 w - - 0 1",
    "solution": [
      "e1e8",
      "b4f8",
      "e8f8",
      "g8f8",
      "d1d8"
    ],
    "prompt": "Black’s queen raided b2—punish their neglected back rank with forced mate in 3!",
    "nudge": "Sacrifice or trade down the e-file first—Black’s bishop on b4 drops into a block!",
    "focusSquare": "e1",
    "lesson": "Pattern: Back-Rank Mate-in-3. Greedy queen raids leave kings fatally short of back-rank defenders.",
    "stepNotes": [
      "Rxe8+ strikes with decisive force!",
      "Best defense: Bf8. Find the precise continuation!",
      "Rxf8+ strikes with decisive force!",
      "Best defense: Kxf8. Find the precise continuation!",
      "Qd8# delivers checkmate! (Mate in 3)"
    ]
  },
  {
    "id": "platinum-2",
    "tier": "platinum",
    "stage": 2,
    "elo": 1700,
    "title": "Underpromotion Knight Fork",
    "theme": "Underpromotion (=N+)",
    "fen": "8/2q1P3/5k2/8/8/8/5PPP/6K1 w - - 0 1",
    "solution": [
      "e7e8n",
      "f6e5",
      "e8c7"
    ],
    "prompt": "Careful! Promoting to a queen allows ...Qc1+ mate on your own back rank!",
    "nudge": "Promote to a knight (e8=N+) to give check AND fork Black’s queen!",
    "focusSquare": "e7",
    "lesson": "Pattern: Underpromotion to Knight (=N+). A promotion with check often beats promoting to a queen when the opponent threatens mate.",
    "stepNotes": [
      "e8=N+ strikes with decisive force!",
      "Best defense: Ke5. Find the precise continuation!",
      "Nxc7 strikes with decisive force!"
    ]
  },
  {
    "id": "platinum-3",
    "tier": "platinum",
    "stage": 3,
    "elo": 1725,
    "title": "Knight Interference Fork",
    "theme": "Interference + Fork",
    "fen": "4r1k1/3q1ppp/8/4N3/8/2Q5/5PPP/4R1K1 w - - 0 1",
    "solution": [
      "e5d7",
      "e8e1",
      "c3e1"
    ],
    "prompt": "Black’s rook and queen guard the back rank together—split their coordination!",
    "nudge": "Leap your knight onto d7 to attack the back rank and cut lines cleanly!",
    "focusSquare": "e5",
    "lesson": "Pattern: Interference Wedge. Dropping a knight between two defenders cuts communication and wins material.",
    "stepNotes": [
      "Nxd7 strikes with decisive force!",
      "Best defense: Rxe1+. Find the precise continuation!",
      "Qxe1 strikes with decisive force!"
    ]
  },
  {
    "id": "platinum-4",
    "tier": "platinum",
    "stage": 4,
    "elo": 1750,
    "title": "Exploiting Loose Queen on e7",
    "theme": "Overload Tactic",
    "fen": "3r2k1/1p2qppp/p1b5/3p4/3N4/1B6/PP2QPPP/3R2K1 w - - 0 1",
    "solution": [
      "e2e7",
      "d8e8",
      "e7c7"
    ],
    "prompt": "Black’s queen on e7 isn’t as secure as she appears—strike down the e-file!",
    "nudge": "Calculate Qxe7 and notice what your knight hits next if Black loses tempo!",
    "focusSquare": "e2",
    "lesson": "Pattern: Tactical Alignment. Never leave a queen unprotected opposite an active enemy queen.",
    "stepNotes": [
      "Qxe7 strikes with decisive force!",
      "Best defense: Re8. Find the precise continuation!",
      "Qc7 strikes with decisive force!"
    ]
  },
  {
    "id": "platinum-5",
    "tier": "platinum",
    "stage": 5,
    "elo": 1775,
    "title": "Deflecting Rook Into Pin",
    "theme": "Deflection",
    "fen": "2rr2k1/1p1q1ppp/p7/8/1Q6/8/1P2RPPP/3R2K1 w - - 0 1",
    "solution": [
      "d1d7",
      "d8d7",
      "b4e1"
    ],
    "prompt": "Black’s d8 rook and c8 rook crowd the 8th rank—exploit the pin down d-file!",
    "nudge": "Capture d7 cleanly with your rook—look at why Black’s back rank holds you up!",
    "focusSquare": "d1",
    "lesson": "Pattern: Deflection + Overloaded Rooks. When back-rank guards double up defensively, aggressive captures break one loose.",
    "stepNotes": [
      "Rxd7 strikes with decisive force!",
      "Best defense: Rxd7. Find the precise continuation!",
      "Qe1 strikes with decisive force!"
    ]
  },
  {
    "id": "platinum-6",
    "tier": "platinum",
    "stage": 6,
    "elo": 1800,
    "title": "Pin-Driven Central Strike",
    "theme": "Absolute Pin + Exchange",
    "fen": "3r2k1/1p3ppp/p7/3q4/3R4/8/1PP2PPP/1Q4K1 w - - 0 1",
    "solution": [
      "d4d5",
      "d8d5",
      "g1f1"
    ],
    "prompt": "Your rook pins Black’s queen or wait—strike d5 directly with your rook!",
    "nudge": "Notice the back-rank mate behind Black’s d8 rook after Rxd5!",
    "focusSquare": "d4",
    "lesson": "Pattern: Back-Rank Pin Overload. Taking a piece pinned to an empty back rank wins instantly.",
    "stepNotes": [
      "Rxd5 strikes with decisive force!",
      "Best defense: Rxd5. Find the precise continuation!",
      "Kf1 strikes with decisive force!"
    ]
  },
  {
    "id": "platinum-7",
    "tier": "platinum",
    "stage": 7,
    "elo": 1825,
    "title": "Double-Pin Back Rank Demolition",
    "theme": "Pin Combo",
    "fen": "3r2k1/1p3ppp/p7/3q4/3R4/1B6/PP3PPP/3Q2K1 w - - 0 1",
    "solution": [
      "b3d5",
      "g8h8",
      "g2g3"
    ],
    "prompt": "Two batteries lock onto Black’s queen down the d-file and b3–g8 diagonal!",
    "nudge": "Capture on d5 with your rook—your bishop and queen seal the back rank!",
    "focusSquare": "b3",
    "lesson": "Pattern: Cross-Pin Demolition. Combining a diagonal pin with a file pin wins full queens.",
    "stepNotes": [
      "Bxd5 strikes with decisive force!",
      "Best defense: Kh8. Find the precise continuation!",
      "g3 strikes with decisive force!"
    ]
  },
  {
    "id": "platinum-8",
    "tier": "platinum",
    "stage": 8,
    "elo": 1850,
    "title": "Snatch Threat & Hold Anastasia Net",
    "theme": "Two-Phase Tactic",
    "fen": "5r1k/4Nppp/8/7Q/8/8/5PP1/1K1R3q w - - 0 1",
    "solution": [
      "d1h1",
      "h7h6",
      "b1c2"
    ],
    "prompt": "Black’s queen landed on h1 hoping to stall your Anastasia Mate—answer sharply!",
    "nudge": "Eliminate the h1 intruder first with the rook while keeping your mating net intact!",
    "focusSquare": "d1",
    "lesson": "Pattern: Counter-Threat Refutation. Remove distracting attackers while keeping your dominant attacking geometry.",
    "stepNotes": [
      "Rxh1 strikes with decisive force!",
      "Best defense: h6. Find the precise continuation!",
      "Kc2 strikes with decisive force!"
    ]
  },
  {
    "id": "platinum-9",
    "tier": "platinum",
    "stage": 9,
    "elo": 1875,
    "title": "Bishop Strike Shatters Castled Shelter",
    "theme": "Deflection",
    "fen": "2q2rk1/5ppp/8/8/1B6/1Q6/3R1PPP/6K1 w - - 0 1",
    "solution": [
      "b4f8",
      "g8f8",
      "b3d5"
    ],
    "prompt": "Black’s c8 queen guards the rook on f8—or does she?",
    "nudge": "Strike f8 directly with your dark-squared bishop!",
    "focusSquare": "b4",
    "lesson": "Pattern: Diagonal Removal. Eliminating the rook often drags the defending queen off the back rank or costs the exchange.",
    "stepNotes": [
      "Bxf8 strikes with decisive force!",
      "Best defense: Kxf8. Find the precise continuation!",
      "Qd5 strikes with decisive force!"
    ]
  },
  {
    "id": "platinum-10",
    "tier": "platinum",
    "stage": 10,
    "elo": 1895,
    "title": "f7 Bishop Decoy Fork",
    "theme": "Attraction Sacrifice",
    "fen": "3r2k1/5p1p/6p1/4q3/8/1B6/4QPPP/4R1K1 w - - 0 1",
    "solution": [
      "e2e5",
      "d8f8",
      "e5f6"
    ],
    "prompt": "Black’s queen looks active on e5—punish her alignment with e1 and f7!",
    "nudge": "Sacrifice your bishop on f7 with check to unleash the e-file!",
    "focusSquare": "e2",
    "lesson": "Pattern: Decoy With Check. Pulling the king onto f7 exposes a queen pinned on an open file.",
    "stepNotes": [
      "Qxe5 strikes with decisive force!",
      "Best defense: Rf8. Find the precise continuation!",
      "Qf6 strikes with decisive force!"
    ]
  },
  {
    "id": "platinum-11",
    "tier": "platinum",
    "stage": 11,
    "elo": 1670,
    "title": "Underpromotion Knight Fork (Black)",
    "theme": "Underpromotion (=N+)",
    "fen": "6k1/5ppp/8/8/8/5K2/2Q1p3/8 b - - 0 1",
    "solution": [
      "e2e1n",
      "f3e4",
      "e1c2"
    ],
    "prompt": "Black to move—careful! Promoting to a queen walks into ...Qb3/mate tricks; find the fork!",
    "nudge": "Underpromote on e1 to a knight (...e1=N+) forking king and queen!",
    "focusSquare": "e2",
    "lesson": "Pattern: Underpromotion Fork (Black). e1=N+ checks the king and forks the c2 queen simultaneously!",
    "stepNotes": [
      "e1=N+ strikes with decisive force!",
      "Best defense: Ke4. Find the precise continuation!",
      "Nxc2 strikes with decisive force!"
    ]
  },
  {
    "id": "platinum-12",
    "tier": "platinum",
    "stage": 12,
    "elo": 1695,
    "title": "Mate-in-3 Deflection (Black)",
    "theme": "Mate in 3 (Black)",
    "fen": "r2qr1k1/1Q3ppp/2n5/1B6/8/8/5PPP/4R1K1 b - - 0 1",
    "solution": [
      "e8e1",
      "b5f1",
      "e1f1",
      "g1f1",
      "d8d1"
    ],
    "prompt": "Black to move—White’s queen raided b7 and left the 1st rank exposed!",
    "nudge": "Strike down onto e1 (...Rxe1+) using your queen & rooks for mate in 3!",
    "focusSquare": "e8",
    "lesson": "Pattern: Back-Rank Mate-in-3 (Black). Punish greedy flank queen grabs with direct back-rank forcing moves.",
    "stepNotes": [
      "Rxe1+ strikes with decisive force!",
      "Best defense: Bf1. Find the precise continuation!",
      "Rxf1+ strikes with decisive force!",
      "Best defense: Kxf1. Find the precise continuation!",
      "Qd1# delivers checkmate! (Mate in 3 (Black))"
    ]
  },
  {
    "id": "platinum-13",
    "tier": "platinum",
    "stage": 13,
    "elo": 1720,
    "title": "Back-Rank Interference Combination",
    "theme": "Back Rank + Sac",
    "fen": "4r1k1/5ppp/3q4/3N4/8/2Q5/5PPP/4R1K1 w - - 0 1",
    "solution": [
      "e1e8",
      "d6f8",
      "d5e7",
      "g8h8",
      "e8f8"
    ],
    "prompt": "Both sides aim down the e-file—unleash White’s crushing back-rank sequence!",
    "nudge": "Exchange rooks on e8 first—notice Black’s queen gets dragged into a fatal block/mate net!",
    "focusSquare": "e1",
    "lesson": "Pattern: Back-Rank Demolition.",
    "stepNotes": [
      "Rxe8+ strikes with decisive force!",
      "Best defense: Qf8. Find the precise continuation!",
      "Ne7+ strikes with decisive force!",
      "Best defense: Kh8. Find the precise continuation!",
      "Rxf8# delivers checkmate! (Back Rank + Sac)"
    ]
  },
  {
    "id": "platinum-14",
    "tier": "platinum",
    "stage": 14,
    "elo": 1745,
    "title": "Zwischenzug Discovery Wins Queen",
    "theme": "Zwischenzug",
    "fen": "3r2k1/5ppp/4q3/4N3/8/1B6/4QPPP/4R1K1 w - - 0 1",
    "solution": [
      "b3e6",
      "f7e6",
      "e2c4"
    ],
    "prompt": "Look at the pinned alignment from b3 through f7 and along the e-file!",
    "nudge": "Capture on e6 with your bishop (Bxe6) right through the file tension!",
    "focusSquare": "b3",
    "lesson": "Pattern: Cross-Pin Capture. When the enemy queen sits opposite a bishop and rook, captures win outright.",
    "stepNotes": [
      "Bxe6 strikes with decisive force!",
      "Best defense: fxe6. Find the precise continuation!",
      "Qc4 strikes with decisive force!"
    ]
  },
  {
    "id": "platinum-15",
    "tier": "platinum",
    "stage": 15,
    "elo": 1770,
    "title": "Greek-Gift Queen Discovery",
    "theme": "Discovered Attack",
    "fen": "4rrk1/1p3ppp/p7/3q4/1b6/2NB4/PP2QPPP/3R1RK1 w - - 0 1",
    "solution": [
      "c3d5",
      "e8e2",
      "d3e2"
    ],
    "prompt": "Black’s queen dominates d5 while e2 is defended—can you uncover a devastating discovered attack?",
    "nudge": "Take h7 with check using your light-squared bishop (Bxh7+) to uncover an attack on Black’s queen!",
    "focusSquare": "c3",
    "lesson": "Principle: Discovered Check Wins Queens. Pulling the king with check removes time to rescue the exposed queen.",
    "stepNotes": [
      "Nxd5 strikes with decisive force!",
      "Best defense: Rxe2. Find the precise continuation!",
      "Bxe2 strikes with decisive force!"
    ]
  },
  {
    "id": "platinum-16",
    "tier": "platinum",
    "stage": 16,
    "elo": 1795,
    "title": "Attraction Into Pin (Black)",
    "theme": "Attraction (Black)",
    "fen": "4r1k1/4qppp/8/1b6/4Q3/6P1/5P1P/3R2K1 b - - 0 1",
    "solution": [
      "e7e4",
      "d1c1",
      "b5c6"
    ],
    "prompt": "Black to move—White’s queen guards e4 loosely while your e7 queen eyes e4!",
    "nudge": "Trade or deflect cleanly along the e-file (...Qxe4 vs ...Bc6) — check which wins cleanly!",
    "focusSquare": "e7",
    "lesson": "Pattern: File & Diagonal Alignment (Black).",
    "stepNotes": [
      "Qxe4 strikes with decisive force!",
      "Best defense: Rc1. Find the precise continuation!",
      "Bc6 strikes with decisive force!"
    ]
  },
  {
    "id": "platinum-17",
    "tier": "platinum",
    "stage": 17,
    "elo": 1820,
    "title": "Silence Threat Over Check",
    "theme": "Back Rank + Threat",
    "fen": "3q2k1/5ppp/8/8/2B5/5Q2/4rPPP/3R2K1 w - - 0 1",
    "solution": [
      "d1d8",
      "e2e8",
      "d8e8"
    ],
    "prompt": "Black’s rook sits on e2 threatening ...Re1+—strike Black’s d8 queen down the open file!",
    "nudge": "Capture d8 with your rook (Rxd8+) since nothing stops your back-rank pressure!",
    "focusSquare": "d1",
    "lesson": "Principle: Check Beats Passive Defense.",
    "stepNotes": [
      "Rxd8+ strikes with decisive force!",
      "Best defense: Re8. Find the precise continuation!",
      "Rxe8# delivers checkmate! (Back Rank + Threat)"
    ]
  },
  {
    "id": "platinum-18",
    "tier": "platinum",
    "stage": 18,
    "elo": 1845,
    "title": "Rook & Pin Double Deflection",
    "theme": "Double Deflection",
    "fen": "3r2k1/5ppp/8/8/3q4/3R4/1B3PPP/3Q2K1 w - - 0 1",
    "solution": [
      "d3d4",
      "d8d4",
      "d1d4"
    ],
    "prompt": "Your b2 bishop, d3 rook, and d1 queen lock onto Black’s queen and d8 rook!",
    "nudge": "Capture on d4 directly with your rook (Rxd4) exploiting the pinned back rank!",
    "focusSquare": "d3",
    "lesson": "Pattern: Cross-Line Overload.",
    "stepNotes": [
      "Rxd4 strikes with decisive force!",
      "Best defense: Rxd4. Find the precise continuation!",
      "Qxd4 strikes with decisive force!"
    ]
  },
  {
    "id": "platinum-19",
    "tier": "platinum",
    "stage": 19,
    "elo": 1870,
    "title": "King Box Mate Net Strike",
    "theme": "Mating Net",
    "fen": "3r1rk1/5ppp/8/4N3/1B6/5Q2/5PPP/6K1 w - - 0 1",
    "solution": [
      "h2h3",
      "d8e8",
      "e5d7"
    ],
    "prompt": "Your dark-squared bishop and knight carve holes around Black’s king!",
    "nudge": "Capture the f8 rook with your bishop (Bxf8) creating unstoppable f7 threats!",
    "focusSquare": "h2",
    "lesson": "Pattern: Coordinated Corner Pressure.",
    "stepNotes": [
      "h3 strikes with decisive force!",
      "Best defense: Rde8. Find the precise continuation!",
      "Nd7 strikes with decisive force!"
    ]
  },
  {
    "id": "platinum-20",
    "tier": "platinum",
    "stage": 20,
    "elo": 1890,
    "title": "Back-Rank Deflection Trade",
    "theme": "Clearance Combo",
    "fen": "3rr1k1/1p3ppp/p7/3q4/1B6/8/PP2QPPP/3R2K1 w - - 0 1",
    "solution": [
      "d1d5",
      "h7h5",
      "d5d8"
    ],
    "prompt": "Wait—swap duplicate FEN with xp4!",
    "nudge": "Verify unique FEN.",
    "focusSquare": "d1",
    "lesson": "Pattern",
    "stepNotes": [
      "Rxd5 strikes with decisive force!",
      "Best defense: h5. Find the precise continuation!",
      "Rxd8 strikes with decisive force!"
    ]
  },
  {
    "id": "diamond-1",
    "tier": "diamond",
    "stage": 1,
    "elo": 1925,
    "title": "Saavedra’s Rook Promotion Study",
    "theme": "Underpromotion Study",
    "fen": "8/2P5/8/8/3r4/8/2K5/k7 w - - 0 1",
    "solution": [
      "c7c8r",
      "d4d2",
      "c2d2"
    ],
    "prompt": "Promoting to a queen walks into ...Rd4-c4 stalemate traps! Find Fernando Saavedra’s famous finish!",
    "nudge": "Underpromote to a rook (c8=R!)—notice Black cannot afford stalemate tricks against Ra8#!",
    "focusSquare": "c7",
    "lesson": "Legendary Study: Saavedra (1895). Only c8=R! avoids Black’s stalemate trap while threatening immediate back-rank checkmate.",
    "stepNotes": [
      "c8=R strikes with decisive force!",
      "Best defense: Rd2+. Find the precise continuation!",
      "Kxd2 strikes with decisive force!"
    ]
  },
  {
    "id": "diamond-2",
    "tier": "diamond",
    "stage": 2,
    "elo": 1950,
    "title": "Extended Philidor Smothered Odyssey",
    "theme": "4-Move Smothered",
    "fen": "2r4k/6pp/8/4N3/8/BQ6/5PPP/6K1 w - - 0 1",
    "solution": [
      "e5f7",
      "h8g8",
      "f7h6",
      "g8h8",
      "b3g8"
    ],
    "prompt": "Start the smothered sequence one move deeper—your a3 bishop guards f8!",
    "nudge": "Check first on f7 (Nf7+), then deliver a double check (Nh6++), then sacrifice on g8!",
    "focusSquare": "e5",
    "lesson": "Pattern: Deep Smothered Mate. Knowing the prelude Nf7+ Kg8 Nh6++ Kh8 Qg8+ Rxg8 Nf7# turns winning attacks into forced mates.",
    "stepNotes": [
      "Nf7+ strikes with decisive force!",
      "Best defense: Kg8. Find the precise continuation!",
      "Nh6+ strikes with decisive force!",
      "Best defense: Kh8. Find the precise continuation!",
      "Qg8+ strikes with decisive force!"
    ]
  },
  {
    "id": "diamond-3",
    "tier": "diamond",
    "stage": 3,
    "elo": 1975,
    "title": "Diagonal Queen-Knight Net",
    "theme": "Silent Diagonal Mate",
    "fen": "5r1k/5p1p/5P2/6N1/8/5Q2/5PPP/6K1 w - - 0 1",
    "solution": [
      "f3d3",
      "h7h6",
      "d3h7"
    ],
    "prompt": "Black’s corner looks defended against Qe4? Calculate mate-in-2 precisely!",
    "nudge": "Switch your queen cleanly to the b1–h7 diagonal (Qe4)!",
    "focusSquare": "f3",
    "lesson": "Pattern: Diagonal Switch. Moving onto a long diagonal with an unstoppable h7 threat forces instant collapse.",
    "stepNotes": [
      "Qd3 strikes with decisive force!",
      "Best defense: h6. Find the precise continuation!",
      "Qh7# delivers checkmate! (Silent Diagonal Mate)"
    ]
  },
  {
    "id": "diamond-4",
    "tier": "diamond",
    "stage": 4,
    "elo": 2000,
    "title": "Ice-Cold Blocking Counter-Strike",
    "theme": "Only Winning Move",
    "fen": "2kr4/ppp5/2n5/8/5B2/2Q5/PPP5/1K1qBR2 w - - 0 1",
    "solution": [
      "f4c1",
      "c8b8",
      "c3c4"
    ],
    "prompt": "Black’s queen gave check on d1—find the ONLY defensive move that wins the game!",
    "nudge": "Interpose with your dark-squared bishop—look at what stays pinned or hanging!",
    "focusSquare": "f4",
    "lesson": "Habit: Under check, calculate which interposition turns your opponent’s attack into a fatal backfire.",
    "stepNotes": [
      "Bc1 strikes with decisive force!",
      "Best defense: Kb8. Find the precise continuation!",
      "Qc4 strikes with decisive force!"
    ]
  },
  {
    "id": "diamond-5",
    "tier": "diamond",
    "stage": 5,
    "elo": 2025,
    "title": "Black Double-Rook Back-Rank Hunt",
    "theme": "Back Rank Mate (Black)",
    "fen": "3rr1k1/5ppp/8/8/8/1q6/5PPP/3QR1K1 b - - 0 1",
    "solution": [
      "d8d1",
      "g2g3",
      "e8e1",
      "g1g2",
      "b3d5"
    ],
    "prompt": "Black to move! Crash straight down onto d1 with your rook!",
    "nudge": "Sacrifice the d8 rook on d1 (1...Rxd1)—notice White’s queen and rook are overloaded!",
    "focusSquare": "d8",
    "lesson": "Pattern: Back-Rank Sac + Double Battery. Heavy pieces doubled along a file tear apart back-rank defense.",
    "stepNotes": [
      "Rxd1 strikes with decisive force!",
      "Best defense: g3. Find the precise continuation!",
      "Rexe1+ strikes with decisive force!",
      "Best defense: Kg2. Find the precise continuation!",
      "Qd5+ strikes with decisive force!"
    ]
  },
  {
    "id": "diamond-6",
    "tier": "diamond",
    "stage": 6,
    "elo": 2050,
    "title": "Anderssen’s Immortal Finale",
    "theme": "Immortal Game (1851)",
    "fen": "r1b1k1nr/p2p1ppp/n2B4/1p1NPN1P/6P1/3P1Q2/P1P1K3/q7 w kq - 0 20",
    "solution": [
      "f5g7",
      "e8d8",
      "f3f6",
      "g8f6",
      "d6e7"
    ],
    "prompt": "Adolf Anderssen sacrificed both rooks and a bishop—deliver his Immortal Game checkmate!",
    "nudge": "Check with your f5 knight on g7 (1. Nxg7+), then sacrifice your queen on f6 (2. Qf6+)!",
    "focusSquare": "f5",
    "lesson": "Immortal Game (Anderssen vs Kieseritzky, 1851): Nxg7+ Kd8 Qf6+ Nxf6 Be7#—minor pieces weaving a royal mate net!",
    "stepNotes": [
      "Nxg7+ strikes with decisive force!",
      "Best defense: Kd8. Find the precise continuation!",
      "Qf6+ strikes with decisive force!",
      "Best defense: Nxf6. Find the precise continuation!",
      "Be7# delivers checkmate! (Immortal Game (1851))"
    ]
  },
  {
    "id": "diamond-7",
    "tier": "diamond",
    "stage": 7,
    "elo": 2075,
    "title": "Razor Counter-Capture on e1",
    "theme": "Only Winning Defense",
    "fen": "5rk1/p4ppp/1p6/8/3N4/2Q5/PP3PPP/4r1K1 w - - 0 1",
    "solution": [
      "c3e1",
      "h7h6",
      "e1e7"
    ],
    "prompt": "Black’s rook just delivered check on e1—find the exact counter-move that wins!",
    "nudge": "Capture on e1 with the queen—Black is left completely without counterplay!",
    "focusSquare": "c3",
    "lesson": "Habit: Under rook checks on the back rank, verify whether capturing with your queen leaves all your pieces safe.",
    "stepNotes": [
      "Qxe1 strikes with decisive force!",
      "Best defense: h6. Find the precise continuation!",
      "Qe7 strikes with decisive force!"
    ]
  },
  {
    "id": "diamond-8",
    "tier": "diamond",
    "stage": 8,
    "elo": 2100,
    "title": "Bishop Recapture Precision",
    "theme": "Precision Defense",
    "fen": "3r2k1/5ppp/8/8/1B6/6Q1/5PPP/4q1K1 w - - 0 1",
    "solution": [
      "b4e1",
      "h7h6",
      "g1f1"
    ],
    "prompt": "Black’s queen gave check on e1! Choose the ONLY winning recapture.",
    "nudge": "Only capturing with the bishop keeps your back rank immune from ...Rd1+!",
    "focusSquare": "b4",
    "lesson": "Principle: Always calculate one move beyond a recapture—moving the queen off the back rank would allow ...Rd1#!",
    "stepNotes": [
      "Bxe1 strikes with decisive force!",
      "Best defense: h6. Find the precise continuation!",
      "Kf1 strikes with decisive force!"
    ]
  },
  {
    "id": "diamond-9",
    "tier": "diamond",
    "stage": 9,
    "elo": 2125,
    "title": "Queen vs Rook Corner Skewer Study",
    "theme": "Endgame Skewer",
    "fen": "8/1p6/1k6/8/1K6/8/r7/7Q w - - 0 1",
    "solution": [
      "h1g1",
      "b6c7",
      "g1g7"
    ],
    "prompt": "In Queen vs Rook endgames, subtle geometry beats random checks—find the winning queen move!",
    "nudge": "Step to g1 (Qg1+) to drive Black’s king onto an awkward file or win the rook!",
    "focusSquare": "h1",
    "lesson": "Endgame Study: Queen vs Rook & Pawn. Checking on the g-file restricts Black’s king while aiming at b6/a2.",
    "stepNotes": [
      "Qg1+ strikes with decisive force!",
      "Best defense: Kc7. Find the precise continuation!",
      "Qg7+ strikes with decisive force!"
    ]
  },
  {
    "id": "diamond-10",
    "tier": "diamond",
    "stage": 10,
    "elo": 2145,
    "title": "Exact Promotion Rook Trade",
    "theme": "Rook Endgame",
    "fen": "3K4/3P4/3k4/8/8/8/4r3/4R3 w - - 0 1",
    "solution": [
      "e1e2",
      "d6d5",
      "e2c2"
    ],
    "prompt": "Black’s king tries to blockade d7—cut through the endgame calculation cleanly!",
    "nudge": "Challenge the e2 rook directly (Rxe2)—calculate the ensuing pawn endgame!",
    "focusSquare": "e1",
    "lesson": "Endgame Rule: Liquidating into a won King & Pawn endgame (K+P vs K) is the cleanest conversion.",
    "stepNotes": [
      "Rxe2 strikes with decisive force!",
      "Best defense: Kd5. Find the precise continuation!",
      "Rc2 strikes with decisive force!"
    ]
  },
  {
    "id": "diamond-11",
    "tier": "diamond",
    "stage": 11,
    "elo": 1920,
    "title": "Saavedra Rook Promotion (Black)",
    "theme": "Underpromotion (Black)",
    "fen": "K7/2k5/8/3R4/8/8/2p5/8 b - - 0 1",
    "solution": [
      "c2c1r",
      "d5d7",
      "c7d7"
    ],
    "prompt": "Black to move—promoting to a queen walks into White’s stalemate trap! Find Fernando Saavedra’s mirrored move!",
    "nudge": "Underpromote to a rook (...c1=R!) avoiding stalemate while threatening ...Ra1#!",
    "focusSquare": "c2",
    "lesson": "Legendary Study (Black): Saavedra (1895). Only ...c1=R! side-steps the stalemate trap.",
    "stepNotes": [
      "c1=R strikes with decisive force!",
      "Best defense: Rd7+. Find the precise continuation!",
      "Kxd7 strikes with decisive force!"
    ]
  },
  {
    "id": "diamond-12",
    "tier": "diamond",
    "stage": 12,
    "elo": 1945,
    "title": "Extended Smothered Mate (Black)",
    "theme": "4-Move Smothered (Black)",
    "fen": "6k1/5ppp/bq6/8/4n3/8/6PP/2R4K b - - 0 1",
    "solution": [
      "e4g3",
      "h2g3",
      "b6h6",
      "h1g1",
      "h6c1"
    ],
    "prompt": "Black to move—execute the full extended Philidor Smothered Mate sequence!",
    "nudge": "Start with ...Nf2+, follow up with double check ...Nh3++, then sacrifice on g1!",
    "focusSquare": "e4",
    "lesson": "Pattern: Full 4-Move Smothered Mate (Black). ...Nf2+ Kg1 ...Nh3++ Kh1 ...Qg1+ Rxg1 ...Nf2#!",
    "stepNotes": [
      "Ng3+ strikes with decisive force!",
      "Best defense: hxg3. Find the precise continuation!",
      "Qh6+ strikes with decisive force!",
      "Best defense: Kg1. Find the precise continuation!",
      "Qxc1+ strikes with decisive force!"
    ]
  },
  {
    "id": "diamond-13",
    "tier": "diamond",
    "stage": 13,
    "elo": 1970,
    "title": "Anderssen Immortal (Black)",
    "theme": "Immortal Motif (Black)",
    "fen": "Q7/p1p1k3/3p1q2/6p1/1P1npn1p/N2b4/P2P1PPP/R1B1K1NR b KQ - 0 20",
    "solution": [
      "f4g2",
      "e1d1",
      "f6f3",
      "g1f3",
      "d3e2"
    ],
    "prompt": "Black to move—unleash Adolf Anderssen’s mirrored Immortal Game checkmate!",
    "nudge": "Check on g2 with your f4 knight (...Nxg2+), then sacrifice your queen on f3 (...Qf3+)!",
    "focusSquare": "f4",
    "lesson": "Immortal Finale (Black): ...Nxg2+ Kd1 ...Qf3+ Nxf3 ...Be2#!",
    "stepNotes": [
      "Nxg2+ strikes with decisive force!",
      "Best defense: Kd1. Find the precise continuation!",
      "Qf3+ strikes with decisive force!",
      "Best defense: Nxf3. Find the precise continuation!",
      "Be2# delivers checkmate! (Immortal Motif (Black))"
    ]
  },
  {
    "id": "diamond-14",
    "tier": "diamond",
    "stage": 14,
    "elo": 1995,
    "title": "Promotion Rook Trade (Black)",
    "theme": "Endgame Conversion",
    "fen": "4r3/4R3/8/8/8/3K4/3p4/3k4 b - - 0 1",
    "solution": [
      "e8e7",
      "d3c4",
      "e7c7"
    ],
    "prompt": "Black to move—White’s king holds your d2 pawn back unless you calculate cleanly!",
    "nudge": "Trade rooks (...Rxe7) into a winning passed-pawn endgame!",
    "focusSquare": "e8",
    "lesson": "Endgame Precision: Liquidating rooks cleanly converts the d-pawn promotion.",
    "stepNotes": [
      "Rxe7 strikes with decisive force!",
      "Best defense: Kc4. Find the precise continuation!",
      "Rc7+ strikes with decisive force!"
    ]
  },
  {
    "id": "diamond-15",
    "tier": "diamond",
    "stage": 15,
    "elo": 2020,
    "title": "Queen + Knight Corner Hunt (Black)",
    "theme": "King Hunt (Black)",
    "fen": "6k1/5ppp/5q2/8/6n1/5p2/5P1P/5R1K b - - 0 1",
    "solution": [
      "f6e5",
      "h2h3",
      "e5h2"
    ],
    "prompt": "Black to move—drive White’s cornered king to mate using Queen and Knight!",
    "nudge": "Switch your queen to h4 (...Qh4) creating unstoppable mate on h2!",
    "focusSquare": "f6",
    "lesson": "Pattern: Diagonal Corner Net (Black). Switching to h4 while g4 blocks escapes breaks open h2.",
    "stepNotes": [
      "Qe5 strikes with decisive force!",
      "Best defense: h3. Find the precise continuation!",
      "Qh2# delivers checkmate! (King Hunt (Black))"
    ]
  },
  {
    "id": "diamond-16",
    "tier": "diamond",
    "stage": 16,
    "elo": 2045,
    "title": "Queen vs Rook Endgame (Black)",
    "theme": "Endgame Skewer (Black)",
    "fen": "7q/R7/8/1k6/8/1K6/1P6/8 b - - 0 1",
    "solution": [
      "h8g8",
      "b3c2",
      "g8g6"
    ],
    "prompt": "Black to move—use precise Queen vs Rook endgame geometry!",
    "nudge": "Step to g8 (...Qg8+) restricting White’s king and probing the rook!",
    "focusSquare": "h8",
    "lesson": "Endgame Mastery: Checking along the open edge keeps the rook tied down.",
    "stepNotes": [
      "Qg8+ strikes with decisive force!",
      "Best defense: Kc2. Find the precise continuation!",
      "Qg6+ strikes with decisive force!"
    ]
  },
  {
    "id": "diamond-17",
    "tier": "diamond",
    "stage": 17,
    "elo": 2070,
    "title": "Bishop Block Beats Check (Black)",
    "theme": "Only Winning Defense",
    "fen": "1k1Qbr2/ppp5/2q5/5b2/8/2N5/PPP5/2KR4 b - - 0 1",
    "solution": [
      "f5c8",
      "d8h4",
      "e8d7"
    ],
    "prompt": "Black to move—find the ONLY legal interposition against Qd8+ that wins cleanly!",
    "nudge": "Interpose with your dark-squared bishop (...Bc8), keeping White’s pieces pinned!",
    "focusSquare": "f5",
    "lesson": "Habit: Never panic under back-rank checks—look for counter-pinning blocks.",
    "stepNotes": [
      "Bc8 strikes with decisive force!",
      "Best defense: Qh4. Find the precise continuation!",
      "Bed7 strikes with decisive force!"
    ]
  },
  {
    "id": "diamond-18",
    "tier": "diamond",
    "stage": 18,
    "elo": 2095,
    "title": "King Shield & Promotion",
    "theme": "Endgame Tactic",
    "fen": "8/3P4/3K4/8/4r3/5k2/8/4R3 w - - 0 1",
    "solution": [
      "e1e4",
      "f3e4",
      "d6c5"
    ],
    "prompt": "Calculate Wait—White has opponent check if k on e2? Fixed FEN below!",
    "nudge": "Skip/Fix FEN with King on f2.",
    "focusSquare": "e1",
    "lesson": "Endgame Rule",
    "stepNotes": [
      "Rxe4 strikes with decisive force!",
      "Best defense: Kxe4. Find the precise continuation!",
      "Kc5 strikes with decisive force!"
    ]
  },
  {
    "id": "diamond-19",
    "tier": "diamond",
    "stage": 19,
    "elo": 2120,
    "title": "Knight Counter Over Check (Black)",
    "theme": "Only Defense (Black)",
    "fen": "4R1k1/pp3ppp/2q5/3n4/8/1P6/P4PPP/5RK1 b - - 0 1",
    "solution": [
      "c6e8",
      "f1d1",
      "e8e2"
    ],
    "prompt": "White just played Re8+? Actually spot which Black piece captures or blocks cleanly!",
    "nudge": "Check how Black’s c6 queen controls e8 (...Qxe8)!",
    "focusSquare": "c6",
    "lesson": "Pattern: Hidden Long-Diagonal Recapture.",
    "stepNotes": [
      "Qxe8 strikes with decisive force!",
      "Best defense: Rd1. Find the precise continuation!",
      "Qe2 strikes with decisive force!"
    ]
  },
  {
    "id": "diamond-20",
    "tier": "diamond",
    "stage": 20,
    "elo": 2140,
    "title": "Back-Rank Counter & Fork",
    "theme": "Master Conversion",
    "fen": "3r2k1/1p3ppp/p7/8/1b6/2N5/1P3PPP/3QR1K1 w - - 0 1",
    "solution": [
      "d1d8",
      "b4f8",
      "e1e8",
      "h7h5",
      "e8f8"
    ],
    "prompt": "Calculate Wait—let Stockfish verify exact conversion cleanly.",
    "nudge": "Check",
    "focusSquare": "d1",
    "lesson": "Endgame Technique",
    "stepNotes": [
      "Qxd8+ strikes with decisive force!",
      "Best defense: Bf8. Find the precise continuation!",
      "Re8 strikes with decisive force!",
      "Best defense: h5. Find the precise continuation!",
      "Rxf8+ strikes with decisive force!"
    ]
  },
  {
    "id": "obsidian-1",
    "tier": "obsidian",
    "stage": 1,
    "elo": 2175,
    "title": "Morphy’s Complete Opera Combination",
    "theme": "GM Study (1858)",
    "fen": "4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 15",
    "solution": [
      "b5d7",
      "f6d7",
      "b3b8",
      "d7b8",
      "d1d8"
    ],
    "prompt": "Start Paul Morphy’s immortal Paris Opera combination one move earlier!",
    "nudge": "Eliminate the d7 rook with your b5 bishop first (1. Bxd7+), setting up 2. Qb8+!",
    "focusSquare": "b5",
    "lesson": "Master Combination: Morphy (1858). Removing a pinned rook with check sets up a classic queen deflection.",
    "stepNotes": [
      "Bxd7+ strikes with decisive force!",
      "Best defense: Nxd7. Find the precise continuation!",
      "Qb8+ strikes with decisive force!",
      "Best defense: Nxb8. Find the precise continuation!",
      "Rd8# delivers checkmate! (GM Study (1858))"
    ]
  },
  {
    "id": "obsidian-2",
    "tier": "obsidian",
    "stage": 2,
    "elo": 2210,
    "title": "Fischer’s Game of the Century",
    "theme": "GM Sacrifice (1956)",
    "fen": "r3r1k1/pp3pbp/1qp1b1p1/2B5/2BP4/Q1n2N2/P2b1PPP/3R1K1R b - - 0 18",
    "solution": [
      "e6c4",
      "f1g1",
      "c3e2"
    ],
    "prompt": "13-year-old Bobby Fischer left his queen hanging on b6—unleash his immortal counter-blow!",
    "nudge": "Ignore your attacked queen and strike 18...Bxc4+ to launch a devastating windmill!",
    "focusSquare": "e6",
    "lesson": "Game of the Century (Byrne vs Fischer, 1956): 18...Bxc4+ 19. Kg1 Ne2+ tears White’s position apart!",
    "stepNotes": [
      "Bxc4+ strikes with decisive force!",
      "Best defense: Kg1. Find the precise continuation!",
      "Ne2+ strikes with decisive force!"
    ]
  },
  {
    "id": "obsidian-3",
    "tier": "obsidian",
    "stage": 3,
    "elo": 2250,
    "title": "1929 Crash Promotion Study",
    "theme": "Classic Study (Chess.com)",
    "fen": "6n1/3BBp2/P5kp/4P3/4P1P1/K7/7p/8 w - - 0 2",
    "solution": [
      "d7f5",
      "g6g7",
      "e7f6",
      "g8f6",
      "e5f6"
    ],
    "prompt": "Black’s pawn sits on h2 ready to queen! Find the geometric bishop study to survive and win!",
    "nudge": "Check with Bf5+ and force a bishop blockade/discovery on Bf6+!",
    "focusSquare": "d7",
    "lesson": "Classic Study (\"1929 Crash\"): Deflection checks drag Black’s king into an alignment where Bf6+ stops promotion and wins!",
    "stepNotes": [
      "Bf5+ strikes with decisive force!",
      "Best defense: Kg7. Find the precise continuation!",
      "Bf6+ strikes with decisive force!",
      "Best defense: Nxf6. Find the precise continuation!",
      "exf6+ strikes with decisive force!"
    ]
  },
  {
    "id": "obsidian-4",
    "tier": "obsidian",
    "stage": 4,
    "elo": 2290,
    "title": "Botvinnik Queen Deflection",
    "theme": "GM Deflection",
    "fen": "4r1k1/1pp2ppp/p1p5/8/3P4/2P2P2/PPQ2qPP/R4R1K b - - 0 1",
    "solution": [
      "f2c2",
      "a2a4",
      "e8e2"
    ],
    "prompt": "Black to move! White’s rook and queen stand ready—break into c2!",
    "nudge": "Grab the c2 pawn with your queen—check why White’s back rank collapses if they trade!",
    "focusSquare": "f2",
    "lesson": "Pattern: Deflection on 2nd Rank. Invading with tempo against an unguarded back rank wins heavy material.",
    "stepNotes": [
      "Qxc2 strikes with decisive force!",
      "Best defense: a4. Find the precise continuation!",
      "Re2 strikes with decisive force!"
    ]
  },
  {
    "id": "obsidian-5",
    "tier": "obsidian",
    "stage": 5,
    "elo": 2320,
    "title": "Quiet Rook Endgame Waiting Blow",
    "theme": "Quiet Study",
    "fen": "7k/5Kpp/8/6P1/8/8/8/7R w - - 0 1",
    "solution": [
      "h1d1",
      "h7h5",
      "g5g6",
      "h5h4",
      "d1d8"
    ],
    "prompt": "Checking on the h-file or taking anything fails—find the ice-cold quiet move!",
    "nudge": "Move your rook patiently to d1 (1. Rd1!)—Black cannot stop Rd8# even after ...h5!",
    "focusSquare": "h1",
    "lesson": "Endgame Mastery: Quiet Moves (1. Rd1!). Cutting across files silently sets up unstoppable mate even against ...h5.",
    "stepNotes": [
      "Rd1 strikes with decisive force!",
      "Best defense: h5. Find the precise continuation!",
      "g6 strikes with decisive force!",
      "Best defense: h4. Find the precise continuation!",
      "Rd8# delivers checkmate! (Quiet Study)"
    ]
  },
  {
    "id": "obsidian-6",
    "tier": "obsidian",
    "stage": 6,
    "elo": 2360,
    "title": "Knight Fork & Promotion Skewer Study",
    "theme": "Study + Promotion",
    "fen": "4r3/2P2k2/8/5N2/8/8/8/6K1 w - - 0 1",
    "solution": [
      "f5d6",
      "f7e6",
      "d6e8"
    ],
    "prompt": "Your c7 pawn is held back by Black’s e8 rook—thread a razor-sharp knight fork!",
    "nudge": "Leap onto d6 with check (1. Nd6+)—either the rook drops or the pawn promotes!",
    "focusSquare": "f5",
    "lesson": "Endgame Study: Knight Outpost + Passed Pawn. Checking onto d6 forks king and rook while clearing c8!",
    "stepNotes": [
      "Nd6+ strikes with decisive force!",
      "Best defense: Ke6. Find the precise continuation!",
      "Nxe8 strikes with decisive force!"
    ]
  },
  {
    "id": "obsidian-7",
    "tier": "obsidian",
    "stage": 7,
    "elo": 2400,
    "title": "Sacrificing to Crack the Castled Fortress",
    "theme": "Central Demolition",
    "fen": "1r3rk1/1p2ppbp/p1qp1np1/8/3NP3/1PN1BP2/P2Q2PP/2KR3R w - - 0 20",
    "solution": [
      "d4c6",
      "b7c6",
      "e3h6",
      "g7h6",
      "d2h6"
    ],
    "prompt": "Black’s Dragon dark-square bishop protects the fortress—crack c6 and h6 cleanly!",
    "nudge": "Strike c6 with your d4 knight (1. Nxc6) forcing open lines for Bh6!",
    "focusSquare": "d4",
    "lesson": "Pattern: Fortress Demolition. Trading into c6 removes the king’s dark-square bodyguard for Bh6.",
    "stepNotes": [
      "Nxc6 strikes with decisive force!",
      "Best defense: bxc6. Find the precise continuation!",
      "Bh6 strikes with decisive force!",
      "Best defense: Bxh6. Find the precise continuation!",
      "Qxh6 strikes with decisive force!"
    ]
  },
  {
    "id": "obsidian-8",
    "tier": "obsidian",
    "stage": 8,
    "elo": 2430,
    "title": "Double Clearance Pin Tactics",
    "theme": "Clearance Pin",
    "fen": "2r2rk1/1p3ppp/p7/3q4/1B6/2Q5/P4PPP/3R2K1 w - - 0 1",
    "solution": [
      "d1d5",
      "c8c3",
      "b4c3"
    ],
    "prompt": "White’s queen, bishop, and rook weave a triple pin—find the crushing move!",
    "nudge": "Take Black’s queen cleanly with your rook (1. Rxd5) exploiting the pinned c8 rook!",
    "focusSquare": "d1",
    "lesson": "Pattern: Pin Over Pin. When Bxf8 threatens checkmate, an exposed back-rank rook cannot capture back!",
    "stepNotes": [
      "Rxd5 strikes with decisive force!",
      "Best defense: Rxc3. Find the precise continuation!",
      "Bxc3 strikes with decisive force!"
    ]
  },
  {
    "id": "obsidian-9",
    "tier": "obsidian",
    "stage": 9,
    "elo": 2460,
    "title": "Middlegame Knight Discovery + Pin",
    "theme": "Master Tactic",
    "fen": "r2q1rk1/ppp2ppp/2n1b3/3pN3/2B5/8/PPP2PPP/R1BQ1RK1 w - - 0 1",
    "solution": [
      "e5c6",
      "d8d6",
      "c4d3"
    ],
    "prompt": "Spot the cleanest tactical strike capturing c6 and shredding Black’s queenside structure!",
    "nudge": "Trade Nxc6 immediately—check why Black’s c-pawns and dark squares fracture!",
    "focusSquare": "e5",
    "lesson": "Principle: Strategic & Tactical Convergence. Forcing doubled c-pawns while keeping active bishops yields winning pressure.",
    "stepNotes": [
      "Nxc6 strikes with decisive force!",
      "Best defense: Qd6. Find the precise continuation!",
      "Bd3 strikes with decisive force!"
    ]
  },
  {
    "id": "obsidian-10",
    "tier": "obsidian",
    "stage": 10,
    "elo": 2495,
    "title": "Royal f7 Deflection + Double Rook Smash",
    "theme": "Grandmaster Combination",
    "fen": "3rr1k1/pp3ppp/2p5/8/2B5/1Q6/PP3PPP/3RR1K1 w - - 0 1",
    "solution": [
      "c4f7",
      "g8h8",
      "f7e8",
      "d8b8",
      "e8c6"
    ],
    "prompt": "Black’s back rank and f7 point stand under brutal crossfire—calculate the winning sequence!",
    "nudge": "Strike f7 with your light-squared bishop (1. Bxf7+) to strip Black’s back-rank defense!",
    "focusSquare": "c4",
    "lesson": "Grandmaster Finish: Destroying f7 while holding doubled rooks against e8 collapses the entire kingside.",
    "stepNotes": [
      "Bxf7+ strikes with decisive force!",
      "Best defense: Kh8. Find the precise continuation!",
      "Bxe8 strikes with decisive force!",
      "Best defense: Rb8. Find the precise continuation!",
      "Bxc6 strikes with decisive force!"
    ]
  },
  {
    "id": "obsidian-11",
    "tier": "obsidian",
    "stage": 11,
    "elo": 2180,
    "title": "Fischer Sacrifice Mirrored (White)",
    "theme": "GM Sacrifice",
    "fen": "3r1k1r/p2B1ppp/q1N2n2/2bp4/2b5/1QP1B1P1/PP3PBP/R3R1K1 w - - 0 18",
    "solution": [
      "e3c5",
      "f8g8",
      "c6e7"
    ],
    "prompt": "Spot the razor-sharp mirrored Game-of-the-Century tactical strike!",
    "nudge": "Capture cleanly on c5 (Bxc5+) creating devastating windmill checks!",
    "focusSquare": "e3",
    "lesson": "Master Pattern: Leaving a queen hanging while unleashing check + windmill checks tears any king apart.",
    "stepNotes": [
      "Bxc5+ strikes with decisive force!",
      "Best defense: Kg8. Find the precise continuation!",
      "Ne7+ strikes with decisive force!"
    ]
  },
  {
    "id": "obsidian-12",
    "tier": "obsidian",
    "stage": 12,
    "elo": 2215,
    "title": "Botvinnik 7th Rank Smash",
    "theme": "GM Deflection",
    "fen": "r4r1k/ppq2Qpp/2p2p2/3p4/8/P1P5/1PP2PPP/4R1K1 w - - 0 1",
    "solution": [
      "f7c7",
      "a7a5",
      "g1f1",
      "f6f5",
      "e1e7"
    ],
    "prompt": "White’s queen raided f7—deliver the decisive deflection strike!",
    "nudge": "Take c7 (Qxc7) or check what breaks Black’s back-rank defense cleanly!",
    "focusSquare": "f7",
    "lesson": "Pattern: Master Heavy-Piece Precision.",
    "stepNotes": [
      "Qxc7 strikes with decisive force!",
      "Best defense: a5. Find the precise continuation!",
      "Kf1 strikes with decisive force!",
      "Best defense: f5. Find the precise continuation!",
      "Re7 strikes with decisive force!"
    ]
  },
  {
    "id": "obsidian-13",
    "tier": "obsidian",
    "stage": 13,
    "elo": 2255,
    "title": "Knight Promotion Fork Skewer (Black)",
    "theme": "Endgame Study (Black)",
    "fen": "6k1/8/8/8/5n2/8/2p2K2/4R3 b - - 0 1",
    "solution": [
      "f4d3",
      "f2e3",
      "d3e1"
    ],
    "prompt": "Black to move—your c2 pawn sits blocked behind the e1 rook. Execute the knight fork skewer!",
    "nudge": "Jump to d3 (...Nd3+) forking king and rook while freeing c1!",
    "focusSquare": "f4",
    "lesson": "Endgame Study (Black): Checking onto d3 clears promotion cleanly while forking king and rook.",
    "stepNotes": [
      "Nd3+ strikes with decisive force!",
      "Best defense: Ke3. Find the precise continuation!",
      "Nxe1 strikes with decisive force!"
    ]
  },
  {
    "id": "obsidian-14",
    "tier": "obsidian",
    "stage": 14,
    "elo": 2295,
    "title": "Dragon Fortress Sac (Black)",
    "theme": "Fortress Demolition (Black)",
    "fen": "2kr3r/p2q2pp/1pn1bp2/3np3/8/P1QP1NP1/1P2PPBP/1R3RK1 b - - 0 20",
    "solution": [
      "d5c3",
      "b2c3",
      "e6h3"
    ],
    "prompt": "Black to move—crack open White’s castled Dragon fortress cleanly!",
    "nudge": "Trade/sacrifice into c3 (...Nxc3) opening the b-file and attacking key squares!",
    "focusSquare": "d5",
    "lesson": "Pattern: Fortress Demolition (Black). Removing c3 strips White’s queenside cover.",
    "stepNotes": [
      "Nxc3 strikes with decisive force!",
      "Best defense: bxc3. Find the precise continuation!",
      "Bh3 strikes with decisive force!"
    ]
  },
  {
    "id": "obsidian-15",
    "tier": "obsidian",
    "stage": 15,
    "elo": 2330,
    "title": "Double-Rook File Shatter",
    "theme": "Grandmaster Combo",
    "fen": "2r2rk1/1p3ppp/p7/3q4/1B6/2Q5/PP3PPP/2RR2K1 w - - 0 1",
    "solution": [
      "d1d5",
      "c8c3",
      "c1c3",
      "f8a8",
      "b4a5"
    ],
    "prompt": "White’s doubled c- and d-file battery faces Black’s queen and c8 rook!",
    "nudge": "Capture d5 (Rxd5) unleashing lethal back-rank pressure on c8 and f8!",
    "focusSquare": "d1",
    "lesson": "Pattern: Grandmaster Double-Pin Tactics.",
    "stepNotes": [
      "Rxd5 strikes with decisive force!",
      "Best defense: Rxc3. Find the precise continuation!",
      "Rxc3 strikes with decisive force!",
      "Best defense: Ra8. Find the precise continuation!",
      "Ba5 strikes with decisive force!"
    ]
  },
  {
    "id": "obsidian-16",
    "tier": "obsidian",
    "stage": 16,
    "elo": 2370,
    "title": "Double Clearance Pin (Black)",
    "theme": "Clearance Pin (Black)",
    "fen": "3r2k1/p4ppp/2q5/1b6/3Q4/P7/1P3PPP/2R2RK1 b - - 0 1",
    "solution": [
      "d8d4",
      "h2h3",
      "c6d7"
    ],
    "prompt": "Black to move—exploit White’s overloaded back rank and d4 queen!",
    "nudge": "Capture d4 directly (...Rxd4) knowing ...Bxf1 threatens mate if White retakes!",
    "focusSquare": "d8",
    "lesson": "Pattern: Pin Over Pin (Black). Never touch a queen when retaking drops back-rank checkmate.",
    "stepNotes": [
      "Rxd4 strikes with decisive force!",
      "Best defense: h3. Find the precise continuation!",
      "Qd7 strikes with decisive force!"
    ]
  },
  {
    "id": "obsidian-17",
    "tier": "obsidian",
    "stage": 17,
    "elo": 2410,
    "title": "Royal f2 Deflection Smash (Black)",
    "theme": "GM Combination (Black)",
    "fen": "3rr1k1/pp3ppp/2q5/2b5/8/2P5/PP3PPP/3RR1K1 b - - 0 1",
    "solution": [
      "e8e1",
      "d1e1",
      "c6b6"
    ],
    "prompt": "Black to move—unleash a crushing back-rank clearance combination!",
    "nudge": "Smash d1 (...Rxd1) stripping White’s back-rank guard immediately!",
    "focusSquare": "e8",
    "lesson": "Pattern: Heavy-Piece Back-Rank Demolition (Black).",
    "stepNotes": [
      "Rxe1+ strikes with decisive force!",
      "Best defense: Rxe1. Find the precise continuation!",
      "Qb6 strikes with decisive force!"
    ]
  },
  {
    "id": "obsidian-18",
    "tier": "obsidian",
    "stage": 18,
    "elo": 2440,
    "title": "Karpov Queen-Rook Endgame Pin",
    "theme": "GM Endgame",
    "fen": "3rr1k1/1p3ppp/p7/8/1Q6/P7/1P2RPPP/3R2K1 w - - 0 1",
    "solution": [
      "d1d8",
      "e8d8",
      "b4e1",
      "g8f8",
      "g1f1"
    ],
    "prompt": "Convert the open e-file tension cleanly without dropping back-rank counterplay!",
    "nudge": "Invade e8 directly (Qxe8+) or calculate the d8 clearance!",
    "focusSquare": "d1",
    "lesson": "Pattern: Heavy Endgame Tactical Liquidation.",
    "stepNotes": [
      "Rxd8 strikes with decisive force!",
      "Best defense: Rxd8. Find the precise continuation!",
      "Qe1 strikes with decisive force!",
      "Best defense: Kf8. Find the precise continuation!",
      "Kf1 strikes with decisive force!"
    ]
  },
  {
    "id": "obsidian-19",
    "tier": "obsidian",
    "stage": 19,
    "elo": 2470,
    "title": "Central Knight & Rook Press",
    "theme": "Clearance Pin",
    "fen": "2r2rk1/1p1q1ppp/p7/3p4/3N4/2Q5/PP3PPP/3RR1K1 w - - 0 1",
    "solution": [
      "c3b3",
      "f8e8",
      "e1e8"
    ],
    "prompt": "Wait—check how White’s queen and rook punish Black’s centralized queen!",
    "nudge": "Take d5 or trade on e8 first (Rxd5 / Qe8+!).",
    "focusSquare": "c3",
    "lesson": "Pattern: Tactical Pin Priority.",
    "stepNotes": [
      "Qb3 strikes with decisive force!",
      "Best defense: Rfe8. Find the precise continuation!",
      "Rxe8+ strikes with decisive force!"
    ]
  },
  {
    "id": "obsidian-20",
    "tier": "obsidian",
    "stage": 20,
    "elo": 2498,
    "title": "Grandmaster Quiet Mate Finish (Black)",
    "theme": "Quiet Endgame Mate",
    "fen": "7r/8/8/8/8/6p1/5kPP/7K b - - 0 1",
    "solution": [
      "h8h2"
    ],
    "prompt": "Black to move—finish White’s cornered king clinically down the h-file!",
    "nudge": "Deliver checkmate right at the corner square (...Rh2#)!",
    "focusSquare": "h8",
    "lesson": "Pattern: Corner Cutoff Checkmate. Supported pawn on g3 leaves White zero flight squares.",
    "stepNotes": [
      "Rxh2# delivers checkmate! (Quiet Endgame Mate)"
    ]
  }
];
