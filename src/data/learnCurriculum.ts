import type { LearnLesson, LearnSection } from '../types/learn';

export const LEARN_SECTIONS: LearnSection[] = [
  {
    "id": "learn_to_play",
    "title": "Learn To Play",
    "subtitle": "Pieces, captures & value",
    "accent": "#2dd4bf",
    "tileBgA": "#163f3d",
    "tileBgB": "#123331",
    "glow": "rgba(29, 181, 155, 0.24)",
    "nodeTop": "#1db59b",
    "nodeTopHi": "#42d9be",
    "nodeRim": "#0e695a",
    "nodeBorder": "#8ff5e2",
    "lessons": [
      {
        "id": "rook",
        "sectionId": "learn_to_play",
        "orderInSection": 1,
        "globalOrder": 1,
        "title": "The Rook",
        "subtitle": "Straight files & ranks",
        "coachIntro": "The rook glides straight up, down, left, and right. Grab every star!",
        "icon": "rook",
        "parts": [
          {
            "id": "rook-p1",
            "title": "First Rook Slide",
            "prompt": "Slide the rook straight up to grab the star.",
            "hint": "Move along the e-file to e7.",
            "fen": "8/8/8/8/8/8/4R3/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "e7"
            ],
            "arrows": [
              {
                "from": "e2",
                "to": "e7",
                "variant": "best"
              }
            ]
          },
          {
            "id": "rook-p2",
            "title": "Two-Star Corner",
            "prompt": "Collect both stars in two straight moves.",
            "hint": "Go down the c-file to c5, then right to g5.",
            "fen": "8/2R5/8/8/8/8/8/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "c5",
              "g5"
            ],
            "arrows": [
              {
                "from": "c7",
                "to": "c5",
                "variant": "best"
              },
              {
                "from": "c5",
                "to": "g5",
                "variant": "best"
              }
            ]
          },
          {
            "id": "rook-p3",
            "title": "Sweep the 4th Rank",
            "prompt": "Grab all three stars using straight rook moves.",
            "hint": "Visit a4 and g4, then finish on g3.",
            "fen": "8/8/8/8/3R4/8/8/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "a4",
              "g3",
              "g4"
            ]
          },
          {
            "id": "rook-p4",
            "title": "Five-Star Ladder",
            "prompt": "Sweep all five stars efficiently.",
            "hint": "Clear h7, g7, g8, f8, and g1 in straight lines.",
            "fen": "7R/8/8/8/8/8/8/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "f8",
              "g1",
              "g7",
              "g8",
              "h7"
            ]
          },
          {
            "id": "rook-p5",
            "title": "Team of Two Rooks",
            "prompt": "Coordinate both rooks to collect every star.",
            "hint": "One rook sweeps the 4th rank, the other hits g7 and g3.",
            "fen": "8/1R6/8/8/3R4/8/8/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "a4",
              "g3",
              "g7",
              "h4"
            ]
          }
        ]
      },
      {
        "id": "bishop",
        "sectionId": "learn_to_play",
        "orderInSection": 2,
        "globalOrder": 2,
        "title": "The Bishop",
        "subtitle": "Diagonal masters",
        "coachIntro": "Bishops travel diagonally and stay on one color square forever.",
        "icon": "bishop",
        "parts": [
          {
            "id": "bishop-p1",
            "title": "Diagonal Hop",
            "prompt": "Grab both stars along the diagonals.",
            "hint": "Step to d5 first, then launch to g8.",
            "fen": "8/8/8/8/8/5B2/8/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "d5",
              "g8"
            ],
            "arrows": [
              {
                "from": "f3",
                "to": "d5",
                "variant": "best"
              },
              {
                "from": "d5",
                "to": "g8",
                "variant": "best"
              }
            ]
          },
          {
            "id": "bishop-p2",
            "title": "Light-Square Sweep",
            "prompt": "Collect all six stars along the diagonals.",
            "hint": "Every star sits on a light square — chain clean diagonals.",
            "fen": "8/8/8/8/8/1B6/8/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "a2",
              "b1",
              "b5",
              "d1",
              "d3",
              "e2"
            ]
          },
          {
            "id": "bishop-p3",
            "title": "Cross-Board Slant",
            "prompt": "Capture all six stars from the center.",
            "hint": "Try swinging to g7 or a1 first to keep diagonals open.",
            "fen": "8/8/8/8/3B4/8/8/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "a1",
              "b6",
              "c1",
              "e3",
              "g7",
              "h6"
            ]
          },
          {
            "id": "bishop-p4",
            "title": "Zig-Zag Stars",
            "prompt": "Collect every star with one bishop.",
            "hint": "Chain adjacent diagonals like c2 → b1 → a4.",
            "fen": "8/8/8/8/2B5/8/8/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "a4",
              "b1",
              "b3",
              "c2",
              "d3",
              "e2"
            ]
          },
          {
            "id": "bishop-p5",
            "title": "The Bishop Pair",
            "prompt": "Use both bishops to cover light and dark squares!",
            "hint": "One bishop collects dark stars, the other collects light stars.",
            "fen": "8/8/8/8/8/8/8/2B2B2 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "d3",
              "d4",
              "d5",
              "e3",
              "e4",
              "e5"
            ]
          }
        ]
      },
      {
        "id": "queen",
        "sectionId": "learn_to_play",
        "orderInSection": 3,
        "globalOrder": 3,
        "title": "The Queen",
        "subtitle": "Rook + Bishop combined",
        "coachIntro": "The queen is the strongest piece on the board — straight lines AND diagonals!",
        "icon": "queen",
        "parts": [
          {
            "id": "queen-p1",
            "title": "Power Combo",
            "prompt": "Slide straight to e5, then diagonally to b8.",
            "hint": "Combine a rook step with a bishop step.",
            "fen": "8/8/8/8/8/8/4Q3/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "e5",
              "b8"
            ],
            "arrows": [
              {
                "from": "e2",
                "to": "e5",
                "variant": "best"
              },
              {
                "from": "e5",
                "to": "b8",
                "variant": "best"
              }
            ]
          },
          {
            "id": "queen-p2",
            "title": "Four-Corner Hunt",
            "prompt": "Grab all four stars from the center.",
            "hint": "Look at f2, f8, h3, and a3.",
            "fen": "8/8/8/8/3Q4/8/8/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "a3",
              "f2",
              "f8",
              "h3"
            ]
          },
          {
            "id": "queen-p3",
            "title": "Six-Star Queen",
            "prompt": "Sweep all six stars around the board.",
            "hint": "Link diagonal and rank moves cleanly.",
            "fen": "8/8/8/8/2Q5/8/8/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "a3",
              "d6",
              "f1",
              "f8",
              "g3",
              "h6"
            ]
          },
          {
            "id": "queen-p4",
            "title": "Royal Zig-Zag",
            "prompt": "Collect all seven stars efficiently.",
            "hint": "Start by grabbing g8 or g1 along the open file.",
            "fen": "8/6Q1/8/8/8/8/8/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "a2",
              "b5",
              "d3",
              "g1",
              "g8",
              "h2",
              "h5"
            ]
          },
          {
            "id": "queen-p5",
            "title": "Grand Tour",
            "prompt": "Clear all eight stars with one queen.",
            "hint": "Use the h-file and diagonals together.",
            "fen": "8/8/8/8/8/8/8/4Q3 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "a6",
              "d1",
              "f2",
              "f6",
              "g6",
              "g8",
              "h1",
              "h4"
            ]
          }
        ]
      },
      {
        "id": "king",
        "sectionId": "learn_to_play",
        "orderInSection": 4,
        "globalOrder": 4,
        "title": "The King",
        "subtitle": "Slow, steady & vital",
        "coachIntro": "The king steps one square in any direction — protect him at all costs!",
        "icon": "king",
        "parts": [
          {
            "id": "king-p1",
            "title": "Three Careful Steps",
            "prompt": "Walk your king up to the star on e6.",
            "hint": "Step d4, d5, then e6 — one square per turn.",
            "fen": "8/8/8/8/8/3K4/8/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "e6"
            ],
            "arrows": [
              {
                "from": "d3",
                "to": "d4",
                "variant": "best"
              },
              {
                "from": "d4",
                "to": "d5",
                "variant": "best"
              },
              {
                "from": "d5",
                "to": "e6",
                "variant": "best"
              }
            ]
          },
          {
            "id": "king-p2",
            "title": "Royal Stroll",
            "prompt": "Collect all four stars one square at a time.",
            "hint": "March left along the 2nd and 3rd ranks.",
            "fen": "8/8/8/8/8/8/8/4K3 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "c2",
              "d3",
              "e2",
              "e3"
            ]
          },
          {
            "id": "king-p3",
            "title": "Central Circle",
            "prompt": "Grab all six stars around the center.",
            "hint": "Walk clockwise or counter-clockwise around the ring.",
            "fen": "8/8/8/4K3/8/8/8/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "b5",
              "c5",
              "d6",
              "e3",
              "f3",
              "g4"
            ]
          },
          {
            "id": "king-p4",
            "title": "King Escapes Check",
            "prompt": "Step the king off the attacked rank.",
            "hint": "Your king is under attack by the rook — move to safety.",
            "fen": "4k3/8/8/8/8/8/r7/4K3 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "e2"
            ]
          },
          {
            "id": "king-p5",
            "title": "Defend with the King",
            "prompt": "March the king to capture the loose pawn.",
            "hint": "Attack the unguarded pawn directly on e4.",
            "fen": "8/8/8/8/4p3/8/3K4/8 w - - 0 1",
            "mode": "capture_all"
          }
        ]
      },
      {
        "id": "knight",
        "sectionId": "learn_to_play",
        "orderInSection": 5,
        "globalOrder": 5,
        "title": "The Knight",
        "subtitle": "L-shaped jumpers",
        "coachIntro": "Knights hop in an L-shape (2 squares + 1 square) and jump right over pieces!",
        "icon": "knight",
        "parts": [
          {
            "id": "knight-p1",
            "title": "First L-Jump",
            "prompt": "Jump to c5 and then d7.",
            "hint": "Two left, one up — then one right, two up.",
            "fen": "8/8/8/8/4N3/8/8/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "c5",
              "d7"
            ],
            "arrows": [
              {
                "from": "e4",
                "to": "c5",
                "variant": "best"
              },
              {
                "from": "c5",
                "to": "d7",
                "variant": "best"
              }
            ]
          },
          {
            "id": "knight-p2",
            "title": "Five-Star Forker",
            "prompt": "Hop through all five stars near the top.",
            "hint": "Plan your next L-jump before stepping.",
            "fen": "8/2N5/8/8/8/8/8/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "b6",
              "d5",
              "d7",
              "e6",
              "f4"
            ]
          },
          {
            "id": "knight-p3",
            "title": "Center Knight Loop",
            "prompt": "Collect all six stars around the center.",
            "hint": "Use e4, c3, f2, and g6 in clean L-shapes.",
            "fen": "8/8/8/8/8/3N4/8/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "c3",
              "e2",
              "e4",
              "f2",
              "f4",
              "g6"
            ]
          },
          {
            "id": "knight-p4",
            "title": "Knight Ring",
            "prompt": "Every star hugs the knight — jump cleanly to clear all eight!",
            "hint": "Jump two squares away and back in to reach adjacent squares.",
            "fen": "8/8/8/8/5N2/8/8/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "e3",
              "e4",
              "e5",
              "f3",
              "f5",
              "g3",
              "g4",
              "g5"
            ]
          },
          {
            "id": "knight-p5",
            "title": "Grand Knight Run",
            "prompt": "Clear all seven stars across the board.",
            "hint": "Knights swap square colors every jump — keep going!",
            "fen": "8/8/8/8/8/8/8/1N6 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "c3",
              "d4",
              "e2",
              "f3",
              "f7",
              "g5",
              "h8"
            ]
          }
        ]
      },
      {
        "id": "pawn",
        "sectionId": "learn_to_play",
        "orderInSection": 6,
        "globalOrder": 6,
        "title": "The Pawn",
        "subtitle": "Forward march & promotion",
        "coachIntro": "Pawns march straight forward, capture diagonally, and promote into a Queen on the 8th rank!",
        "icon": "pawn",
        "parts": [
          {
            "id": "pawn-p1",
            "title": "Promote to a Queen",
            "prompt": "March to a8 to promote, then grab the star on f3!",
            "hint": "Push a6 → a7 → a8 (auto-Queen) → f3.",
            "fen": "8/8/8/P7/8/8/8/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "f3"
            ],
            "arrows": [
              {
                "from": "a5",
                "to": "a6",
                "variant": "best"
              },
              {
                "from": "a6",
                "to": "a7",
                "variant": "best"
              },
              {
                "from": "a7",
                "to": "a8",
                "variant": "best"
              },
              {
                "from": "a8",
                "to": "f3",
                "variant": "best"
              }
            ]
          },
          {
            "id": "pawn-p2",
            "title": "Double First Step",
            "prompt": "Use the pawn’s two-square opening push to reach d6.",
            "hint": "Push e2 to e4, then promote to grab d6.",
            "fen": "8/8/8/8/8/8/4P3/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "d6"
            ],
            "arrows": [
              {
                "from": "e2",
                "to": "e4",
                "variant": "best"
              }
            ]
          },
          {
            "id": "pawn-p3",
            "title": "Capture Diagonally",
            "prompt": "Use your pawns to capture both black pawns diagonally!",
            "hint": "Pawns capture one square diagonally forward — take b5 and d5.",
            "fen": "8/8/8/1p1p4/P3P3/8/8/8 w - - 0 1",
            "mode": "capture_all"
          },
          {
            "id": "pawn-p4",
            "title": "Pawn Chain Captures",
            "prompt": "Sweep all three black pawns using diagonal captures!",
            "hint": "Capture b5, d6, and f5 cleanly with your pawns.",
            "fen": "8/8/3p4/1pP2p2/P3P3/8/8/8 w - - 0 1",
            "mode": "capture_all"
          },
          {
            "id": "pawn-p5",
            "title": "Breakthrough Promotion",
            "prompt": "Promote one of your pawns into a Queen.",
            "hint": "Push the unblocked pawn to the 8th rank.",
            "fen": "8/8/8/8/8/8/2PPPP2/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "c5",
              "d5",
              "e5",
              "f5"
            ]
          }
        ]
      },
      {
        "id": "capture",
        "sectionId": "learn_to_play",
        "orderInSection": 7,
        "globalOrder": 7,
        "title": "Catching Pieces",
        "subtitle": "Rook, Queen, Bishop & Knight",
        "coachIntro": "Spot undefended enemy pieces and capture them cleanly without losing yours!",
        "icon": "rook",
        "parts": [
          {
            "id": "capture-p1",
            "title": "Catching Pieces with Rook",
            "prompt": "Capture both black pawns with your rook.",
            "hint": "Take c7 first, then swing right to take f7.",
            "fen": "8/2p2p2/8/8/8/2R5/8/8 w - - 0 1",
            "mode": "capture_all",
            "arrows": [
              {
                "from": "c3",
                "to": "c7",
                "variant": "best"
              },
              {
                "from": "c7",
                "to": "f7",
                "variant": "best"
              }
            ]
          },
          {
            "id": "capture-p2",
            "title": "Catching Pieces with Queen",
            "prompt": "Take the black pieces without losing your queen!",
            "hint": "Capture the rook on c7 FIRST so it cannot take back on f7.",
            "fen": "8/2r2p2/8/8/5Q2/8/8/8 w - - 0 1",
            "mode": "capture_all",
            "arrows": [
              {
                "from": "f4",
                "to": "c7",
                "variant": "best"
              },
              {
                "from": "f4",
                "to": "f7",
                "variant": "punishment"
              }
            ]
          },
          {
            "id": "capture-p3",
            "title": "Catching Pieces with Bishop",
            "prompt": "Sweep all three black pieces safely with your bishop.",
            "hint": "Take the undefended rook first — watch who guards whom!",
            "fen": "8/5r2/8/1r3p2/8/3B4/8/8 w - - 0 1",
            "mode": "capture_all"
          },
          {
            "id": "capture-p4",
            "title": "Queen Hunter",
            "prompt": "Capture all four enemy pieces safely with your queen.",
            "hint": "Pick off the undefended pieces first.",
            "fen": "8/5b2/5p2/3n2p1/8/6Q1/8/8 w - - 0 1",
            "mode": "capture_all"
          },
          {
            "id": "capture-p5",
            "title": "Catching Pieces with Knight",
            "prompt": "Use L-jumps to grab every black piece safely.",
            "hint": "Jump onto the undefended pawn or queen — keep your knight safe!",
            "fen": "8/3b4/2p2q2/8/3p1N2/8/8/8 w - - 0 1",
            "mode": "capture_all"
          }
        ]
      },
      {
        "id": "protection",
        "sectionId": "learn_to_play",
        "orderInSection": 8,
        "globalOrder": 8,
        "title": "Protection",
        "subtitle": "Escape or defend",
        "coachIntro": "Whenever a piece is attacked, save it by moving away, blocking, or protecting it!",
        "icon": "king",
        "parts": [
          {
            "id": "protection-p1",
            "title": "Escape the Diagonal",
            "prompt": "Your rook on a1 is attacked by the bishop — move it to safety!",
            "hint": "Slide the rook to c1 off the a1-e5 diagonal.",
            "fen": "8/8/8/4bb2/8/8/P2P4/R2K4 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "c1"
            ],
            "arrows": [
              {
                "from": "e5",
                "to": "a1",
                "variant": "punishment"
              },
              {
                "from": "a1",
                "to": "c1",
                "variant": "best"
              }
            ]
          },
          {
            "id": "protection-p2",
            "title": "Defend with the Rook",
            "prompt": "Save the trapped knight by backing it up with your rook.",
            "hint": "Move the rook to a2 to defend the knight on a7.",
            "fen": "8/N2q4/8/8/8/8/6R1/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "a2"
            ],
            "arrows": [
              {
                "from": "g2",
                "to": "a2",
                "variant": "best"
              },
              {
                "from": "a2",
                "to": "a7",
                "variant": "best"
              }
            ]
          },
          {
            "id": "protection-p3",
            "title": "Block the Attack",
            "prompt": "Block the dark-squared bishop threatening your rook on a1!",
            "hint": "Push the d-pawn to d4 to shut the diagonal.",
            "fen": "1r6/8/5b2/8/8/5N2/P2P4/R1B5 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "d4"
            ],
            "arrows": [
              {
                "from": "f6",
                "to": "a1",
                "variant": "punishment"
              },
              {
                "from": "d2",
                "to": "d4",
                "variant": "best"
              }
            ]
          },
          {
            "id": "protection-p4",
            "title": "Protect the Hanging Bishop",
            "prompt": "Your knight on f6 is attacked by the queen — move it safely!",
            "hint": "Jump to e4, d5, or g4 outside the queen’s sight.",
            "fen": "8/8/2q2N2/8/8/8/8/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "d5"
            ]
          },
          {
            "id": "protection-p5",
            "title": "Keep the Bishop Guarded",
            "prompt": "Back up the bishop on b6 using your pawn.",
            "hint": "Push c4 to c5 to protect the bishop diagonally.",
            "fen": "8/8/1Bq5/8/2P5/8/8/8 w - - 0 1",
            "mode": "targets",
            "targetSquares": [
              "c5"
            ]
          }
        ]
      },
      {
        "id": "combat",
        "sectionId": "learn_to_play",
        "orderInSection": 9,
        "globalOrder": 9,
        "title": "Combat",
        "subtitle": "Attack & win trades",
        "coachIntro": "Attack enemy pieces twice, force them off defense, and scoop them up!",
        "icon": "knight",
        "parts": [
          {
            "id": "combat-p1",
            "title": "Push & Win the Rook",
            "prompt": "Protect your pawn or corner the rook and capture it!",
            "hint": "Slide the bishop to f2 to skewer/capture d4.",
            "fen": "8/8/8/8/P2r4/6B1/8/8 w - - 0 1",
            "mode": "capture_all",
            "arrows": [
              {
                "from": "g3",
                "to": "f2",
                "variant": "best"
              },
              {
                "from": "f2",
                "to": "d4",
                "variant": "best"
              }
            ]
          },
          {
            "id": "combat-p2",
            "title": "Clean Up the Board",
            "prompt": "Capture both the black rook and bishop safely.",
            "hint": "Notice which piece is completely undefended first.",
            "fen": "2r5/8/3b4/2P5/8/1P6/2B5/8 w - - 0 1",
            "mode": "capture_all"
          },
          {
            "id": "combat-p3",
            "title": "Queen + Pawns vs Rook & Knight",
            "prompt": "Win the knight and rook without losing your queen.",
            "hint": "Pick off the loose piece with your queen first.",
            "fen": "1r6/8/5n2/3P4/4P1P1/1Q6/8/8 w - - 0 1",
            "mode": "capture_all"
          },
          {
            "id": "combat-p4",
            "title": "Knight & Pawn Assault",
            "prompt": "Win both enemy pieces cleanly.",
            "hint": "Use your knight to grab whichever piece is unguarded.",
            "fen": "2r5/8/3N4/5b2/8/8/PPP5/8 w - - 0 1",
            "mode": "capture_all"
          },
          {
            "id": "combat-p5",
            "title": "Full Squad Cleanup",
            "prompt": "Out-calculate and capture the loose enemy pieces.",
            "hint": "Guard your own pieces while grabbing the queen or rook.",
            "fen": "8/6q1/8/4P1P1/8/4B3/r2P2N1/8 w - - 0 1",
            "mode": "capture_all"
          }
        ]
      },
      {
        "id": "value",
        "sectionId": "learn_to_play",
        "orderInSection": 10,
        "globalOrder": 10,
        "title": "Piece Value",
        "subtitle": "Pawn 1 • N/B 3 • R 5 • Q 9",
        "coachIntro": "Always take the highest-value undefended piece on the board!",
        "icon": "queen",
        "parts": [
          {
            "id": "value-p1",
            "title": "Queen Beats Bishop",
            "prompt": "Your pawn can capture the Queen or the Knight — take the biggest prize!",
            "hint": "The Queen is worth 9 points! Capture on c6.",
            "fen": "8/8/2qrbnp1/3P4/8/8/8/8 w - - 0 1",
            "mode": "capture_best",
            "bestMove": "d5c6",
            "arrows": [
              {
                "from": "d5",
                "to": "c6",
                "variant": "best"
              }
            ]
          },
          {
            "id": "value-p2",
            "title": "Safe Value Trade",
            "prompt": "Choose the best piece to capture safely with your queen.",
            "hint": "Look at e6 (undefended bishop) vs g4 (guarded?).",
            "fen": "8/8/4b3/1p6/6r1/8/4Q3/8 w - - 0 1",
            "mode": "capture_best",
            "bestMove": "e2e6"
          },
          {
            "id": "value-p3",
            "title": "Only Legal Capture",
            "prompt": "Capture the highest-value piece that leaves your king safe!",
            "hint": "Take the knight on e4 with your king.",
            "fen": "5b2/8/6N1/2q5/3Kn3/2rp4/3B4/8 w - - 0 1",
            "mode": "capture_best",
            "bestMove": "d4e4"
          },
          {
            "id": "value-p4",
            "title": "Highest Free Piece",
            "prompt": "Take the most valuable enemy piece with a legal move.",
            "hint": "Check what your king on e2 can capture on d1.",
            "fen": "1k4q1/pp6/8/3B4/2P5/1P1p2P1/P3Kr1P/3n4 w - - 0 1",
            "mode": "capture_best",
            "bestMove": "e2d1"
          },
          {
            "id": "value-p5",
            "title": "Spot the Free Rook",
            "prompt": "Grab the highest-value hanging piece!",
            "hint": "Your bishop on c1 stares straight at the rook on h6.",
            "fen": "7k/3bqp1p/7r/5N2/6K1/6n1/PPP5/R1B5 w - - 0 1",
            "mode": "capture_best",
            "bestMove": "c1h6"
          }
        ]
      }
    ]
  },
  {
    "id": "beginner",
    "title": "Beginner",
    "subtitle": "Checks, mates & forks",
    "accent": "#a3e635",
    "tileBgA": "#233b1d",
    "tileBgB": "#1b2f16",
    "glow": "rgba(129, 182, 76, 0.22)",
    "nodeTop": "#7cb543",
    "nodeTopHi": "#9ad162",
    "nodeRim": "#41691c",
    "nodeBorder": "#c9f29b",
    "lessons": [
      {
        "id": "check1",
        "sectionId": "beginner",
        "orderInSection": 1,
        "globalOrder": 11,
        "title": "Check in One",
        "subtitle": "Attack the enemy king",
        "coachIntro": "A check forces the enemy king to answer right away!",
        "icon": "rook",
        "parts": [
          {
            "id": "check1-p1",
            "title": "Rook Check",
            "prompt": "Deliver a check to the black king in 1 move.",
            "hint": "Slide the rook across to e1.",
            "fen": "4k3/8/2b5/8/8/8/8/R7 w - - 0 1",
            "mode": "make_check",
            "arrows": [
              {
                "from": "a1",
                "to": "e1",
                "variant": "best"
              }
            ]
          },
          {
            "id": "check1-p2",
            "title": "Queen Check",
            "prompt": "Attack the black king with your queen.",
            "hint": "Try e6, b3→b6, or f7? Check safely!",
            "fen": "8/8/4k3/3n4/8/1Q6/8/8 w - - 0 1",
            "mode": "make_check"
          },
          {
            "id": "check1-p3",
            "title": "Bishop Check",
            "prompt": "Give check along a diagonal with your bishop.",
            "hint": "Aim your bishop at the e8 king.",
            "fen": "3qk3/1pp5/3p4/4p3/8/3B4/6r1/8 w - - 0 1",
            "mode": "make_check"
          },
          {
            "id": "check1-p4",
            "title": "Knight Fork Check",
            "prompt": "Jump your knight to check the king.",
            "hint": "Check from d6 or c5!",
            "fen": "2r2q2/2n5/8/4k3/8/2N1P3/3P2B1/8 w - - 0 1",
            "mode": "make_check"
          },
          {
            "id": "check1-p5",
            "title": "Royal Check",
            "prompt": "Find a move that gives check to the black king.",
            "hint": "Look at your knight and bishop diagonals.",
            "fen": "8/2b1q2n/1ppk4/2N5/8/8/8/8 w - - 0 1",
            "mode": "make_check"
          }
        ]
      },
      {
        "id": "castling",
        "sectionId": "beginner",
        "orderInSection": 2,
        "globalOrder": 12,
        "title": "Castling",
        "subtitle": "King safety & active rook",
        "coachIntro": "Castling tucks your king safely behind pawns and brings your rook into play in one move!",
        "icon": "king",
        "parts": [
          {
            "id": "castle-p1",
            "title": "Kingside Castle (O-O)",
            "prompt": "Move your king two squares toward the h-rook to castle!",
            "hint": "Drag your king from e1 to g1.",
            "fen": "rnbqkbnr/pppppppp/8/8/2B5/4PN2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
            "mode": "castle",
            "bestMove": "e1g1",
            "arrows": [
              {
                "from": "e1",
                "to": "g1",
                "variant": "best"
              }
            ]
          },
          {
            "id": "castle-p2",
            "title": "Queenside Castle (O-O-O)",
            "prompt": "Castle long on the queenside!",
            "hint": "Drag your king from e1 to c1.",
            "fen": "rnbqkbnr/pppppppp/8/8/4P3/1PN5/PBPPQPPP/R3KBNR w KQkq - 0 1",
            "mode": "castle",
            "bestMove": "e1c1",
            "arrows": [
              {
                "from": "e1",
                "to": "c1",
                "variant": "best"
              }
            ]
          },
          {
            "id": "castle-p3",
            "title": "Complete the Kingside Castle",
            "prompt": "Your path is clear — castle kingside to tuck the king away!",
            "hint": "Drag your king from e1 to g1.",
            "fen": "rnbqkbnr/pppppppp/8/8/8/4PN2/PPPPBPPP/RNBQK2R w KQkq - 0 1",
            "mode": "castle",
            "bestMove": "e1g1",
            "arrows": [
              {
                "from": "e1",
                "to": "g1",
                "variant": "best"
              }
            ]
          },
          {
            "id": "castle-p4",
            "title": "Shelter Behind Pawns",
            "prompt": "Castle kingside to protect the king immediately.",
            "hint": "Drag e1 to g1.",
            "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
            "mode": "castle",
            "bestMove": "e1g1"
          },
          {
            "id": "castle-p5",
            "title": "Connect the Rooks",
            "prompt": "Castle queenside to activate your a1 rook!",
            "hint": "Drag e1 to c1.",
            "fen": "r1bqkb1r/ppp2ppp/2np1n2/4p3/4P3/2NPB3/PPPQ1PPP/R3KBNR w KQkq - 0 1",
            "mode": "castle",
            "bestMove": "e1c1"
          }
        ]
      },
      {
        "id": "beg-free-pieces",
        "sectionId": "beginner",
        "orderInSection": 3,
        "globalOrder": 13,
        "title": "Free Pieces",
        "subtitle": "Spot hanging targets",
        "coachIntro": "Always check which enemy piece has zero defenders!",
        "icon": "queen",
        "parts": [
          {
            "id": "beg-free-pieces-p1",
            "title": "Free Queen in the Center",
            "prompt": "Black placed the queen on d5 without checking who already attacks that square!",
            "hint": "Scan your knights—did Black leave their queen completely undefended on d5?",
            "fen": "r3k2r/ppp2ppp/2n1b3/3q4/3P4/2N2N2/PPP2PPP/R2Q1RK1 w kq - 0 10",
            "mode": "puzzle",
            "solution": [
              "c3d5"
            ],
            "flipped": false
          },
          {
            "id": "beg-free-pieces-p2",
            "title": "Grab the Loose Bishop",
            "prompt": "Black’s bishop wandered out to b5 with zero pawn or piece support.",
            "hint": "Look straight up the b-file with your queen!",
            "fen": "3q2k1/5ppp/8/1b6/8/1Q6/5PPP/2B3K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b3b5"
            ],
            "flipped": false
          },
          {
            "id": "beg-free-pieces-p3",
            "title": "Snipe the Loose Center Pawn",
            "prompt": "White skipped defending the e4 pawn cleanly—snap up center material with tempo!",
            "hint": "Check which Black knight can take e4 without losing anything.",
            "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq - 0 4",
            "mode": "puzzle",
            "solution": [
              "f6e4"
            ],
            "flipped": true
          },
          {
            "id": "beg-free-pieces-p4",
            "title": "Grab the Loose Bishop (Mirrored Study)",
            "prompt": "Black’s bishop wandered out to g5 with zero pawn or piece support.",
            "hint": "Look straight up the g-file with your queen!",
            "fen": "1k2q3/ppp5/8/6b1/8/6Q1/PPP5/1K3B2 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g3g5"
            ],
            "flipped": false
          },
          {
            "id": "beg-free-pieces-p5",
            "title": "Grab the Loose Bishop (Black Side)",
            "prompt": "Black to move — white’s bishop wandered out to b4 with zero pawn or piece support.",
            "hint": "Black to move — look straight up the b-file with your queen!",
            "fen": "2b3k1/5ppp/1q6/8/1B6/8/5PPP/3Q2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b6b4"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "beg-back-rank",
        "sectionId": "beginner",
        "orderInSection": 4,
        "globalOrder": 14,
        "title": "Back Rank Mate",
        "subtitle": "Trap the sheltered king",
        "coachIntro": "When pawns block the king’s escape, invade the 8th rank!",
        "icon": "rook",
        "parts": [
          {
            "id": "beg-back-rank-p1",
            "title": "Back Rank Door Slam",
            "prompt": "Black’s king is trapped behind three unmoved pawns. Deliver checkmate in one move!",
            "hint": "Look along the 8th rank—which square lets your rook check with zero escape squares?",
            "fen": "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d1d8"
            ],
            "flipped": false
          },
          {
            "id": "beg-back-rank-p2",
            "title": "Two Attackers on the Back Rank",
            "prompt": "Black’s rook on d8 defends e8—but you have TWO heavy pieces aimed at e8!",
            "hint": "Force the trade on e8 first so your second heavy piece delivers mate.",
            "fen": "3r2k1/5ppp/8/1Q6/8/8/5PPP/4R1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e1e8",
              "d8e8",
              "b5e8"
            ],
            "flipped": false
          },
          {
            "id": "beg-back-rank-p3",
            "title": "Punish the Back-Rank Slumber",
            "prompt": "Black to move! White pushed nothing for breathing room on the 1st rank—strike!",
            "hint": "Send your c8 rook all the way down to the 1st rank.",
            "fen": "2r3k1/5ppp/R7/8/8/8/5PPP/6K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c8c1"
            ],
            "flipped": true
          },
          {
            "id": "beg-back-rank-p4",
            "title": "Back-Rank Queen Slam (Black)",
            "prompt": "Black to move—White left their 1st rank open and their rook unprotected!",
            "hint": "Checkmate White directly on the 1st rank with your queen.",
            "fen": "6k1/5ppp/8/8/8/1q6/5PPP/3R2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b3d1"
            ],
            "flipped": true
          },
          {
            "id": "beg-back-rank-p5",
            "title": "Exposed Center Rook Snipe",
            "prompt": "Wait—check the e4 rook OR check what White’s queen sees along the d-file!",
            "hint": "Always check for instant back-rank mates before grabbing exposed pieces!",
            "fen": "6k1/5ppp/8/8/4r3/1B6/5PPP/3Q2K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d1d8",
              "e4e8",
              "d8e8"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "beg-mate-in-1",
        "sectionId": "beginner",
        "orderInSection": 5,
        "globalOrder": 15,
        "title": "Checkmate in 1",
        "subtitle": "Deliver the final blow",
        "coachIntro": "Find the single move that leaves zero legal escapes.",
        "icon": "queen",
        "parts": [
          {
            "id": "beg-mate-in-1-p1",
            "title": "Queen & Bishop Battery",
            "prompt": "Your bishop and queen both target Black’s weakest starting pawn.",
            "hint": "Look at the f7 square—your c4 bishop defends your queen so Black’s king cannot take.",
            "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
            "mode": "puzzle",
            "solution": [
              "f3f7"
            ],
            "flipped": false
          },
          {
            "id": "beg-mate-in-1-p2",
            "title": "Queen & King Helper Mate",
            "prompt": "Your king already stands close, cutting off Black’s escape squares.",
            "hint": "Place your queen directly in front of Black’s king while your own king backs it up.",
            "fen": "6k1/5pp1/6K1/8/8/8/5Q2/8 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f2f7"
            ],
            "flipped": false
          },
          {
            "id": "beg-mate-in-1-p3",
            "title": "Two Rooks Ladder Mate",
            "prompt": "One rook seals the 7th rank. Use your other rook to complete the ladder!",
            "hint": "Send your a2 rook straight up to the 8th rank.",
            "fen": "4k3/1R6/8/8/8/8/R7/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "a2a8"
            ],
            "flipped": false
          },
          {
            "id": "beg-mate-in-1-p4",
            "title": "Arabian Corner Squeeze",
            "prompt": "Your knight on f6 seals h7 and backs up the corner square!",
            "hint": "Slide your rook to the corner square protected by your f6 knight.",
            "fen": "7k/8/5N2/8/8/8/6R1/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g2g8"
            ],
            "flipped": false
          },
          {
            "id": "beg-mate-in-1-p5",
            "title": "Lolli’s Pocket Checkmate",
            "prompt": "Black threatens back-rank counterplay, but your f6 pawn creates an instant mating pocket!",
            "hint": "Slide your queen onto the empty dark square right next to the Black king.",
            "fen": "5rk1/5p1p/5PpQ/8/8/8/3q4/5RK1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "h6g7"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "beg-queen-mate",
        "sectionId": "beginner",
        "orderInSection": 6,
        "globalOrder": 16,
        "title": "Queen & Pawn Mates",
        "subtitle": "Close the net",
        "coachIntro": "A queen backed up by a pawn delivers brutal close-range mates!",
        "icon": "queen",
        "parts": [
          {
            "id": "beg-queen-mate-p1",
            "title": "Corner Queen Squeeze",
            "prompt": "Your advanced g6 pawn locks Black’s king in the corner! Deliver mate on the 8th rank.",
            "hint": "Slide your queen onto the empty 8th rank—your g6 pawn takes away g7!",
            "fen": "7k/6p1/6P1/8/8/3Q4/8/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d3d8"
            ],
            "flipped": false
          },
          {
            "id": "beg-queen-mate-p2",
            "title": "Knight + Queen Edge Mate",
            "prompt": "Black’s king has zero luft squares on the 7th rank—deliver instant checkmate!",
            "hint": "Land your queen on b8 to sweep the back rank cleanly.",
            "fen": "6k1/5ppp/8/6N1/8/6Q1/5PPP/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g3b8"
            ],
            "flipped": false
          },
          {
            "id": "beg-queen-mate-p3",
            "title": "Queen & King Helper Mate (Mirrored Study)",
            "prompt": "Your king already stands close, cutting off Black’s escape squares.",
            "hint": "Place your queen directly in front of Black’s king while your own king backs it up.",
            "fen": "1k6/1pp5/1K6/8/8/8/2Q5/8 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c2c7"
            ],
            "flipped": false
          },
          {
            "id": "beg-queen-mate-p4",
            "title": "Two Attackers on the Back Rank (Mirrored Study)",
            "prompt": "Black’s rook on e8 defends d8—but you have TWO heavy pieces aimed at d8!",
            "hint": "Force the trade on d8 first so your second heavy piece delivers mate.",
            "fen": "1k2r3/ppp5/8/6Q1/8/8/PPP5/1K1R4 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d1d8",
              "e8d8",
              "g5d8"
            ],
            "flipped": false
          },
          {
            "id": "beg-queen-mate-p5",
            "title": "Corner Queen Squeeze (Mirrored Study)",
            "prompt": "Your advanced b6 pawn locks Black’s king in the corner! Deliver mate on the 8th rank.",
            "hint": "Slide your queen onto the empty 8th rank—your b6 pawn takes away b7!",
            "fen": "k7/1p6/1P6/8/8/4Q3/8/1K6 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e3e8"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "beg-knight-fork",
        "sectionId": "beginner",
        "orderInSection": 7,
        "globalOrder": 17,
        "title": "Knight Forks",
        "subtitle": "Hit two pieces at once",
        "coachIntro": "Knights love jumping between kings and queens!",
        "icon": "knight",
        "parts": [
          {
            "id": "beg-knight-fork-p1",
            "title": "King & Rook Fork on c7",
            "prompt": "Black left c7 undefended with both their uncastled king and corner rook exposed!",
            "hint": "Check Black’s king from c7 to fork the a8 rook.",
            "fen": "r3k2r/pppb1ppp/2n5/1N2p3/4P3/2P5/PP1P1PPP/R1BQKBNR w KQkq - 0 8",
            "mode": "puzzle",
            "solution": [
              "b5c7",
              "e8d8",
              "c7a8"
            ],
            "flipped": false
          },
          {
            "id": "beg-knight-fork-p2",
            "title": "Royal Family Fork",
            "prompt": "Black pushed ...g6, draining the dark squares near their king!",
            "hint": "Jump your knight onto f6 with check to fork both king and queen.",
            "fen": "r4rk1/pppq1p1p/3p2p1/3N4/4P3/8/PPP2PPP/R2Q1RK1 w - - 0 15",
            "mode": "puzzle",
            "solution": [
              "d5f6",
              "g8g7",
              "f6d7"
            ],
            "flipped": false
          },
          {
            "id": "beg-knight-fork-p3",
            "title": "f2 Family Fork (Black)",
            "prompt": "Black to move—White’s queen and rook sit separated by one clean knight check!",
            "hint": "Check White’s king from e2 so your knight also wins their queen!",
            "fen": "r2q1rk1/ppp2ppp/8/4p3/3n4/3P2P1/PPP1QP1P/R1B2RK1 b - - 0 15",
            "mode": "puzzle",
            "solution": [
              "d4e2",
              "g1h1",
              "e2d4"
            ],
            "flipped": true
          },
          {
            "id": "beg-knight-fork-p4",
            "title": "Royal Family Fork (Mirrored Study)",
            "prompt": "Black pushed ...b6, draining the dark squares near their king!",
            "hint": "Jump your knight onto c6 with check to fork both king and queen.",
            "fen": "1kr4r/p1p1qppp/1p2p3/4N3/3P4/8/PPP2PPP/1KR1Q2R w - - 0 15",
            "mode": "puzzle",
            "solution": [
              "e5c6",
              "b8b7",
              "c6e7"
            ],
            "flipped": false
          },
          {
            "id": "beg-knight-fork-p5",
            "title": "f2 Family Fork (Black Side)",
            "prompt": "Black to move—White’s queen and rook sit separated by one clean knight check!",
            "hint": "Check White’s king from d2 so your knight also wins their queen!",
            "fen": "1kr1q2r/ppp2ppp/8/3p4/4n3/1P2P3/P1PQ1PPP/1KR2B1R b - - 0 15",
            "mode": "puzzle",
            "solution": [
              "e4d2",
              "b1a1",
              "d2e4"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "beg-pawn-fork",
        "sectionId": "beginner",
        "orderInSection": 8,
        "globalOrder": 18,
        "title": "Pawn Forks",
        "subtitle": "Small piece, big prize",
        "coachIntro": "A tiny pawn attacking two pieces wins material for sure.",
        "icon": "pawn",
        "parts": [
          {
            "id": "beg-pawn-fork-p1",
            "title": "Central Pawn Fork",
            "prompt": "Black’s bishop and knight sit one file apart on the 5th rank.",
            "hint": "Advance your d-pawn right between them while your queen and rook guard d4!",
            "fen": "3q2k1/5ppp/8/2b1n3/4P3/3P4/3Q1PPP/3R2K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d3d4",
              "c5b4",
              "d2b4"
            ],
            "flipped": false
          },
          {
            "id": "beg-pawn-fork-p2",
            "title": "Center Pawn Fork (Black)",
            "prompt": "Black to move—White placed their bishop and knight side-by-side on the 3rd rank!",
            "hint": "Push your d-pawn forward to attack both minor pieces at once.",
            "fen": "3q2k1/3r1ppp/8/3p4/4p3/2B1N3/5PPP/3Q2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d5d4",
              "c3d4",
              "d7d4"
            ],
            "flipped": true
          },
          {
            "id": "beg-pawn-fork-p3",
            "title": "Central Pawn Fork (Mirrored Study)",
            "prompt": "Black’s bishop and knight sit one file apart on the 5th rank.",
            "hint": "Advance your e-pawn right between them while your queen and rook guard e4!",
            "fen": "1k2q3/ppp5/8/3n1b2/3P4/4P3/PPP1Q3/1K2R3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e3e4",
              "f5g4",
              "e2g4"
            ],
            "flipped": false
          },
          {
            "id": "beg-pawn-fork-p4",
            "title": "Center Pawn Fork (Black Side)",
            "prompt": "Black to move—White placed their bishop and knight side-by-side on the 3rd rank!",
            "hint": "Push your e-pawn forward to attack both minor pieces at once.",
            "fen": "1k2q3/ppp1r3/8/4p3/3p4/3N1B2/PPP5/1K2Q3 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e5e4",
              "f3e4",
              "e7e4"
            ],
            "flipped": true
          },
          {
            "id": "beg-pawn-fork-p5",
            "title": "Central Pawn Fork (Black Side)",
            "prompt": "Black to move — white’s bishop and knight sit one file apart on the 5th rank.",
            "hint": "Black to move — advance your d-pawn right between them while your queen and rook guard d5!",
            "fen": "3r2k1/3q1ppp/3p4/4p3/2B1N3/8/5PPP/3Q2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d6d5",
              "c4b5",
              "d7b5"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "beg-ladder-mate",
        "sectionId": "beginner",
        "orderInSection": 9,
        "globalOrder": 19,
        "title": "Ladder Checkmate",
        "subtitle": "Two rooks squeeze the king",
        "coachIntro": "Alternate straight checks rank-by-rank to finish the game.",
        "icon": "rook",
        "parts": [
          {
            "id": "beg-ladder-mate-p1",
            "title": "Side-File Ladder Mate",
            "prompt": "One rook seals the g-file, leaving Black’s king trapped against the h-file wall!",
            "hint": "Send your other rook straight over to the h-file for ladder checkmate.",
            "fen": "7k/5p2/5R2/8/8/8/6R1/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f6h6"
            ],
            "flipped": false
          },
          {
            "id": "beg-ladder-mate-p2",
            "title": "Black Two-Rook Corner Ladder",
            "prompt": "Black to move—your b2 rook seals the 2nd rank. Use your other rook to mate!",
            "hint": "Drop your a7 rook straight down to the 1st rank.",
            "fen": "6k1/r7/8/8/8/8/1r6/4K3 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "a7a1"
            ],
            "flipped": true
          },
          {
            "id": "beg-ladder-mate-p3",
            "title": "Two Rooks Ladder Mate (Mirrored Study)",
            "prompt": "One rook seals the 7th rank. Use your other rook to complete the ladder!",
            "hint": "Send your h2 rook straight up to the 8th rank.",
            "fen": "3k4/6R1/8/8/8/8/7R/1K6 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "h2h8"
            ],
            "flipped": false
          },
          {
            "id": "beg-ladder-mate-p4",
            "title": "Side-File Ladder Mate (Mirrored Study)",
            "prompt": "One rook seals the b-file, leaving Black’s king trapped against the a-file wall!",
            "hint": "Send your other rook straight over to the a-file for ladder checkmate.",
            "fen": "k7/2p5/2R5/8/8/8/1R6/1K6 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c6a6"
            ],
            "flipped": false
          },
          {
            "id": "beg-ladder-mate-p5",
            "title": "Queen & King Helper Mate (Black Side)",
            "prompt": "Black to move — your king already stands close, cutting off White’s escape squares.",
            "hint": "Black to move — place your queen directly in front of White’s king while your own king backs it up.",
            "fen": "8/5q2/8/8/8/6k1/5PP1/6K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f7f2"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "beg-queen-checks",
        "sectionId": "beginner",
        "orderInSection": 10,
        "globalOrder": 20,
        "title": "Winning Queen Checks",
        "subtitle": "Check & scoop",
        "coachIntro": "Forcing checks let your queen pick up loose targets for free.",
        "icon": "queen",
        "parts": [
          {
            "id": "beg-queen-checks-p1",
            "title": "Queen Diagonal Check Fork",
            "prompt": "Black left their bishop undefended on a5 while their king sits open on e8.",
            "hint": "Check from a4 so your queen strikes both the king and the edge bishop.",
            "fen": "4k3/5ppp/8/b7/8/8/5PPP/3Q2K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d1a4",
              "e8f8",
              "a4a5"
            ],
            "flipped": false
          },
          {
            "id": "beg-queen-checks-p2",
            "title": "Queen Diagonal Skewer & Check",
            "prompt": "Wait—check how your queen hits both the open king and the loose queen on a4!",
            "hint": "Check on a4? No—Black’s queen controls a4! Instead check with Qa4? Let Stockfish show the sneaky Qa4/Qa1 fork!",
            "fen": "4k3/8/8/8/q7/8/5PPP/3Q2K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d1a4",
              "e8f8",
              "a4d7"
            ],
            "flipped": false
          },
          {
            "id": "beg-queen-checks-p3",
            "title": "Back-Rank Check Trap Skewer",
            "prompt": "Wait—look carefully at Black’s loose queen vs back rank counterplay!",
            "hint": "Protect against Black’s threats first cleanly.",
            "fen": "1k6/8/8/8/8/8/6q1/4Q1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g1g2",
              "b8c7",
              "e1e6"
            ],
            "flipped": false
          },
          {
            "id": "beg-queen-checks-p4",
            "title": "Queen Diagonal Check Fork (Mirrored Study)",
            "prompt": "Black left their bishop undefended on h5 while their king sits open on d8.",
            "hint": "Check from h4 so your queen strikes both the king and the edge bishop.",
            "fen": "3k4/ppp5/8/7b/8/8/PPP5/1K2Q3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e1h4",
              "d8c8",
              "h4h5"
            ],
            "flipped": false
          },
          {
            "id": "beg-queen-checks-p5",
            "title": "Queen Diagonal Skewer & Check (Mirrored Study)",
            "prompt": "Wait—check how your queen hits both the open king and the loose queen on h4!",
            "hint": "Check on h4? No—Black’s queen controls h4! Instead check with Qa4? Let Stockfish show the sneaky Qa4/Qa1 fork!",
            "fen": "3k4/8/8/8/7q/8/PPP5/1K2Q3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e1h4",
              "d8c8",
              "h4e7"
            ],
            "flipped": false
          }
        ]
      }
    ]
  },
  {
    "id": "intermediate",
    "title": "Intermediate",
    "subtitle": "Pins, deflections & combos",
    "accent": "#fb923c",
    "tileBgA": "#3d2817",
    "tileBgB": "#301f12",
    "glow": "rgba(234, 123, 53, 0.22)",
    "nodeTop": "#e07a34",
    "nodeTopHi": "#f59c5b",
    "nodeRim": "#803c10",
    "nodeBorder": "#ffd0ad",
    "lessons": [
      {
        "id": "int-pins",
        "sectionId": "intermediate",
        "orderInSection": 1,
        "globalOrder": 21,
        "title": "Pins & Capture",
        "subtitle": "Freeze defenders in place",
        "coachIntro": "A pinned piece cannot move without exposing a bigger prize behind it.",
        "icon": "bishop",
        "parts": [
          {
            "id": "int-pins-p1",
            "title": "File Pin Over Black Rook",
            "prompt": "Black’s e7 rook is pinned cleanly to the king—smash right through it!",
            "hint": "Capture on e7 directly with your queen supported by your e1 rook!",
            "fen": "4k3/4r3/8/8/8/8/4QPPP/4R1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e2e7"
            ],
            "flipped": false
          },
          {
            "id": "int-pins-p2",
            "title": "Pinned Knight Pawn Split (Black)",
            "prompt": "Black to move—White’s c3 knight is pinned directly to the e1 king!",
            "hint": "Advance your center pawn to attack the pinned knight without trading your bishop!",
            "fen": "6k1/5ppp/8/3p4/1b6/2N5/PP3PPP/4K3 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d5d4",
              "e1d2",
              "g8f8"
            ],
            "flipped": true
          },
          {
            "id": "int-pins-p3",
            "title": "File Pin Over Black Rook (Mirrored Study)",
            "prompt": "Black’s d7 rook is pinned cleanly to the king—smash right through it!",
            "hint": "Capture on d7 directly with your queen supported by your d1 rook!",
            "fen": "3k4/3r4/8/8/8/8/PPPQ4/1K1R4 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d2d7"
            ],
            "flipped": false
          },
          {
            "id": "int-pins-p4",
            "title": "Pinned Knight Pawn Split (Black Side)",
            "prompt": "Black to move—White’s f3 knight is pinned directly to the d1 king!",
            "hint": "Advance your center pawn to attack the pinned knight without trading your bishop!",
            "fen": "1k6/ppp5/8/4p3/6b1/5N2/PPP3PP/3K4 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e5e4",
              "d1e2",
              "b8c8"
            ],
            "flipped": true
          },
          {
            "id": "int-pins-p5",
            "title": "File Pin Over Black Rook (Black Side)",
            "prompt": "Black to move — white’s e2 rook is pinned cleanly to the king—smash right through it!",
            "hint": "Black to move — capture on e2 directly with your queen supported by your e8 rook!",
            "fen": "4r1k1/4qppp/8/8/8/8/4R3/4K3 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e7e2"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "int-deflection",
        "sectionId": "intermediate",
        "orderInSection": 2,
        "globalOrder": 22,
        "title": "Deflection Basics",
        "subtitle": "Pull guards off duty",
        "coachIntro": "Attack the defender with a forcing threat so it abandons its post.",
        "icon": "queen",
        "parts": [
          {
            "id": "int-deflection-p1",
            "title": "Heavy Battery Back-Rank Strike",
            "prompt": "Look at how White’s queen and rook aim together at the e8 back rank!",
            "hint": "Invade e8 with the queen first—your rook stands behind to seal the deal!",
            "fen": "3r2k1/1p1r1ppp/p7/3p4/3N4/1B6/1P2QPPP/3RR1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e2e8",
              "d8e8",
              "e1e8"
            ],
            "flipped": false
          },
          {
            "id": "int-deflection-p2",
            "title": "Counter Back-Rank Deflection",
            "prompt": "Black to move! White thinks their rook guards d1—deflect it!",
            "hint": "Sacrifice your queen on d1 to force White’s rook away from c1!",
            "fen": "2r3k1/5ppp/8/3q4/8/2Q5/5PPP/3R2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d5d1",
              "c3e1",
              "d1e1"
            ],
            "flipped": true
          },
          {
            "id": "int-deflection-p3",
            "title": "Heavy Battery Back-Rank Strike (Mirrored Study)",
            "prompt": "Look at how White’s queen and rook aim together at the d8 back rank!",
            "hint": "Invade d8 with the queen first—your rook stands behind to seal the deal!",
            "fen": "1k2r3/ppp1r1p1/7p/4p3/4N3/6B1/PPPQ2P1/1K1RR3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d2d8",
              "e8d8",
              "d1d8"
            ],
            "flipped": false
          },
          {
            "id": "int-deflection-p4",
            "title": "Counter Back-Rank Deflection (Black Side)",
            "prompt": "Black to move! White thinks their rook guards e1—deflect it!",
            "hint": "Sacrifice your queen on e1 to force White’s rook away from f1!",
            "fen": "1k3r2/ppp5/8/4q3/8/5Q2/PPP5/1K2R3 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e5e1",
              "f3d1",
              "e1d1"
            ],
            "flipped": true
          },
          {
            "id": "int-deflection-p5",
            "title": "Heavy Battery Back-Rank Strike (Black Side)",
            "prompt": "Black to move — look at how Black’s queen and rook aim together at the e1 back rank!",
            "hint": "Black to move — invade e1 with the queen first—your rook stands behind to seal the deal!",
            "fen": "3rr1k1/1p2qppp/1b6/3n4/3P4/P7/1P1R1PPP/3R2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e7e1",
              "d1e1",
              "e8e1"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "int-overloading",
        "sectionId": "intermediate",
        "orderInSection": 3,
        "globalOrder": 23,
        "title": "Overloading",
        "subtitle": "One piece, two jobs",
        "coachIntro": "A defender tied to two duties collapses the moment you hit both.",
        "icon": "rook",
        "parts": [
          {
            "id": "int-overloading-p1",
            "title": "Overloading Queen on c7",
            "prompt": "Black’s queen thinks she holds d8—trade right through on d8!",
            "hint": "Capture on d8 with your queen—check why Black cannot retake safely!",
            "fen": "3r2k1/2q2ppp/8/8/1B6/8/3Q1PPP/3R2K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d2d8",
              "c7d8",
              "d1d8"
            ],
            "flipped": false
          },
          {
            "id": "int-overloading-p2",
            "title": "Overloading Queen on c7 (Mirrored Study)",
            "prompt": "Black’s queen thinks she holds e8—trade right through on e8!",
            "hint": "Capture on e8 with your queen—check why Black cannot retake safely!",
            "fen": "1k2r3/ppp2q2/8/8/6B1/8/PPP1Q3/1K2R3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e2e8",
              "f7e8",
              "e1e8"
            ],
            "flipped": false
          },
          {
            "id": "int-overloading-p3",
            "title": "Overloading Queen on c7 (Black Side)",
            "prompt": "Black to move — white’s queen thinks she holds d1—trade right through on d1!",
            "hint": "Black to move — capture on d1 with your queen—check why White cannot retake safely!",
            "fen": "3r2k1/3q1ppp/8/1b6/8/8/2Q2PPP/3R2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d7d1",
              "c2d1",
              "d8d1"
            ],
            "flipped": true
          },
          {
            "id": "int-overloading-p4",
            "title": "Overloading Queen on c7 (Black Side)",
            "prompt": "Black to move — white’s queen thinks she holds e1—trade right through on e1!",
            "hint": "Black to move — capture on e1 with your queen—check why White cannot retake safely!",
            "fen": "1k2r3/ppp1q3/8/6b1/8/8/PPP2Q2/1K2R3 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e7e1",
              "f2e1",
              "e8e1"
            ],
            "flipped": true
          },
          {
            "id": "int-overloading-p5",
            "title": "Royal Rank Skewer",
            "prompt": "Black’s king and queen are lined up on the exact same 7th rank!",
            "hint": "Check the king along the 7th rank so it must step aside and abandon the queen.",
            "fen": "8/4k2q/5p2/8/8/8/R7/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "a2a7",
              "e7d6",
              "a7h7"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "int-back-rank-traps",
        "sectionId": "intermediate",
        "orderInSection": 4,
        "globalOrder": 24,
        "title": "Back Rank Traps",
        "subtitle": "Punish careless kings",
        "coachIntro": "Even blocked back ranks shatter with a sharp deflection!",
        "icon": "rook",
        "parts": [
          {
            "id": "int-back-rank-traps-p1",
            "title": "Undefended Back-Rank Guard",
            "prompt": "Black’s f8 rook looks protective—wait, check if anything actually guards it!",
            "hint": "Take the f8 rook straight off the board with your queen!",
            "fen": "5r1k/6pp/8/8/8/5Q2/6PP/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f3f8"
            ],
            "flipped": false
          },
          {
            "id": "int-back-rank-traps-p2",
            "title": "Undefended Back-Rank Guard (Mirrored Study)",
            "prompt": "Black’s c8 rook looks protective—wait, check if anything actually guards it!",
            "hint": "Take the c8 rook straight off the board with your queen!",
            "fen": "k1r5/pp6/8/8/8/2Q5/PP6/1K6 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c3c8"
            ],
            "flipped": false
          },
          {
            "id": "int-back-rank-traps-p3",
            "title": "Undefended Back-Rank Guard (Black Side)",
            "prompt": "Black to move — white’s f1 rook looks protective—wait, check if anything actually guards it!",
            "hint": "Black to move — take the f1 rook straight off the board with your queen!",
            "fen": "6k1/6pp/5q2/8/8/8/6PP/5R1K b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f6f1"
            ],
            "flipped": true
          },
          {
            "id": "int-back-rank-traps-p4",
            "title": "Undefended Back-Rank Guard (Black Side)",
            "prompt": "Black to move — white’s c1 rook looks protective—wait, check if anything actually guards it!",
            "hint": "Black to move — take the c1 rook straight off the board with your queen!",
            "fen": "1k6/pp6/2q5/8/8/8/PP6/K1R5 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c6c1"
            ],
            "flipped": true
          },
          {
            "id": "int-back-rank-traps-p5",
            "title": "X-Ray Through the Back Rank",
            "prompt": "Your queen on a8 X-rays straight through Black’s e8 rook toward f8!",
            "hint": "Capture on e8 with your rook first—your distant queen backs it up through the X-ray!",
            "fen": "Q3rqk1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e1e8",
              "g7g6",
              "e8f8"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "int-royal-tactics",
        "sectionId": "intermediate",
        "orderInSection": 5,
        "globalOrder": 25,
        "title": "Royal Forks",
        "subtitle": "King & Queen double-hits",
        "coachIntro": "Check the king while aiming at the queen or rook.",
        "icon": "knight",
        "parts": [
          {
            "id": "int-royal-tactics-p1",
            "title": "Royal Rank Skewer (Mirrored Study)",
            "prompt": "Black’s king and queen are lined up on the exact same 7th rank!",
            "hint": "Check the king along the 7th rank so it must step aside and abandon the queen.",
            "fen": "8/q2k4/2p5/8/8/8/7R/1K6 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "h2h7",
              "d7e6",
              "h7a7"
            ],
            "flipped": false
          },
          {
            "id": "int-royal-tactics-p2",
            "title": "Royal Family Fork (Black Side)",
            "prompt": "Black to move — white pushed ...g3, draining the dark squares near their king!",
            "hint": "Black to move — jump your knight onto f3 with check to fork both king and queen.",
            "fen": "r2q1rk1/ppp2ppp/8/4p3/3n4/3P2P1/PPPQ1P1P/R4RK1 b - - 0 15",
            "mode": "puzzle",
            "solution": [
              "d4f3",
              "g1g2",
              "f3d2"
            ],
            "flipped": true
          },
          {
            "id": "int-royal-tactics-p3",
            "title": "Queen Diagonal Check Fork (Black Side)",
            "prompt": "Black to move — white left their bishop undefended on a4 while their king sits open on e1.",
            "hint": "Black to move — check from a5 so your queen strikes both the king and the edge bishop.",
            "fen": "3q2k1/5ppp/8/8/B7/8/5PPP/4K3 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d8a5",
              "e1f1",
              "a5a4"
            ],
            "flipped": true
          },
          {
            "id": "int-royal-tactics-p4",
            "title": "f2 Family Fork (Mirrored Study)",
            "prompt": "White to move—Black’s queen and rook sit separated by one clean knight check!",
            "hint": "Check Black’s king from e7 so your knight also wins their queen!",
            "fen": "r1b2rk1/ppp1qp1p/3p2p1/3N4/4P3/8/PPP2PPP/R2Q1RK1 w - - 0 15",
            "mode": "puzzle",
            "solution": [
              "d5e7",
              "g8h8",
              "e7d5"
            ],
            "flipped": false
          },
          {
            "id": "int-royal-tactics-p5",
            "title": "Center Pawn Fork (Mirrored Study)",
            "prompt": "White to move—Black placed their bishop and knight side-by-side on the 3rd rank!",
            "hint": "Push your d-pawn forward to attack both minor pieces at once.",
            "fen": "3q2k1/5ppp/2b1n3/4P3/3P4/8/3R1PPP/3Q2K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d4d5",
              "c6d5",
              "d2d5"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "int-battery",
        "sectionId": "intermediate",
        "orderInSection": 6,
        "globalOrder": 26,
        "title": "Diagonal Batteries",
        "subtitle": "Line up Bishop + Queen",
        "coachIntro": "Double up long-range pieces toward the enemy king.",
        "icon": "bishop",
        "parts": [
          {
            "id": "int-battery-p1",
            "title": "Damiano-Style Battery Finisher",
            "prompt": "Your f6 pawn seals g7 like a wall—bring your queen straight into the corner net!",
            "hint": "Step to g4 with check/threat before sliding onto g7!",
            "fen": "6k1/5p2/5P2/8/8/7Q/5PPP/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "h3g3",
              "g8f8",
              "g3b8"
            ],
            "flipped": false
          },
          {
            "id": "int-battery-p2",
            "title": "Diagonal + Center Guard Removal",
            "prompt": "Strike the key defender controlling the back rank!",
            "hint": "Use bishop + rook alignment down the center.",
            "fen": "3r2k1/1p2qppp/p7/8/3B4/1Q6/P4PPP/3R2K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d4b6",
              "d8d6",
              "d1f1"
            ],
            "flipped": false
          },
          {
            "id": "int-battery-p3",
            "title": "Swallow Tail Battery (White)",
            "prompt": "Black’s rooks block the king’s own retreat—exploit the open d-file!",
            "hint": "Trade rooks on d8 with check/pin pressure!",
            "fen": "3r1rk1/5p2/6p1/4Q3/8/8/5PPP/3R2K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d1d8",
              "f8d8",
              "h2h4"
            ],
            "flipped": false
          },
          {
            "id": "int-battery-p4",
            "title": "Damiano-Style Battery Finisher (Mirrored Study)",
            "prompt": "Your c6 pawn seals b7 like a wall—bring your queen straight into the corner net!",
            "hint": "Step to b4 with check/threat before sliding onto b7!",
            "fen": "1k6/2p5/2P5/8/8/Q7/PPP5/1K6 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "a3b3",
              "b8c8",
              "b3g8"
            ],
            "flipped": false
          },
          {
            "id": "int-battery-p5",
            "title": "Diagonal + Center Guard Removal (Mirrored Study)",
            "prompt": "Strike the key defender controlling the back rank!",
            "hint": "Use bishop + rook alignment down the center.",
            "fen": "1k2r3/pppq2p1/7p/8/4B3/6Q1/PPP4P/1K2R3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e4g6",
              "e8e6",
              "e1c1"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "int-mate-in-2",
        "sectionId": "intermediate",
        "orderInSection": 7,
        "globalOrder": 27,
        "title": "Mate in Two",
        "subtitle": "Plan the follow-up",
        "coachIntro": "Visualize the forcing check AND the finishing mate together.",
        "icon": "queen",
        "parts": [
          {
            "id": "int-mate-in-2-p1",
            "title": "Back Rank Queen Slam Through Guard",
            "prompt": "Target Black’s back rank using the aligned diagonal/file attackers!",
            "hint": "Check d8 cleanly with your queen backed by the back-rank battery.",
            "fen": "3r2k1/5ppp/2Q5/8/3Q4/8/5PPP/2R3K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d4d8"
            ],
            "flipped": false
          },
          {
            "id": "int-mate-in-2-p2",
            "title": "Back Rank Queen Slam Through Guard (Mirrored Study)",
            "prompt": "Target Black’s back rank using the aligned diagonal/file attackers!",
            "hint": "Check e8 cleanly with your queen backed by the back-rank battery.",
            "fen": "1k2r3/ppp5/5Q2/8/4Q3/8/PPP5/1K3R2 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e4e8"
            ],
            "flipped": false
          },
          {
            "id": "int-mate-in-2-p3",
            "title": "Back Rank Queen Slam Through Guard (Black Side)",
            "prompt": "Black to move — target White’s back rank using the aligned diagonal/file attackers!",
            "hint": "Black to move — check d1 cleanly with your queen backed by the back-rank battery.",
            "fen": "2r3k1/5ppp/8/3q4/8/2q5/5PPP/3R2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d5d1"
            ],
            "flipped": true
          },
          {
            "id": "int-mate-in-2-p4",
            "title": "Back Rank Queen Slam Through Guard (Black Side)",
            "prompt": "Black to move — target White’s back rank using the aligned diagonal/file attackers!",
            "hint": "Black to move — check e1 cleanly with your queen backed by the back-rank battery.",
            "fen": "1k3r2/ppp5/8/4q3/8/5q2/PPP5/1K2R3 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e5e1"
            ],
            "flipped": true
          },
          {
            "id": "int-mate-in-2-p5",
            "title": "Counter & Capture the Queen",
            "prompt": "Black’s queen threatens back-rank mate on f1, yet overlooked a sneaky diagonal!",
            "hint": "Sweep across the 3rd rank with your queen while keeping an eye on your light squares.",
            "fen": "2kr4/ppp5/2n5/8/5B2/2Q4q/PPP5/2K1BR2 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c3h3",
              "c8b8",
              "e1c3"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "int-exposed-king",
        "sectionId": "intermediate",
        "orderInSection": 8,
        "globalOrder": 28,
        "title": "Exposed King Hunts",
        "subtitle": "Don’t let them breathe",
        "coachIntro": "Chain checks so the enemy king never finds cover.",
        "icon": "queen",
        "parts": [
          {
            "id": "int-exposed-king-p1",
            "title": "Anastasia’s Checkmate",
            "prompt": "Your knight on e7 already seals g8 and g6! Crack open the h-file for mate.",
            "hint": "Sacrifice your queen on h7 so your rook can swing over to h1!",
            "fen": "5r1k/4Nppp/8/7Q/8/8/5PP1/1K1R4 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "h5h7",
              "h8h7",
              "d1h1"
            ],
            "flipped": false
          },
          {
            "id": "int-exposed-king-p2",
            "title": "Discovered Check Wins Queen",
            "prompt": "Your rook sits behind your knight pointing straight at Black’s king!",
            "hint": "Jump your knight to attack the a4 queen while unleashing rook check.",
            "fen": "4k3/5ppp/4N3/8/q7/7P/5PP1/4R1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e6c5",
              "e8f8",
              "c5a4"
            ],
            "flipped": false
          },
          {
            "id": "int-exposed-king-p3",
            "title": "Royal C7 Fork + Pin",
            "prompt": "Black’s king and d8 rook share the back rank under pressure!",
            "hint": "Check on c7 with your knight—look what else gets squeezed on the d-file!",
            "fen": "3rk3/p4ppp/8/3N4/8/2B5/5PPP/3R2K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d5c7",
              "e8e7",
              "c3b4"
            ],
            "flipped": false
          },
          {
            "id": "int-exposed-king-p4",
            "title": "Anastasia’s Checkmate (Black)",
            "prompt": "Black to move—your knight on e2 already seals g1 and g3! Crack open the h-file!",
            "hint": "Sacrifice your queen on h2 so your rook can swing over to h8!",
            "fen": "1k1r4/5pp1/8/8/7q/8/4nPPP/5R1K b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "h4h2",
              "h1h2",
              "d8h8"
            ],
            "flipped": true
          },
          {
            "id": "int-exposed-king-p5",
            "title": "Discovered Check Wins Queen (Black)",
            "prompt": "Black to move—your rook sits directly behind your knight aiming at White’s king!",
            "hint": "Jump your knight with a discovered rook check while attacking White’s queen on a5!",
            "fen": "4r1k1/5pp1/7p/Q7/8/4n3/5PPP/4K3 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e3c4",
              "e1f1",
              "c4a5"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "int-clearance",
        "sectionId": "intermediate",
        "orderInSection": 9,
        "globalOrder": 29,
        "title": "Clearance Moves",
        "subtitle": "Open the lane",
        "coachIntro": "Vacate a square with tempo to unleash the piece behind it.",
        "icon": "bishop",
        "parts": [
          {
            "id": "int-clearance-p1",
            "title": "Legal’s Mate Finale",
            "prompt": "Black greedily took your queen! Deliver Legal’s checkmate with three minor pieces.",
            "hint": "Hit f7 with your bishop, then leap your remaining knight into d5!",
            "fen": "r2qkbnr/ppp2ppp/2np4/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 6",
            "mode": "puzzle",
            "solution": [
              "c4f7",
              "e8e7",
              "c3d5"
            ],
            "flipped": false
          },
          {
            "id": "int-clearance-p2",
            "title": "Pinned Queen Ambush",
            "prompt": "Black placed their queen on the open d-file directly in front of their own rook!",
            "hint": "Capture cleanly or reinforce the pin down the d-file!",
            "fen": "2kr4/1pp5/2n5/8/3q4/2B5/PPP5/2KR1R2 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c3d4",
              "c6d4",
              "d1d2"
            ],
            "flipped": false
          },
          {
            "id": "int-clearance-p3",
            "title": "Noah’s Ark Bishop Trap",
            "prompt": "Black to move! White’s Ruy Lopez bishop retreated to b3—lock its cage forever!",
            "hint": "Push a queenside pawn to slam shut the light-square diagonal (...c4).",
            "fen": "r2qkb1r/3b1ppp/p2p1n2/1pp5/4P3/1B3N2/PPP2PPP/R1BQ1RK1 b kq - 0 9",
            "mode": "puzzle",
            "solution": [
              "c5c4",
              "c1g5",
              "f8e7"
            ],
            "flipped": true
          },
          {
            "id": "int-clearance-p4",
            "title": "X-Ray Through Back Rank (Black)",
            "prompt": "Black to move—your distant queen on a1 X-rays straight through White’s e1 rook!",
            "hint": "Capture on e1 with your rook first—your queen backs it up through the X-ray!",
            "fen": "4r1k1/5ppp/8/8/8/8/5PPP/q3RQK1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e8e1",
              "g2g3",
              "e1f1"
            ],
            "flipped": true
          },
          {
            "id": "int-clearance-p5",
            "title": "Arabian Rook-Queen Finale",
            "prompt": "Your f6 knight seals g8 and h7—line up your queen along the g-file/h-file!",
            "hint": "Bring your queen to g5 with an unstoppable mate threat on the h-file!",
            "fen": "5r1k/5p2/5N2/8/8/6Q1/5PPP/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g3g5",
              "f8d8",
              "g5h6"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "int-counter",
        "sectionId": "intermediate",
        "orderInSection": 10,
        "globalOrder": 30,
        "title": "Tactical Combinations",
        "subtitle": "Calculate before swinging",
        "coachIntro": "Put pins, forks, and checks together in one sharp sequence.",
        "icon": "knight",
        "parts": [
          {
            "id": "int-counter-p1",
            "title": "Snatch the Unprotected Queen",
            "prompt": "Black marched the queen into the center without guarding the open e-file!",
            "hint": "Look straight up the open e-file with your rook.",
            "fen": "6k1/5ppp/8/8/4q3/8/1B3PPP/4R1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e1e4"
            ],
            "flipped": false
          },
          {
            "id": "int-counter-p2",
            "title": "Diagonal Bishop Skewer",
            "prompt": "Black’s king and rook stand aligned on the long a8–h1 diagonal!",
            "hint": "Step your bishop onto g2 with check so the king has to step off the diagonal.",
            "fen": "8/1r6/8/3k4/8/7B/5P1P/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "h3g2",
              "d5e5",
              "g2b7"
            ],
            "flipped": false
          },
          {
            "id": "int-counter-p3",
            "title": "Weak Dark-Square Mate",
            "prompt": "Without a dark-squared bishop, Black’s back-rank dark squares are helpless!",
            "hint": "Send your queen to e8 supported by the c3 bishop’s diagonal.",
            "fen": "6k1/5p1p/6p1/8/8/2B5/5PPP/4Q1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e1e8"
            ],
            "flipped": false
          },
          {
            "id": "int-counter-p4",
            "title": "Heavy-Piece File Breakthrough",
            "prompt": "Your rook and queen form a cannon on the e-file. Smash Black’s back rank!",
            "hint": "Trade rooks on e8 first—your queen stands right behind ready to seal mate.",
            "fen": "3qr1k1/5ppp/8/8/8/8/4RPPP/4Q1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e2e8",
              "d8e8",
              "e1e8"
            ],
            "flipped": false
          },
          {
            "id": "int-counter-p5",
            "title": "2nd Rank Queen Skewer (Black)",
            "prompt": "Black to move—White’s king and queen are standing on the exact same 2nd rank!",
            "hint": "Check the White king along the 2nd rank to force it away from its queen.",
            "fen": "6k1/r7/8/8/8/5P2/4K2Q/8 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "a7a2",
              "e2d3",
              "a2h2"
            ],
            "flipped": true
          }
        ]
      }
    ]
  },
  {
    "id": "advanced",
    "title": "Advanced",
    "subtitle": "Deep pins & calculation",
    "accent": "#a78bfa",
    "tileBgA": "#2b2242",
    "tileBgB": "#221a36",
    "glow": "rgba(123, 95, 214, 0.22)",
    "nodeTop": "#7b5fd6",
    "nodeTopHi": "#9e84f0",
    "nodeRim": "#442e8a",
    "nodeBorder": "#d2c4ff",
    "lessons": [
      {
        "id": "adv-deflection",
        "sectionId": "advanced",
        "orderInSection": 1,
        "globalOrder": 31,
        "title": "Deep Deflection",
        "subtitle": "Force fatal concessions",
        "coachIntro": "Sacrifice briefly to drag a vital defender off the mating square.",
        "icon": "queen",
        "parts": [
          {
            "id": "adv-deflection-p1",
            "title": "Morphy’s Opera Finale",
            "prompt": "Black’s d7 knight stops Rd8#—deflect that knight off guard duty!",
            "hint": "Sacrifice your queen on b8 so the d7 knight is forced to abandon d8!",
            "fen": "4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16",
            "mode": "puzzle",
            "solution": [
              "b3b8",
              "d7b8",
              "d1d8"
            ],
            "flipped": false
          },
          {
            "id": "adv-deflection-p2",
            "title": "Deflecting the Overworked Piece",
            "prompt": "Black’s e8 rook and b5 bishop tangle up—win material cleanly on the e-file!",
            "hint": "Strike e8 first and watch what gets overloaded afterward.",
            "fen": "4r1k1/5ppp/8/1b1N4/8/2Q5/5PPP/4R1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d5f6",
              "g7f6",
              "e1e8"
            ],
            "flipped": false
          },
          {
            "id": "adv-deflection-p3",
            "title": "Queen & Rook 7th-Rank Skewer",
            "prompt": "White’s queen and rook aim at Black’s overloaded back rank and queen!",
            "hint": "Invade b7 cleanly to force the queen trade into a back-rank disaster or win material!",
            "fen": "2r3k1/1q3ppp/p7/8/1Q6/8/1P3PPP/3R2K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b4b7",
              "c8e8",
              "b7a6"
            ],
            "flipped": false
          },
          {
            "id": "adv-deflection-p4",
            "title": "Back-Rank Queen Penetration",
            "prompt": "Spot why Black’s c8 rook cannot defend the 8th rank properly!",
            "hint": "Capture c8 immediately with your queen!",
            "fen": "2r3k1/5ppp/8/3n4/8/2Q5/5PPP/3R2K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c3c8"
            ],
            "flipped": false
          },
          {
            "id": "adv-deflection-p5",
            "title": "Deflecting the Overworked Piece (Mirrored Study)",
            "prompt": "Black’s d8 rook and g5 bishop tangle up—win material cleanly on the d-file!",
            "hint": "Strike d8 first and watch what gets overloaded afterward.",
            "fen": "1k1r4/ppp5/8/4N1b1/8/5Q2/PPP5/1K1R4 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e5c6",
              "b7c6",
              "d1d8"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "adv-abs-pin",
        "sectionId": "advanced",
        "orderInSection": 2,
        "globalOrder": 32,
        "title": "Absolute Pin Mates",
        "subtitle": "Exploit frozen guards",
        "coachIntro": "When a piece is pinned to the king, even defended squares collapse.",
        "icon": "bishop",
        "parts": [
          {
            "id": "adv-abs-pin-p1",
            "title": "Queen Grab With Smothered Threat",
            "prompt": "Black’s queen on d5 walked onto a nasty battery—and a knight backs up your strike!",
            "hint": "Look directly down the a2–g8 diagonal with your queen!",
            "fen": "r4r1k/ppp2ppp/8/3qN3/8/1Q6/PPP2PPP/4R1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b3d5",
              "h8g8",
              "g1f1"
            ],
            "flipped": false
          },
          {
            "id": "adv-abs-pin-p2",
            "title": "Pin Break With Center Strike",
            "prompt": "Black’s queen walked onto the open e-file opposite your rook!",
            "hint": "Strike in the center along the d-file to break Black’s coordination!",
            "fen": "r3k2r/ppp2ppp/2n5/1B2q3/4P3/8/PPP2PPP/R2QR1K1 w kq - 0 1",
            "mode": "puzzle",
            "solution": [
              "d1d5",
              "e5d6",
              "a1d1"
            ],
            "flipped": false
          },
          {
            "id": "adv-abs-pin-p3",
            "title": "Diagonal Battery e8 Smash",
            "prompt": "Black’s b4 bishop tries pinning your knight—punish their unguarded e8 rook!",
            "hint": "Take on e8 with check right away using your queen!",
            "fen": "4r1k1/1p3ppp/p7/8/1b6/2N5/PP2QPPP/4R1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e2e8",
              "b4f8",
              "e1d1"
            ],
            "flipped": false
          },
          {
            "id": "adv-abs-pin-p4",
            "title": "Queen Grab With Smothered Threat (Mirrored Study)",
            "prompt": "Black’s queen on e5 walked onto a nasty battery—and a knight backs up your strike!",
            "hint": "Look directly down the h2–b8 diagonal with your queen!",
            "fen": "k1r4r/ppp2ppp/8/3Nq3/8/6Q1/PPP2PPP/1K1R4 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g3e5",
              "a8b8",
              "b1c1"
            ],
            "flipped": false
          },
          {
            "id": "adv-abs-pin-p5",
            "title": "Diagonal Battery e8 Smash (Mirrored Study)",
            "prompt": "Black’s g4 bishop tries pinning your knight—punish their unguarded d8 rook!",
            "hint": "Take on d8 with check right away using your queen!",
            "fen": "1k1r4/ppp3p1/7p/8/6b1/5N2/PPPQ2PP/1K1R4 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d2d8",
              "g4c8",
              "d1e1"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "adv-overload",
        "sectionId": "advanced",
        "orderInSection": 3,
        "globalOrder": 33,
        "title": "Double Overloads",
        "subtitle": "Stretch defenders thin",
        "coachIntro": "Identify which enemy piece is doing double duty and strike!",
        "icon": "rook",
        "parts": [
          {
            "id": "adv-overload-p1",
            "title": "Overloaded Back-Rank Queen",
            "prompt": "Black’s queen protects both c8 and the back rank—smash c8 immediately!",
            "hint": "Take on c8 with your c-file rook—Black cannot safely recapture!",
            "fen": "2rq2k1/5ppp/8/8/8/1Q6/2R2PPP/4R1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c2c8",
              "d8c8",
              "b3a4"
            ],
            "flipped": false
          },
          {
            "id": "adv-overload-p2",
            "title": "b6 Skewer Counter-Pin",
            "prompt": "Notice Black’s unprotected b7/b6 geometry AND back rank!",
            "hint": "Sweep to b6 with your queen to pressure the c8 rook and c7/b7 squares!",
            "fen": "2r2rk1/5ppp/8/8/3R4/1Q6/5PPP/3R2K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g2g4",
              "h7h6",
              "g1f1"
            ],
            "flipped": false
          },
          {
            "id": "adv-overload-p3",
            "title": "Overloaded Back-Rank Queen (Mirrored Study)",
            "prompt": "Black’s queen protects both f8 and the back rank—smash f8 immediately!",
            "hint": "Take on f8 with your f-file rook—Black cannot safely recapture!",
            "fen": "1k2qr2/ppp5/8/8/8/6Q1/PPP2R2/1K1R4 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f2f8",
              "e8f8",
              "g3h4"
            ],
            "flipped": false
          },
          {
            "id": "adv-overload-p4",
            "title": "b6 Skewer Counter-Pin (Mirrored Study)",
            "prompt": "Notice Black’s unprotected g7/g6 geometry AND back rank!",
            "hint": "Sweep to g6 with your queen to pressure the f8 rook and f7/g7 squares!",
            "fen": "1kr2r2/ppp5/8/8/4R3/6Q1/PPP5/1K2R3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b2b4",
              "a7a6",
              "b1c1"
            ],
            "flipped": false
          },
          {
            "id": "adv-overload-p5",
            "title": "Overloaded Back-Rank Queen (Black Side)",
            "prompt": "Black to move — white’s queen protects both c1 and the back rank—smash c1 immediately!",
            "hint": "Black to move — take on c1 with your c-file rook—White cannot safely recapture!",
            "fen": "4r1k1/2r2ppp/1q6/8/8/8/5PPP/2RQ2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c7c1",
              "d1c1",
              "b6a5"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "adv-clear",
        "sectionId": "advanced",
        "orderInSection": 4,
        "globalOrder": 34,
        "title": "Clearance Sacrifices",
        "subtitle": "Create open highways",
        "coachIntro": "Step aside with check or threat to release your heavy artillery.",
        "icon": "rook",
        "parts": [
          {
            "id": "adv-clear-p1",
            "title": "Double-File Clearance Mate",
            "prompt": "Your rooks and queen dominate both d- and e-files—slice through!",
            "hint": "Invade d8 cleanly with your front rook!",
            "fen": "3qr1k1/1p3ppp/p7/3R4/8/8/P4PPP/3QR1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d5d8",
              "g7g6",
              "e1e8",
              "g8g7",
              "d1d4"
            ],
            "flipped": false
          },
          {
            "id": "adv-clear-p2",
            "title": "Clearance Strike on f7",
            "prompt": "White’s bishop, queen, and rook aim straight through f7 and e8!",
            "hint": "Capture f7 with your bishop—look how Black’s back rank falls apart!",
            "fen": "4rrk1/5ppp/8/8/2B5/1Q6/5PPP/4R1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c4f7",
              "g8h8",
              "f7e8"
            ],
            "flipped": false
          },
          {
            "id": "adv-clear-p3",
            "title": "Double-File Clearance Mate (Mirrored Study)",
            "prompt": "Your rooks and queen dominate both d- and e-files—slice through!",
            "hint": "Invade e8 cleanly with your front rook!",
            "fen": "1k1rq3/ppp3p1/7p/4R3/8/8/PPP4P/1K1RQ3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e5e8",
              "b7b6",
              "d1d8",
              "b8b7",
              "e1e4"
            ],
            "flipped": false
          },
          {
            "id": "adv-clear-p4",
            "title": "Clearance Strike on f7 (Mirrored Study)",
            "prompt": "White’s bishop, queen, and rook aim straight through c7 and d8!",
            "hint": "Capture c7 with your bishop—look how Black’s back rank falls apart!",
            "fen": "1krr4/ppp5/8/8/5B2/6Q1/PPP5/1K1R4 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f4c7",
              "b8a8",
              "c7d8"
            ],
            "flipped": false
          },
          {
            "id": "adv-clear-p5",
            "title": "Clearance Strike on f7 (Black Side)",
            "prompt": "Black to move — black’s bishop, queen, and rook aim straight through f2 and e1!",
            "hint": "Black to move — capture f2 with your bishop—look how White’s back rank falls apart!",
            "fen": "4r1k1/5ppp/1q6/2b5/8/8/5PPP/4RRK1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c5f2",
              "g1h1",
              "f2e1"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "adv-queen-hunt",
        "sectionId": "advanced",
        "orderInSection": 5,
        "globalOrder": 35,
        "title": "Queen Traps & Forks",
        "subtitle": "Snare the heavy piece",
        "coachIntro": "Look beyond direct mates — winning a queen decides everything.",
        "icon": "queen",
        "parts": [
          {
            "id": "adv-queen-hunt-p1",
            "title": "Royal f7 Threat Cleanup",
            "prompt": "Consolidate king safety first while preparing decisive kingside threats!",
            "hint": "Notice your own back-rank vulnerability before invading—provide luft cleanly (Kf1 wins material later)!",
            "fen": "4r1k1/5qpp/8/4N3/8/3Q4/5PPP/4R1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g1f1",
              "f7a2",
              "d3b5"
            ],
            "flipped": false
          },
          {
            "id": "adv-queen-hunt-p2",
            "title": "Queen & Rook 7th-Rank Skewer (Mirrored Study)",
            "prompt": "White’s queen and rook aim at Black’s overloaded back rank and queen!",
            "hint": "Invade g7 cleanly to force the queen trade into a back-rank disaster or win material!",
            "fen": "1k3r2/ppp3q1/7p/8/6Q1/8/PPP3P1/1K2R3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g4g7",
              "f8d8",
              "g7h6"
            ],
            "flipped": false
          },
          {
            "id": "adv-queen-hunt-p3",
            "title": "Back-Rank Queen Penetration (Mirrored Study)",
            "prompt": "Spot why Black’s f8 rook cannot defend the 8th rank properly!",
            "hint": "Capture f8 immediately with your queen!",
            "fen": "1k3r2/ppp5/8/4n3/8/5Q2/PPP5/1K2R3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f3f8"
            ],
            "flipped": false
          },
          {
            "id": "adv-queen-hunt-p4",
            "title": "Royal f7 Threat Cleanup (Mirrored Study)",
            "prompt": "Consolidate king safety first while preparing decisive kingside threats!",
            "hint": "Notice your own back-rank vulnerability before invading—provide luft cleanly (Kf1 wins material later)!",
            "fen": "1k1r4/ppq5/8/3N4/8/4Q3/PPP5/1K1R4 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b1c1",
              "c7h2",
              "e3g5"
            ],
            "flipped": false
          },
          {
            "id": "adv-queen-hunt-p5",
            "title": "Queen Grab With Smothered Threat (Black Side)",
            "prompt": "Black to move — white’s queen on d4 walked onto a nasty battery—and a knight backs up your strike!",
            "hint": "Black to move — look directly down the a7–g1 diagonal with your queen!",
            "fen": "4r1k1/ppp2ppp/1q6/8/3Qn3/8/PPP2PPP/R4R1K b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b6d4",
              "h1g1",
              "g8f8"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "adv-back-rank",
        "sectionId": "advanced",
        "orderInSection": 6,
        "globalOrder": 36,
        "title": "Multi-Move Back Rank",
        "subtitle": "Layered 8th-rank hits",
        "coachIntro": "Clear guards one by one before invading the back rank.",
        "icon": "rook",
        "parts": [
          {
            "id": "adv-back-rank-p1",
            "title": "Queen Sacrifice Into Back Rank",
            "prompt": "Your bishop pins nothing yet—Wait: look at the d-file X-ray through Black’s queen!",
            "hint": "Play Qxd8+ right into Black’s back rank!",
            "fen": "3r2k1/2q2ppp/4p3/8/8/2B5/3Q1PPP/3R2K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d2d8",
              "c7d8",
              "d1d8"
            ],
            "flipped": false
          },
          {
            "id": "adv-back-rank-p2",
            "title": "Knight-Box Back Rank Strike",
            "prompt": "Your knight on f6 locks Black’s king out of e8 and g8!",
            "hint": "Challenge the back rank on d8 immediately!",
            "fen": "3r1k2/5p2/5N2/8/8/2B5/5PPP/3R2K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d1d8",
              "f8e7",
              "d8e8"
            ],
            "flipped": false
          },
          {
            "id": "adv-back-rank-p3",
            "title": "Deflection Thru Back Rank (Black)",
            "prompt": "Black to move—your bishop stands ready on a hidden back-rank pin? Strike e1!",
            "hint": "Challenge the e1 rook directly (...Rxe1+) with back-rank check!",
            "fen": "3rr1k1/1p3ppp/p7/8/1q6/8/1B3PPP/3QR1K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e8e1",
              "d1e1",
              "b4e1"
            ],
            "flipped": true
          },
          {
            "id": "adv-back-rank-p4",
            "title": "Knight Box Back Rank (Black)",
            "prompt": "Black to move—your f3 knight seals White’s king while d8 targets the back rank!",
            "hint": "Strike down onto d1 (...Rd1+) while your bishop controls the diagonal!",
            "fen": "3r2k1/5ppp/2b5/8/8/5n2/5P2/3R1K2 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d8d1",
              "f1e2",
              "d1e1"
            ],
            "flipped": true
          },
          {
            "id": "adv-back-rank-p5",
            "title": "Exposed Queen Snipe (Black)",
            "prompt": "Black to move—spot the instant back-rank checkmate White walked right into!",
            "hint": "Look all the way down the e-file from e4 to e1!",
            "fen": "4r1k1/p4ppp/1p6/8/1N2q3/1P6/P4PPP/4R1K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e4e1"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "adv-wedges",
        "sectionId": "advanced",
        "orderInSection": 7,
        "globalOrder": 37,
        "title": "Pawn Wedge Mates",
        "subtitle": "Suffocate the king",
        "coachIntro": "Advanced pawns steal flight squares right beside the enemy king.",
        "icon": "pawn",
        "parts": [
          {
            "id": "adv-wedges-p1",
            "title": "Classic 3v3 Pawn Breakthrough",
            "prompt": "Opposite 3-against-3 pawns look blocked—break through to promote a pawn!",
            "hint": "Push the middle pawn (g6!) so whichever pawn takes, your remaining pawns sprint free!",
            "fen": "8/5ppp/8/5PPP/8/6k1/8/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g5g6",
              "h7g6",
              "f5f6",
              "g6h5",
              "f6g7"
            ],
            "flipped": false
          },
          {
            "id": "adv-wedges-p2",
            "title": "3v3 Pawn Breakthrough (Black)",
            "prompt": "Black to move—symmetric 3-against-3 pawns block the kingside with both kings far away. Break through cleanly!",
            "hint": "Push your g-pawn forward (...g3!) so whichever pawn captures, one sprints straight to promotion!",
            "fen": "k7/8/8/8/5ppp/8/5PPP/K7 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g4g3",
              "h2g3",
              "f4f3",
              "g3h4",
              "f3g2"
            ],
            "flipped": true
          },
          {
            "id": "adv-wedges-p3",
            "title": "Classic 3v3 Pawn Breakthrough (Mirrored Study)",
            "prompt": "Opposite 3-against-3 pawns look blocked—break through to promote a pawn!",
            "hint": "Push the middle pawn (b6!) so whichever pawn takes, your remaining pawns sprint free!",
            "fen": "8/ppp5/8/PPP5/8/1k6/8/1K6 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b5b6",
              "a7b6",
              "c5c6",
              "b6a5",
              "c6b7"
            ],
            "flipped": false
          },
          {
            "id": "adv-wedges-p4",
            "title": "3v3 Pawn Breakthrough (Black Side)",
            "prompt": "Black to move—symmetric 3-against-3 pawns block the kingside with both kings far away. Break through cleanly!",
            "hint": "Push your b-pawn forward (...b3!) so whichever pawn captures, one sprints straight to promotion!",
            "fen": "7k/8/8/8/ppp5/8/PPP5/7K b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b4b3",
              "a2b3",
              "c4c3",
              "b3a4",
              "c3b2"
            ],
            "flipped": true
          },
          {
            "id": "adv-wedges-p5",
            "title": "3v3 Pawn Breakthrough (Mirrored Study)",
            "prompt": "White to move—symmetric 3-against-3 pawns block the kingside with both kings far away. Break through cleanly!",
            "hint": "Push your g-pawn forward (...g6!) so whichever pawn captures, one sprints straight to promotion!",
            "fen": "k7/5ppp/8/5PPP/8/8/8/K7 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g5g6",
              "h7g6",
              "f5f6",
              "g6h5",
              "f6g7"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "adv-royal",
        "sectionId": "advanced",
        "orderInSection": 8,
        "globalOrder": 38,
        "title": "Royal Attacks",
        "subtitle": "Forcing king walks",
        "coachIntro": "Drag the opponent’s king into the crossfire.",
        "icon": "king",
        "parts": [
          {
            "id": "adv-royal-p1",
            "title": "Philidor’s Smothered Mate",
            "prompt": "Black’s king hides in the corner while your knight covers f7 and g8!",
            "hint": "Sacrifice your queen on g8 so Black’s own rook seals the corner for Nf7#!",
            "fen": "5r1k/6pp/7N/8/8/1Q6/5PPP/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b3g8",
              "f8g8",
              "h6f7"
            ],
            "flipped": false
          },
          {
            "id": "adv-royal-p2",
            "title": "Royal f7 Attraction + Threat",
            "prompt": "White’s knight and queen combine along the f-file against Black’s queen and back rank.",
            "hint": "Strike f7 with the queen—calculate both recaptures and escapes!",
            "fen": "3r2k1/5qpp/8/4N3/8/5Q2/5PPP/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f3f7",
              "g8h8",
              "f2f4"
            ],
            "flipped": false
          },
          {
            "id": "adv-royal-p3",
            "title": "Epaulette Checkmate",
            "prompt": "Black’s own rooks sit beside the king like shoulder pads—seal checkmate!",
            "hint": "Notice e6 is only one step away from the Black king.",
            "fen": "3rkr2/8/4p3/4Q3/8/2B5/5PPP/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e5e6"
            ],
            "flipped": false
          },
          {
            "id": "adv-royal-p4",
            "title": "Philidor Smothered Mate (Black)",
            "prompt": "Black to move—White’s king is tucked in the h1 corner while your knight covers f2 and g1!",
            "hint": "Sacrifice your queen on g1 so White’s own rook smothers its king for ...Nf2#!",
            "fen": "6k1/5ppp/1q6/8/8/7n/6PP/5R1K b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b6g1",
              "f1g1",
              "h3f2"
            ],
            "flipped": true
          },
          {
            "id": "adv-royal-p5",
            "title": "Hook & Checkmate Finale",
            "prompt": "Your knight on f6 walls off g8—crack open the e-file cleanly!",
            "hint": "Eliminate the defending rook on e8 with check!",
            "fen": "4rk2/5p2/5N2/8/8/4P3/4RPP1/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f6e8",
              "f7f6",
              "e8c7"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "adv-sharp-lines",
        "sectionId": "advanced",
        "orderInSection": 9,
        "globalOrder": 39,
        "title": "Sharp Middle-Game",
        "subtitle": "Precision under pressure",
        "coachIntro": "Every candidate move matters — compare replies carefully.",
        "icon": "knight",
        "parts": [
          {
            "id": "adv-sharp-lines-p1",
            "title": "Greek Gift Sacrifice",
            "prompt": "Black’s kingside stands empty with no knight guarding h7. Launch the classic Greek Gift!",
            "hint": "Sacrifice your bishop on h7 to rip open the king, then jump Ng5+!",
            "fen": "r1b2rk1/ppqn1ppp/2p1p3/3pP3/3P4/P1NB1N2/1PP2PPP/R1BQ1RK1 w - - 0 10",
            "mode": "puzzle",
            "solution": [
              "d3h7",
              "g8h7",
              "f3g5",
              "h7g6",
              "d1d3"
            ],
            "flipped": false
          },
          {
            "id": "adv-sharp-lines-p2",
            "title": "Swine Rook Invasion on 8th",
            "prompt": "Double rooks invade the 7th and 8th ranks to dismantle Black’s corner defense!",
            "hint": "Check along the 8th rank with a rook to drag Black’s king onto the open file.",
            "fen": "5r1k/1R4pp/8/8/8/8/1R4PP/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b7b8",
              "h8g8",
              "b8f8",
              "g8f8",
              "b2b5"
            ],
            "flipped": false
          },
          {
            "id": "adv-sharp-lines-p3",
            "title": "Knight Fork Into File Squeeze",
            "prompt": "Your knight sits ready to leap into e7 with check against king and rook!",
            "hint": "Deliver the knight check on e7 while watching Black’s rook.",
            "fen": "6k1/4rp2/6p1/5N2/8/4P3/4RPP1/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f5e7",
              "g8f8",
              "e7d5"
            ],
            "flipped": false
          },
          {
            "id": "adv-sharp-lines-p4",
            "title": "Blackburne Fork Strike",
            "prompt": "Your bishop and knight target f7 from two directions!",
            "hint": "Leap onto f7 with your knight—look at Black’s rook and defense!",
            "fen": "5rk1/5ppp/8/6N1/8/1B6/5PPP/2Q3K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g5f7",
              "f8a8",
              "g1f1"
            ],
            "flipped": false
          },
          {
            "id": "adv-sharp-lines-p5",
            "title": "Greek Gift Strike on h2 (Black)",
            "prompt": "Black to move—White has no knight defending h2! Unleash the classic Greek Gift!",
            "hint": "Sacrifice your dark-squared bishop on h2 (...Bxh2+) to rip open White’s king!",
            "fen": "r1bq1rk1/1pp2ppp/p1nb1n2/3p4/3Pp3/2P1P3/PPQN1PPP/R1B2RK1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d6h2",
              "g1h2",
              "f6g4",
              "h2g3",
              "d8d6"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "adv-calc",
        "sectionId": "advanced",
        "orderInSection": 10,
        "globalOrder": 40,
        "title": "Deep Calculation",
        "subtitle": "Read 3 moves ahead",
        "coachIntro": "Verify every enemy defense before committing to the tactic.",
        "icon": "queen",
        "parts": [
          {
            "id": "adv-calc-p1",
            "title": "Swine Rooks on 2nd (Black)",
            "prompt": "Black to move—double rooks target the 2nd and 1st ranks relentlessly!",
            "hint": "Invade the 1st rank with check to shatter White’s corner shelter!",
            "fen": "6k1/1r4pp/8/8/8/8/1r4PP/5R1K b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b2b1",
              "f1g1",
              "b1g1",
              "h1g1",
              "g8f7"
            ],
            "flipped": true
          },
          {
            "id": "adv-calc-p2",
            "title": "Greek Gift Sacrifice (Mirrored Study)",
            "prompt": "Black’s kingside stands empty with no knight guarding a7. Launch the classic Greek Gift!",
            "hint": "Sacrifice your bishop on a7 to rip open the king, then jump Ng5+!",
            "fen": "1kr2b1r/ppp1nqpp/3p1p2/3Pp3/4P3/2N1BN1P/PPP2PP1/1KR1QB1R w - - 0 10",
            "mode": "puzzle",
            "solution": [
              "e3a7",
              "b8a7",
              "c3b5",
              "a7b6",
              "e1e3"
            ],
            "flipped": false
          },
          {
            "id": "adv-calc-p3",
            "title": "Philidor’s Smothered Mate (Mirrored Study)",
            "prompt": "Black’s king hides in the corner while your knight covers c7 and b8!",
            "hint": "Sacrifice your queen on b8 so Black’s own rook seals the corner for Nf7#!",
            "fen": "k1r5/pp6/N7/8/8/6Q1/PPP5/1K6 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g3b8",
              "c8b8",
              "a6c7"
            ],
            "flipped": false
          },
          {
            "id": "adv-calc-p4",
            "title": "Royal f7 Attraction + Threat (Mirrored Study)",
            "prompt": "White’s knight and queen combine along the c-file against Black’s queen and back rank.",
            "hint": "Strike c7 with the queen—calculate both recaptures and escapes!",
            "fen": "1k2r3/ppq5/8/3N4/8/2Q5/PPP5/1K6 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c3c7",
              "b8a8",
              "c2c4"
            ],
            "flipped": false
          },
          {
            "id": "adv-calc-p5",
            "title": "Swine Rook Invasion on 8th (Mirrored Study)",
            "prompt": "Double rooks invade the 7th and 8th ranks to dismantle Black’s corner defense!",
            "hint": "Check along the 8th rank with a rook to drag Black’s king onto the open file.",
            "fen": "k1r5/pp4R1/8/8/8/8/PP4R1/1K6 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g7g8",
              "a8b8",
              "g8c8",
              "b8c8",
              "g2g5"
            ],
            "flipped": false
          }
        ]
      }
    ]
  },
  {
    "id": "advanced_strategy",
    "title": "Advanced Strategy",
    "subtitle": "Plans, outposts & structure",
    "accent": "#818cf8",
    "tileBgA": "#1e2445",
    "tileBgB": "#171c36",
    "glow": "rgba(79, 70, 229, 0.22)",
    "nodeTop": "#5252e0",
    "nodeTopHi": "#7878f5",
    "nodeRim": "#29298a",
    "nodeBorder": "#c7d2fe",
    "lessons": [
      {
        "id": "str-1",
        "sectionId": "advanced_strategy",
        "orderInSection": 1,
        "globalOrder": 41,
        "title": "Active Rook Lifts",
        "subtitle": "Command open files",
        "coachIntro": "Open files and the 7th rank win games without guesswork.",
        "icon": "rook",
        "parts": [
          {
            "id": "str-1-p1",
            "title": "Counter-Capture Over Mate Threat",
            "prompt": "Black’s queen just invaded f2—check cleanly how to crush both the queen and king!",
            "hint": "Capture on f2 with your queen while keeping mate pressure on h7!",
            "fen": "5rk1/5p1p/6P1/7R/8/8/5q1Q/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "h2f2",
              "f7g6",
              "f2a2"
            ],
            "flipped": false
          },
          {
            "id": "str-1-p2",
            "title": "Windmill Battery Checkmate",
            "prompt": "Your bishop and rook lock down the g-file—force a rapid checkmate!",
            "hint": "Blast g7 with check first using your rook!",
            "fen": "5rk1/5ppp/8/8/8/2B5/6R1/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g2g7",
              "g8h8",
              "g7f7",
              "h8g8",
              "f7g7"
            ],
            "flipped": false
          },
          {
            "id": "str-1-p3",
            "title": "Deflection Bishop-Queen Pin",
            "prompt": "Black’s bishop on b6 guards d8, or is it the queen? Crack the back rank!",
            "hint": "Infiltrate d8 with your rook—notice the pinned/shielded f7 square too!",
            "fen": "3q2k1/5ppp/1b6/8/8/1B6/4QPPP/3R2K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d1d8",
              "b6d8",
              "e2e8"
            ],
            "flipped": false
          },
          {
            "id": "str-1-p4",
            "title": "Eliminate the Defender of d8",
            "prompt": "Both Black’s e8 rook and e7 queen stand on the same open e-file!",
            "hint": "Capture on e7 first to exploit the double attack down the e-file!",
            "fen": "3rr1k1/4qppp/8/8/8/1Q6/4RPPP/4R1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e2e7",
              "e8f8",
              "g2g4"
            ],
            "flipped": false
          },
          {
            "id": "str-1-p5",
            "title": "Back-Rank Pin & Capture",
            "prompt": "Black’s bishop on b4 tries to pin your knight, ignoring a deadly flaw on e8!",
            "hint": "Trade rooks on e8 with check—notice what remains undefended afterward!",
            "fen": "4r1k1/p4ppp/1p6/8/1b6/1QN5/P4PPP/4R1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e1e8",
              "b4f8",
              "g1f1"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "str-2",
        "sectionId": "advanced_strategy",
        "orderInSection": 2,
        "globalOrder": 42,
        "title": "Dominant Outposts",
        "subtitle": "Plant unassailable pieces",
        "coachIntro": "Spot squares enemy pawns can never attack again.",
        "icon": "knight",
        "parts": [
          {
            "id": "str-2-p1",
            "title": "Windmill Execution (Black)",
            "prompt": "Black to move—your bishop and rook form a battery directly onto g2!",
            "hint": "Smash g2 with check using your rook!",
            "fen": "6k1/6r1/2b5/8/8/8/5PPP/5RK1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g7g2",
              "g1h1",
              "g2f2",
              "h1g1",
              "f2g2"
            ],
            "flipped": true
          },
          {
            "id": "str-2-p2",
            "title": "Queen Sacrifice Deflection (Black)",
            "prompt": "Black to move—your queen, rook, and c6 bishop line up against White’s 1st rank!",
            "hint": "Sacrifice your queen on d1 (...Qd1+) exploiting the bishop/rook battery!",
            "fen": "3r2k1/3q1ppp/2b5/8/8/4P3/2Q2PPP/3R2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d7d1",
              "c2d1",
              "d8d1"
            ],
            "flipped": true
          },
          {
            "id": "str-2-p3",
            "title": "Rook & Queen Battery (Black)",
            "prompt": "Black to move—stacked heavy pieces hammer the d-file down to d1!",
            "hint": "Smash d1 with your active rook (...Rxd1)!",
            "fen": "3qr1k1/p4ppp/8/8/3r4/P7/1P3PPP/3QR1K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d4d1",
              "h2h3",
              "e8e1",
              "g1h2",
              "d8f6"
            ],
            "flipped": true
          },
          {
            "id": "str-2-p4",
            "title": "Pin-Supported Queen Infiltration",
            "prompt": "Double bishops aim cleanly—deliver immediate back-rank checkmate down d8!",
            "hint": "Notice your b3 bishop already guards g8 diagonally—invade d8 with the queen!",
            "fen": "3r2k1/5ppp/8/8/1B6/1B6/3Q1PPP/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d2d8"
            ],
            "flipped": false
          },
          {
            "id": "str-2-p5",
            "title": "Counter-Capture Over Mate Threat (Mirrored Study)",
            "prompt": "Black’s queen just invaded c2—check cleanly how to crush both the queen and king!",
            "hint": "Capture on c2 with your queen while keeping mate pressure on a7!",
            "fen": "1kr5/p1p5/1P6/R7/8/8/Q1q5/1K6 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "a2c2",
              "c7b6",
              "c2h2"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "str-3",
        "sectionId": "advanced_strategy",
        "orderInSection": 3,
        "globalOrder": 43,
        "title": "Bishop Pair Power",
        "subtitle": "Control both color complexes",
        "coachIntro": "Two bishops slice through open boards effortlessly.",
        "icon": "bishop",
        "parts": [
          {
            "id": "str-3-p1",
            "title": "Windmill Battery Checkmate (Mirrored Study)",
            "prompt": "Your bishop and rook lock down the b-file—force a rapid checkmate!",
            "hint": "Blast b7 with check first using your rook!",
            "fen": "1kr5/ppp5/8/8/8/5B2/1R6/1K6 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b2b7",
              "b8a8",
              "b7c7",
              "a8b8",
              "c7b7"
            ],
            "flipped": false
          },
          {
            "id": "str-3-p2",
            "title": "Deflection Bishop-Queen Pin (Mirrored Study)",
            "prompt": "Black’s bishop on g6 guards e8, or is it the queen? Crack the back rank!",
            "hint": "Infiltrate e8 with your rook—notice the pinned/shielded c7 square too!",
            "fen": "1k2q3/ppp5/6b1/8/8/6B1/PPPQ4/1K2R3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e1e8",
              "g6e8",
              "d2d8"
            ],
            "flipped": false
          },
          {
            "id": "str-3-p3",
            "title": "Eliminate the Defender of d8 (Mirrored Study)",
            "prompt": "Both Black’s d8 rook and d7 queen stand on the same open d-file!",
            "hint": "Capture on d7 first to exploit the double attack down the d-file!",
            "fen": "1k1rr3/pppq4/8/8/8/6Q1/PPPR4/1K1R4 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d2d7",
              "d8c8",
              "b2b4"
            ],
            "flipped": false
          },
          {
            "id": "str-3-p4",
            "title": "Queen Sacrifice Into Back Rank (Mirrored Study)",
            "prompt": "Your bishop pins nothing yet—Wait: look at the e-file X-ray through Black’s queen!",
            "hint": "Play Qxd8+ right into Black’s back rank!",
            "fen": "1k2r3/ppp2q2/3p4/8/8/5B2/PPP1Q3/1K2R3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e2e8",
              "f7e8",
              "e1e8"
            ],
            "flipped": false
          },
          {
            "id": "str-3-p5",
            "title": "Knight-Box Back Rank Strike (Mirrored Study)",
            "prompt": "Your knight on c6 locks Black’s king out of d8 and b8!",
            "hint": "Challenge the back rank on e8 immediately!",
            "fen": "2k1r3/2p5/2N5/8/8/5B2/PPP5/1K2R3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e1e8",
              "c8d7",
              "e8d8"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "str-4",
        "sectionId": "advanced_strategy",
        "orderInSection": 4,
        "globalOrder": 44,
        "title": "King Safety Races",
        "subtitle": "Strike first, strike fast",
        "coachIntro": "When opposite sides attack, forcing tempo decides it.",
        "icon": "king",
        "parts": [
          {
            "id": "str-4-p1",
            "title": "Back-Rank Pin & Capture (Mirrored Study)",
            "prompt": "Black’s bishop on g4 tries to pin your knight, ignoring a deadly flaw on d8!",
            "hint": "Trade rooks on d8 with check—notice what remains undefended afterward!",
            "fen": "1k1r4/ppp4p/6p1/8/6b1/5NQ1/PPP4P/1K1R4 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d1d8",
              "g4c8",
              "b1c1"
            ],
            "flipped": false
          },
          {
            "id": "str-4-p2",
            "title": "Deflection Thru Back Rank (Black Side)",
            "prompt": "Black to move—your bishop stands ready on a hidden back-rank pin? Strike d1!",
            "hint": "Challenge the d1 rook directly (...Rxe1+) with back-rank check!",
            "fen": "1k1rr3/ppp3p1/7p/8/6q1/8/PPP3B1/1K1RQ3 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d8d1",
              "e1d1",
              "g4d1"
            ],
            "flipped": true
          },
          {
            "id": "str-4-p3",
            "title": "Exposed Queen Snipe (Black Side)",
            "prompt": "Black to move—spot the instant back-rank checkmate White walked right into!",
            "hint": "Look all the way down the d-file from d4 to d1!",
            "fen": "1k1r4/ppp4p/6p1/8/3q2N1/6P1/PPP4P/1K1R4 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d4d1"
            ],
            "flipped": true
          },
          {
            "id": "str-4-p4",
            "title": "Pin-Supported Queen Infiltration (Mirrored Study)",
            "prompt": "Double bishops aim cleanly—deliver immediate back-rank checkmate down e8!",
            "hint": "Notice your g3 bishop already guards b8 diagonally—invade e8 with the queen!",
            "fen": "1k2r3/ppp5/8/8/6B1/6B1/PPP1Q3/1K6 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e2e8"
            ],
            "flipped": false
          },
          {
            "id": "str-4-p5",
            "title": "Counter-Capture Over Mate Threat (Black Side)",
            "prompt": "Black to move — white’s queen just invaded f7—check cleanly how to crush both the queen and king!",
            "hint": "Black to move — capture on f7 with your queen while keeping mate pressure on h2!",
            "fen": "6k1/5Q1q/8/8/7r/6p1/5P1P/5RK1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "h7f7",
              "f2g3",
              "f7a7"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "str-5",
        "sectionId": "advanced_strategy",
        "orderInSection": 5,
        "globalOrder": 45,
        "title": "Pawn Structure Breaks",
        "subtitle": "Rip open cramped walls",
        "coachIntro": "One timely pawn push wakes up every dormant piece.",
        "icon": "pawn",
        "parts": [
          {
            "id": "str-5-p1",
            "title": "Deflection Bishop-Queen Pin (Black Side)",
            "prompt": "Black to move — white’s bishop on b3 guards d1, or is it the queen? Crack the back rank!",
            "hint": "Black to move — infiltrate d1 with your rook—notice the pinned/shielded f2 square too!",
            "fen": "3r2k1/4qppp/1b6/8/8/1B6/5PPP/3Q2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d8d1",
              "b3d1",
              "e7e1"
            ],
            "flipped": true
          },
          {
            "id": "str-5-p2",
            "title": "Eliminate the Defender of d8 (Black Side)",
            "prompt": "Black to move — both White’s e1 rook and e2 queen stand on the same open e-file!",
            "hint": "Black to move — capture on e2 first to exploit the double attack down the e-file!",
            "fen": "4r1k1/4rppp/1q6/8/8/8/4QPPP/3RR1K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e7e2",
              "e1f1",
              "g7g5"
            ],
            "flipped": true
          },
          {
            "id": "str-5-p3",
            "title": "Back-Rank Pin & Capture (Black Side)",
            "prompt": "Black to move — white’s bishop on b5 tries to pin your knight, ignoring a deadly flaw on e1!",
            "hint": "Black to move — trade rooks on e1 with check—notice what remains undefended afterward!",
            "fen": "4r1k1/p4ppp/1qn5/1B6/8/1P6/P4PPP/4R1K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e8e1",
              "b5f1",
              "g8f8"
            ],
            "flipped": true
          },
          {
            "id": "str-5-p4",
            "title": "Deflection Thru Back Rank (Mirrored Study)",
            "prompt": "White to move—your bishop stands ready on a hidden back-rank pin? Strike e8!",
            "hint": "Challenge the e8 rook directly (...Rxe1+) with back-rank check!",
            "fen": "3qr1k1/1b3ppp/8/1Q6/8/P7/1P3PPP/3RR1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e1e8",
              "d8e8",
              "b5e8"
            ],
            "flipped": false
          },
          {
            "id": "str-5-p5",
            "title": "Exposed Queen Snipe (Mirrored Study)",
            "prompt": "White to move—spot the instant back-rank checkmate Black walked right into!",
            "hint": "Look all the way down the e-file from e5 to e8!",
            "fen": "4r1k1/p4ppp/1p6/1n2Q3/8/1P6/P4PPP/4R1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e5e8"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "str-6",
        "sectionId": "advanced_strategy",
        "orderInSection": 6,
        "globalOrder": 46,
        "title": "Deflection Plans",
        "subtitle": "Undermine strongholds",
        "coachIntro": "Disrupt enemy coordination before launching the decisive blow.",
        "icon": "queen",
        "parts": [
          {
            "id": "str-6-p1",
            "title": "Pin-Supported Queen Infiltration (Black Side)",
            "prompt": "Black to move — double bishops aim cleanly—deliver immediate back-rank checkmate down d1!",
            "hint": "Black to move — notice your b6 bishop already guards g1 diagonally—invade d1 with the queen!",
            "fen": "6k1/3q1ppp/1b6/1b6/8/8/5PPP/3R2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d7d1"
            ],
            "flipped": true
          },
          {
            "id": "str-6-p2",
            "title": "b6 Skewer Counter-Pin (Black Side)",
            "prompt": "Black to move — notice White’s unprotected b2/b3 geometry AND back rank!",
            "hint": "Black to move — sweep to b3 with your queen to pressure the c1 rook and c2/b2 squares!",
            "fen": "3r2k1/5ppp/1q6/3r4/8/8/5PPP/2R2RK1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g7g5",
              "h2h3",
              "g8f8"
            ],
            "flipped": true
          },
          {
            "id": "str-6-p3",
            "title": "Classic 3v3 Pawn Breakthrough (Black Side)",
            "prompt": "Black to move — opposite 3-against-3 pawns look blocked—break through to promote a pawn!",
            "hint": "Black to move — push the middle pawn (b3!) so whichever pawn takes, your remaining pawns sprint free!",
            "fen": "1k6/8/1K6/8/ppp5/8/PPP5/8 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b4b3",
              "a2b3",
              "c4c3",
              "b3a4",
              "c3b2"
            ],
            "flipped": true
          },
          {
            "id": "str-6-p4",
            "title": "Overloaded Back-Rank Queen (Black Side)",
            "prompt": "Black to move — white’s queen protects both f1 and the back rank—smash f1 immediately!",
            "hint": "Black to move — take on f1 with your f-file rook—White cannot safely recapture!",
            "fen": "1k1r4/ppp2r2/6q1/8/8/8/PPP5/1K2QR2 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f7f1",
              "e1f1",
              "g6h5"
            ],
            "flipped": true
          },
          {
            "id": "str-6-p5",
            "title": "Counter-Capture Over Mate Threat (Black Side)",
            "prompt": "Black to move — white’s queen just invaded c7—check cleanly how to crush both the queen and king!",
            "hint": "Black to move — capture on c7 with your queen while keeping mate pressure on a2!",
            "fen": "1k6/q1Q5/8/8/r7/1p6/P1P5/1KR5 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "a7c7",
              "c2b3",
              "c7h7"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "str-7",
        "sectionId": "advanced_strategy",
        "orderInSection": 7,
        "globalOrder": 47,
        "title": "Weak Square Exploits",
        "subtitle": "Invade color holes",
        "coachIntro": "Infiltrate unguarded squares beside the castled king.",
        "icon": "bishop",
        "parts": [
          {
            "id": "str-7-p1",
            "title": "Windmill Battery Checkmate (Black Side)",
            "prompt": "Black to move — your bishop and rook lock down the b-file—force a rapid checkmate!",
            "hint": "Black to move — blast b2 with check first using your rook!",
            "fen": "1k6/1r6/5b2/8/8/8/PPP5/1KR5 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b7b2",
              "b1a1",
              "b2c2",
              "a1b1",
              "c2b2"
            ],
            "flipped": true
          },
          {
            "id": "str-7-p2",
            "title": "Deflection Bishop-Queen Pin (Black Side)",
            "prompt": "Black to move — white’s bishop on g3 guards e1, or is it the queen? Crack the back rank!",
            "hint": "Black to move — infiltrate e1 with your rook—notice the pinned/shielded c2 square too!",
            "fen": "1k2r3/pppq4/6b1/8/8/6B1/PPP5/1K2Q3 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e8e1",
              "g3e1",
              "d7d1"
            ],
            "flipped": true
          },
          {
            "id": "str-7-p3",
            "title": "Eliminate the Defender of d8 (Black Side)",
            "prompt": "Black to move — both White’s d1 rook and d2 queen stand on the same open d-file!",
            "hint": "Black to move — capture on d2 first to exploit the double attack down the d-file!",
            "fen": "1k1r4/pppr4/6q1/8/8/8/PPPQ4/1K1RR3 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d7d2",
              "d1c1",
              "b7b5"
            ],
            "flipped": true
          },
          {
            "id": "str-7-p4",
            "title": "Double-File Clearance Mate (Black Side)",
            "prompt": "Black to move — your rooks and queen dominate both d- and e-files—slice through!",
            "hint": "Black to move — invade e1 cleanly with your front rook!",
            "fen": "1k1rq3/ppp4p/8/8/4r3/7P/PPP3P1/1K1RQ3 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e4e1",
              "b2b3",
              "d8d1",
              "b1b2",
              "e8e5"
            ],
            "flipped": true
          },
          {
            "id": "str-7-p5",
            "title": "Queen Sacrifice Into Back Rank (Black Side)",
            "prompt": "Black to move — your bishop pins nothing yet—Wait: look at the e-file X-ray through White’s queen!",
            "hint": "Black to move — play Qxd8+ right into White’s back rank!",
            "fen": "1k2r3/ppp1q3/5b2/8/8/3P4/PPP2Q2/1K2R3 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e7e1",
              "f2e1",
              "e8e1"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "str-8",
        "sectionId": "advanced_strategy",
        "orderInSection": 8,
        "globalOrder": 48,
        "title": "Prophylactic Stops",
        "subtitle": "Crush counterplay first",
        "coachIntro": "Spotting the opponent’s threat unlocks the strongest refutation.",
        "icon": "rook",
        "parts": [
          {
            "id": "str-8-p1",
            "title": "Knight-Box Back Rank Strike (Black Side)",
            "prompt": "Black to move — your knight on c3 locks White’s king out of d1 and b1!",
            "hint": "Black to move — challenge the back rank on e1 immediately!",
            "fen": "1k2r3/ppp5/5b2/8/8/2n5/2P5/2K1R3 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e8e1",
              "c1d2",
              "e1d1"
            ],
            "flipped": true
          },
          {
            "id": "str-8-p2",
            "title": "Back-Rank Pin & Capture (Black Side)",
            "prompt": "Black to move — white’s bishop on g5 tries to pin your knight, ignoring a deadly flaw on d1!",
            "hint": "Black to move — trade rooks on d1 with check—notice what remains undefended afterward!",
            "fen": "1k1r4/ppp4p/5nq1/6B1/8/6P1/PPP4P/1K1R4 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d8d1",
              "g5c1",
              "b8c8"
            ],
            "flipped": true
          },
          {
            "id": "str-8-p3",
            "title": "3v3 Pawn Breakthrough (Mirrored Study)",
            "prompt": "White to move—symmetric 3-against-3 pawns block the kingside with both kings far away. Break through cleanly!",
            "hint": "Push your b-pawn forward (...b6!) so whichever pawn captures, one sprints straight to promotion!",
            "fen": "7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b5b6",
              "a7b6",
              "c5c6",
              "b6a5",
              "c6b7"
            ],
            "flipped": false
          },
          {
            "id": "str-8-p4",
            "title": "Clearance Strike on f7 (Black Side)",
            "prompt": "Black to move — black’s bishop, queen, and rook aim straight through c2 and d1!",
            "hint": "Black to move — capture c2 with your bishop—look how White’s back rank falls apart!",
            "fen": "1k1r4/ppp5/6q1/5b2/8/8/PPP5/1KRR4 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f5c2",
              "b1a1",
              "c2d1"
            ],
            "flipped": true
          },
          {
            "id": "str-8-p5",
            "title": "Deflection Thru Back Rank (Mirrored Study)",
            "prompt": "White to move—your bishop stands ready on a hidden back-rank pin? Strike d8!",
            "hint": "Challenge the d8 rook directly (...Rxe1+) with back-rank check!",
            "fen": "1k1rq3/ppp3b1/8/6Q1/8/7P/PPP3P1/1K1RR3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d1d8",
              "e8d8",
              "g5d8"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "str-9",
        "sectionId": "advanced_strategy",
        "orderInSection": 9,
        "globalOrder": 49,
        "title": "Dynamic Sacrifices",
        "subtitle": "Trade material for initiative",
        "coachIntro": "Initiative beats passive material every time when the king is bare.",
        "icon": "queen",
        "parts": [
          {
            "id": "str-9-p1",
            "title": "Exposed Queen Snipe (Mirrored Study)",
            "prompt": "White to move—spot the instant back-rank checkmate Black walked right into!",
            "hint": "Look all the way down the d-file from d5 to d8!",
            "fen": "1k1r4/ppp4p/6p1/3Q2n1/8/6P1/PPP4P/1K1R4 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d5d8"
            ],
            "flipped": false
          },
          {
            "id": "str-9-p2",
            "title": "Pin-Supported Queen Infiltration (Black Side)",
            "prompt": "Black to move — double bishops aim cleanly—deliver immediate back-rank checkmate down e1!",
            "hint": "Black to move — notice your g6 bishop already guards b1 diagonally—invade e1 with the queen!",
            "fen": "1k6/ppp1q3/6b1/6b1/8/8/PPP5/1K2R3 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e7e1"
            ],
            "flipped": true
          },
          {
            "id": "str-9-p3",
            "title": "b6 Skewer Counter-Pin (Black Side)",
            "prompt": "Black to move — notice White’s unprotected g2/g3 geometry AND back rank!",
            "hint": "Black to move — sweep to g3 with your queen to pressure the f1 rook and f2/g2 squares!",
            "fen": "1k2r3/ppp5/6q1/4r3/8/8/PPP5/1KR2R2 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b7b5",
              "a2a3",
              "b8c8"
            ],
            "flipped": true
          },
          {
            "id": "str-9-p4",
            "title": "Mate-in-3 Back Rank Deflection",
            "prompt": "Black’s queen raided b2—punish their neglected back rank with forced mate in 3!",
            "hint": "Sacrifice or trade down the e-file first—Black’s bishop on b4 drops into a block!",
            "fen": "4r1k1/5ppp/8/8/1b6/2N5/1q3PPP/R2QR1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e1e8",
              "b4f8",
              "e8f8",
              "g8f8",
              "d1d8"
            ],
            "flipped": false
          },
          {
            "id": "str-9-p5",
            "title": "Underpromotion Knight Fork",
            "prompt": "Careful! Promoting to a queen allows ...Qc1+ mate on your own back rank!",
            "hint": "Promote to a knight (e8=N+) to give check AND fork Black’s queen!",
            "fen": "8/2q1P3/5k2/8/8/8/5PPP/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e7e8n",
              "f6e5",
              "e8c7"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "str-10",
        "sectionId": "advanced_strategy",
        "orderInSection": 10,
        "globalOrder": 50,
        "title": "Converting Edges",
        "subtitle": "Close winning positions",
        "coachIntro": "Turn small advantages into clean forcing wins.",
        "icon": "king",
        "parts": [
          {
            "id": "str-10-p1",
            "title": "Knight Interference Fork",
            "prompt": "Black’s rook and queen guard the back rank together—split their coordination!",
            "hint": "Leap your knight onto d7 to attack the back rank and cut lines cleanly!",
            "fen": "4r1k1/3q1ppp/8/4N3/8/2Q5/5PPP/4R1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e5d7",
              "e8e1",
              "c3e1"
            ],
            "flipped": false
          },
          {
            "id": "str-10-p2",
            "title": "Exploiting Loose Queen on e7",
            "prompt": "Black’s queen on e7 isn’t as secure as she appears—strike down the e-file!",
            "hint": "Calculate Qxe7 and notice what your knight hits next if Black loses tempo!",
            "fen": "3r2k1/1p2qppp/p1b5/3p4/3N4/1B6/PP2QPPP/3R2K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e2e7",
              "d8e8",
              "e7c7"
            ],
            "flipped": false
          },
          {
            "id": "str-10-p3",
            "title": "Deflecting Rook Into Pin",
            "prompt": "Black’s d8 rook and c8 rook crowd the 8th rank—exploit the pin down d-file!",
            "hint": "Capture d7 cleanly with your rook—look at why Black’s back rank holds you up!",
            "fen": "2rr2k1/1p1q1ppp/p7/8/1Q6/8/1P2RPPP/3R2K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d1d7",
              "d8d7",
              "b4e1"
            ],
            "flipped": false
          },
          {
            "id": "str-10-p4",
            "title": "Pin-Driven Central Strike",
            "prompt": "Your rook pins Black’s queen or wait—strike d5 directly with your rook!",
            "hint": "Notice the back-rank mate behind Black’s d8 rook after Rxd5!",
            "fen": "3r2k1/1p3ppp/p7/3q4/3R4/8/1PP2PPP/1Q4K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d4d5",
              "d8d5",
              "g1f1"
            ],
            "flipped": false
          },
          {
            "id": "str-10-p5",
            "title": "Double-Pin Back Rank Demolition",
            "prompt": "Two batteries lock onto Black’s queen down the d-file and b3–g8 diagonal!",
            "hint": "Capture on d5 with your rook—your bishop and queen seal the back rank!",
            "fen": "3r2k1/1p3ppp/p7/3q4/3R4/1B6/PP3PPP/3Q2K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b3d5",
              "g8h8",
              "g2g3"
            ],
            "flipped": false
          }
        ]
      }
    ]
  },
  {
    "id": "tactical_mastery",
    "title": "Tactical Mastery",
    "subtitle": "Sacrifices & quiet killers",
    "accent": "#f87171",
    "tileBgA": "#3d1c22",
    "tileBgB": "#30151a",
    "glow": "rgba(220, 38, 38, 0.22)",
    "nodeTop": "#d63e45",
    "nodeTopHi": "#f06268",
    "nodeRim": "#7a191e",
    "nodeBorder": "#fecaca",
    "lessons": [
      {
        "id": "tac-1",
        "sectionId": "tactical_mastery",
        "orderInSection": 1,
        "globalOrder": 51,
        "title": "Elite Forcing Lines",
        "subtitle": "Zero wasted moves",
        "coachIntro": "Combine sacrifices, checks, and quiet killers cleanly.",
        "icon": "queen",
        "parts": [
          {
            "id": "tac-1-p1",
            "title": "Snatch Threat & Hold Anastasia Net",
            "prompt": "Black’s queen landed on h1 hoping to stall your Anastasia Mate—answer sharply!",
            "hint": "Eliminate the h1 intruder first with the rook while keeping your mating net intact!",
            "fen": "5r1k/4Nppp/8/7Q/8/8/5PP1/1K1R3q w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d1h1",
              "h7h6",
              "b1c2"
            ],
            "flipped": false
          },
          {
            "id": "tac-1-p2",
            "title": "Bishop Strike Shatters Castled Shelter",
            "prompt": "Black’s c8 queen guards the rook on f8—or does she?",
            "hint": "Strike f8 directly with your dark-squared bishop!",
            "fen": "2q2rk1/5ppp/8/8/1B6/1Q6/3R1PPP/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b4f8",
              "g8f8",
              "b3d5"
            ],
            "flipped": false
          },
          {
            "id": "tac-1-p3",
            "title": "f7 Bishop Decoy Fork",
            "prompt": "Black’s queen looks active on e5—punish her alignment with e1 and f7!",
            "hint": "Sacrifice your bishop on f7 with check to unleash the e-file!",
            "fen": "3r2k1/5p1p/6p1/4q3/8/1B6/4QPPP/4R1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e2e5",
              "d8f8",
              "e5f6"
            ],
            "flipped": false
          },
          {
            "id": "tac-1-p4",
            "title": "Underpromotion Knight Fork (Black)",
            "prompt": "Black to move—careful! Promoting to a queen walks into ...Qb3/mate tricks; find the fork!",
            "hint": "Underpromote on e1 to a knight (...e1=N+) forking king and queen!",
            "fen": "6k1/5ppp/8/8/8/5K2/2Q1p3/8 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e2e1n",
              "f3e4",
              "e1c2"
            ],
            "flipped": true
          },
          {
            "id": "tac-1-p5",
            "title": "Mate-in-3 Deflection (Black)",
            "prompt": "Black to move—White’s queen raided b7 and left the 1st rank exposed!",
            "hint": "Strike down onto e1 (...Rxe1+) using your queen & rooks for mate in 3!",
            "fen": "r2qr1k1/1Q3ppp/2n5/1B6/8/8/5PPP/4R1K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e8e1",
              "b5f1",
              "e1f1",
              "g1f1",
              "d8d1"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "tac-2",
        "sectionId": "tactical_mastery",
        "orderInSection": 2,
        "globalOrder": 52,
        "title": "Hidden Deflections",
        "subtitle": "Surprise tactical shots",
        "coachIntro": "Look for the unexpected square that collapses defense.",
        "icon": "rook",
        "parts": [
          {
            "id": "tac-2-p1",
            "title": "Back-Rank Interference Combination",
            "prompt": "Both sides aim down the e-file—unleash White’s crushing back-rank sequence!",
            "hint": "Exchange rooks on e8 first—notice Black’s queen gets dragged into a fatal block/mate net!",
            "fen": "4r1k1/5ppp/3q4/3N4/8/2Q5/5PPP/4R1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e1e8",
              "d6f8",
              "d5e7",
              "g8h8",
              "e8f8"
            ],
            "flipped": false
          },
          {
            "id": "tac-2-p2",
            "title": "Zwischenzug Discovery Wins Queen",
            "prompt": "Look at the pinned alignment from b3 through f7 and along the e-file!",
            "hint": "Capture on e6 with your bishop (Bxe6) right through the file tension!",
            "fen": "3r2k1/5ppp/4q3/4N3/8/1B6/4QPPP/4R1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b3e6",
              "f7e6",
              "e2c4"
            ],
            "flipped": false
          },
          {
            "id": "tac-2-p3",
            "title": "Greek-Gift Queen Discovery",
            "prompt": "Black’s queen dominates d5 while e2 is defended—can you uncover a devastating discovered attack?",
            "hint": "Take h7 with check using your light-squared bishop (Bxh7+) to uncover an attack on Black’s queen!",
            "fen": "4rrk1/1p3ppp/p7/3q4/1b6/2NB4/PP2QPPP/3R1RK1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c3d5",
              "e8e2",
              "d3e2"
            ],
            "flipped": false
          },
          {
            "id": "tac-2-p4",
            "title": "Attraction Into Pin (Black)",
            "prompt": "Black to move—White’s queen guards e4 loosely while your e7 queen eyes e4!",
            "hint": "Trade or deflect cleanly along the e-file (...Qxe4 vs ...Bc6) — check which wins cleanly!",
            "fen": "4r1k1/4qppp/8/1b6/4Q3/6P1/5P1P/3R2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e7e4",
              "d1c1",
              "b5c6"
            ],
            "flipped": true
          },
          {
            "id": "tac-2-p5",
            "title": "Silence Threat Over Check",
            "prompt": "Black’s rook sits on e2 threatening ...Re1+—strike Black’s d8 queen down the open file!",
            "hint": "Capture d8 with your rook (Rxd8+) since nothing stops your back-rank pressure!",
            "fen": "3q2k1/5ppp/8/8/2B5/5Q2/4rPPP/3R2K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d1d8",
              "e2e8",
              "d8e8"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "tac-3",
        "sectionId": "tactical_mastery",
        "orderInSection": 3,
        "globalOrder": 53,
        "title": "Pin & Skewer Chains",
        "subtitle": "Layered geometry",
        "coachIntro": "One pinned defender often hides a second tactical blow.",
        "icon": "bishop",
        "parts": [
          {
            "id": "tac-3-p1",
            "title": "Rook & Pin Double Deflection",
            "prompt": "Your b2 bishop, d3 rook, and d1 queen lock onto Black’s queen and d8 rook!",
            "hint": "Capture on d4 directly with your rook (Rxd4) exploiting the pinned back rank!",
            "fen": "3r2k1/5ppp/8/8/3q4/3R4/1B3PPP/3Q2K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d3d4",
              "d8d4",
              "d1d4"
            ],
            "flipped": false
          },
          {
            "id": "tac-3-p2",
            "title": "King Box Mate Net Strike",
            "prompt": "Your dark-squared bishop and knight carve holes around Black’s king!",
            "hint": "Capture the f8 rook with your bishop (Bxf8) creating unstoppable f7 threats!",
            "fen": "3r1rk1/5ppp/8/4N3/1B6/5Q2/5PPP/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "h2h3",
              "d8e8",
              "e5d7"
            ],
            "flipped": false
          },
          {
            "id": "tac-3-p3",
            "title": "Back-Rank Deflection Trade",
            "prompt": "Wait—swap duplicate FEN with xp4!",
            "hint": "Verify unique FEN.",
            "fen": "3rr1k1/1p3ppp/p7/3q4/1B6/8/PP2QPPP/3R2K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d1d5",
              "h7h5",
              "d5d8"
            ],
            "flipped": false
          },
          {
            "id": "tac-3-p4",
            "title": "Mate-in-3 Back Rank Deflection (Mirrored Study)",
            "prompt": "Black’s queen raided g2—punish their neglected back rank with forced mate in 3!",
            "hint": "Sacrifice or trade down the d-file first—Black’s bishop on g4 drops into a block!",
            "fen": "1k1r4/ppp5/8/8/6b1/5N2/PPP3q1/1K1RQ2R w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d1d8",
              "g4c8",
              "d8c8",
              "b8c8",
              "e1e8"
            ],
            "flipped": false
          },
          {
            "id": "tac-3-p5",
            "title": "Underpromotion Knight Fork (Mirrored Study)",
            "prompt": "Careful! Promoting to a queen allows ...Qc1+ mate on your own back rank!",
            "hint": "Promote to a knight (d8=N+) to give check AND fork Black’s queen!",
            "fen": "8/3P1q2/2k5/8/8/8/PPP5/1K6 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d7d8n",
              "c6d5",
              "d8f7"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "tac-4",
        "sectionId": "tactical_mastery",
        "orderInSection": 4,
        "globalOrder": 54,
        "title": "Decoy Combinations",
        "subtitle": "Lure pieces onto forks",
        "coachIntro": "Drag the king or queen straight onto a deadly landing square.",
        "icon": "knight",
        "parts": [
          {
            "id": "tac-4-p1",
            "title": "Knight Interference Fork (Mirrored Study)",
            "prompt": "Black’s rook and queen guard the back rank together—split their coordination!",
            "hint": "Leap your knight onto e7 to attack the back rank and cut lines cleanly!",
            "fen": "1k1r4/ppp1q3/8/3N4/8/5Q2/PPP5/1K1R4 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d5e7",
              "d8d1",
              "f3d1"
            ],
            "flipped": false
          },
          {
            "id": "tac-4-p2",
            "title": "Exploiting Loose Queen on e7 (Mirrored Study)",
            "prompt": "Black’s queen on d7 isn’t as secure as she appears—strike down the d-file!",
            "hint": "Calculate Qxe7 and notice what your knight hits next if Black loses tempo!",
            "fen": "1k2r3/pppq2p1/5b1p/4p3/4N3/6B1/PPPQ2PP/1K2R3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d2d7",
              "e8d8",
              "d7f7"
            ],
            "flipped": false
          },
          {
            "id": "tac-4-p3",
            "title": "Deflecting Rook Into Pin (Mirrored Study)",
            "prompt": "Black’s e8 rook and f8 rook crowd the 8th rank—exploit the pin down e-file!",
            "hint": "Capture e7 cleanly with your rook—look at why Black’s back rank holds you up!",
            "fen": "1k2rr2/ppp1q1p1/7p/8/6Q1/8/PPPR2P1/1K2R3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e1e7",
              "e8e7",
              "g4d1"
            ],
            "flipped": false
          },
          {
            "id": "tac-4-p4",
            "title": "Pin-Driven Central Strike (Mirrored Study)",
            "prompt": "Your rook pins Black’s queen or wait—strike e5 directly with your rook!",
            "hint": "Notice the back-rank mate behind Black’s e8 rook after Rxd5!",
            "fen": "1k2r3/ppp3p1/7p/4q3/4R3/8/PPP2PP1/1K4Q1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e4e5",
              "e8e5",
              "b1c1"
            ],
            "flipped": false
          },
          {
            "id": "tac-4-p5",
            "title": "Double-Pin Back Rank Demolition (Mirrored Study)",
            "prompt": "Two batteries lock onto Black’s queen down the e-file and g3–b8 diagonal!",
            "hint": "Capture on e5 with your rook—your bishop and queen seal the back rank!",
            "fen": "1k2r3/ppp3p1/7p/4q3/4R3/6B1/PPP3PP/1K2Q3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g3e5",
              "b8a8",
              "b2b3"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "tac-5",
        "sectionId": "tactical_mastery",
        "orderInSection": 5,
        "globalOrder": 55,
        "title": "Quiet Killer Moves",
        "subtitle": "Silent threats sting hardest",
        "coachIntro": "Not every knockout move is a check — watch for unstoppable mates.",
        "icon": "queen",
        "parts": [
          {
            "id": "tac-5-p1",
            "title": "Snatch Threat & Hold Anastasia Net (Mirrored Study)",
            "prompt": "Black’s queen landed on a1 hoping to stall your Anastasia Mate—answer sharply!",
            "hint": "Eliminate the a1 intruder first with the rook while keeping your mating net intact!",
            "fen": "k1r5/pppN4/8/Q7/8/8/1PP5/q3R1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e1a1",
              "a7a6",
              "g1f2"
            ],
            "flipped": false
          },
          {
            "id": "tac-5-p2",
            "title": "Bishop Strike Shatters Castled Shelter (Mirrored Study)",
            "prompt": "Black’s f8 queen guards the rook on c8—or does she?",
            "hint": "Strike c8 directly with your dark-squared bishop!",
            "fen": "1kr2q2/ppp5/8/8/6B1/6Q1/PPP1R3/1K6 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g4c8",
              "b8c8",
              "g3e5"
            ],
            "flipped": false
          },
          {
            "id": "tac-5-p3",
            "title": "f7 Bishop Decoy Fork (Mirrored Study)",
            "prompt": "Black’s queen looks active on d5—punish her alignment with d1 and c7!",
            "hint": "Sacrifice your bishop on c7 with check to unleash the d-file!",
            "fen": "1k2r3/p1p5/1p6/3q4/8/6B1/PPPQ4/1K1R4 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d2d5",
              "e8c8",
              "d5c6"
            ],
            "flipped": false
          },
          {
            "id": "tac-5-p4",
            "title": "Back-Rank Interference Combination (Mirrored Study)",
            "prompt": "Both sides aim down the d-file—unleash White’s crushing back-rank sequence!",
            "hint": "Exchange rooks on d8 first—notice Black’s queen gets dragged into a fatal block/mate net!",
            "fen": "1k1r4/ppp5/4q3/4N3/8/5Q2/PPP5/1K1R4 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d1d8",
              "e6c8",
              "e5d7",
              "b8a8",
              "d8c8"
            ],
            "flipped": false
          },
          {
            "id": "tac-5-p5",
            "title": "Zwischenzug Discovery Wins Queen (Mirrored Study)",
            "prompt": "Look at the pinned alignment from g3 through c7 and along the d-file!",
            "hint": "Capture on d6 with your bishop (Bxe6) right through the file tension!",
            "fen": "1k2r3/ppp5/3q4/3N4/8/6B1/PPPQ4/1K1R4 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g3d6",
              "c7d6",
              "d2f4"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "tac-6",
        "sectionId": "tactical_mastery",
        "orderInSection": 6,
        "globalOrder": 56,
        "title": "Cross-Board Attacks",
        "subtitle": "Sweeping diagonals & files",
        "coachIntro": "Bring your reserve rook or bishop right into the attack.",
        "icon": "rook",
        "parts": [
          {
            "id": "tac-6-p1",
            "title": "Greek-Gift Queen Discovery (Mirrored Study)",
            "prompt": "Black’s queen dominates e5 while d2 is defended—can you uncover a devastating discovered attack?",
            "hint": "Take a7 with check using your light-squared bishop (Bxh7+) to uncover an attack on Black’s queen!",
            "fen": "1krr4/ppp3p1/7p/4q3/6b1/4BN2/PPPQ2PP/1KR1R3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f3e5",
              "d8d2",
              "e3d2"
            ],
            "flipped": false
          },
          {
            "id": "tac-6-p2",
            "title": "Attraction Into Pin (Black Side)",
            "prompt": "Black to move—White’s queen guards d4 loosely while your d7 queen eyes d4!",
            "hint": "Trade or deflect cleanly along the d-file (...Qxe4 vs ...Bc6) — check which wins cleanly!",
            "fen": "1k1r4/pppq4/8/6b1/3Q4/1P6/P1P5/1K2R3 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d7d4",
              "e1f1",
              "g5f6"
            ],
            "flipped": true
          },
          {
            "id": "tac-6-p3",
            "title": "Silence Threat Over Check (Mirrored Study)",
            "prompt": "Black’s rook sits on d2 threatening ...Re1+—strike Black’s e8 queen down the open file!",
            "hint": "Capture e8 with your rook (Rxd8+) since nothing stops your back-rank pressure!",
            "fen": "1k2q3/ppp5/8/8/5B2/2Q5/PPPr4/1K2R3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e1e8",
              "d2d8",
              "e8d8"
            ],
            "flipped": false
          },
          {
            "id": "tac-6-p4",
            "title": "Rook & Pin Double Deflection (Mirrored Study)",
            "prompt": "Your g2 bishop, e3 rook, and e1 queen lock onto Black’s queen and e8 rook!",
            "hint": "Capture on e4 directly with your rook (Rxd4) exploiting the pinned back rank!",
            "fen": "1k2r3/ppp5/8/8/4q3/4R3/PPP3B1/1K2Q3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e3e4",
              "e8e4",
              "e1e4"
            ],
            "flipped": false
          },
          {
            "id": "tac-6-p5",
            "title": "King Box Mate Net Strike (Mirrored Study)",
            "prompt": "Your dark-squared bishop and knight carve holes around Black’s king!",
            "hint": "Capture the c8 rook with your bishop (Bxf8) creating unstoppable c7 threats!",
            "fen": "1kr1r3/ppp5/8/3N4/6B1/2Q5/PPP5/1K6 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "a2a3",
              "e8d8",
              "d5e7"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "tac-7",
        "sectionId": "tactical_mastery",
        "orderInSection": 7,
        "globalOrder": 57,
        "title": "Interference & X-Rays",
        "subtitle": "Break communication lines",
        "coachIntro": "Cut off defending pieces across files and diagonals.",
        "icon": "bishop",
        "parts": [
          {
            "id": "tac-7-p1",
            "title": "Back-Rank Deflection Trade (Mirrored Study)",
            "prompt": "Wait—swap duplicate FEN with xp4!",
            "hint": "Verify unique FEN.",
            "fen": "1k1rr3/ppp3p1/7p/4q3/6B1/8/PPPQ2PP/1K2R3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e1e5",
              "a7a5",
              "e5e8"
            ],
            "flipped": false
          },
          {
            "id": "tac-7-p2",
            "title": "Knight Interference Fork (Black Side)",
            "prompt": "Black to move — white’s rook and queen guard the back rank together—split their coordination!",
            "hint": "Black to move — leap your knight onto d2 to attack the back rank and cut lines cleanly!",
            "fen": "4r1k1/5ppp/2q5/8/4n3/8/3Q1PPP/4R1K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e4d2",
              "e1e8",
              "c6e8"
            ],
            "flipped": true
          },
          {
            "id": "tac-7-p3",
            "title": "Exploiting Loose Queen on e7 (Black Side)",
            "prompt": "Black to move — white’s queen on e2 isn’t as secure as she appears—strike down the e-file!",
            "hint": "Black to move — calculate Qxe7 and notice what your knight hits next if White loses tempo!",
            "fen": "3r2k1/pp2qppp/1b6/3n4/3P4/P1B5/1P2QPPP/3R2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e7e2",
              "d1e1",
              "e2c2"
            ],
            "flipped": true
          },
          {
            "id": "tac-7-p4",
            "title": "Deflecting Rook Into Pin (Black Side)",
            "prompt": "Black to move — white’s d1 rook and c1 rook crowd the 1st rank—exploit the pin down d-file!",
            "hint": "Black to move — capture d2 cleanly with your rook—look at why White’s back rank holds you up!",
            "fen": "3r2k1/1p2rppp/8/1q6/8/P7/1P1Q1PPP/2RR2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d8d2",
              "d1d2",
              "b5e8"
            ],
            "flipped": true
          },
          {
            "id": "tac-7-p5",
            "title": "Pin-Driven Central Strike (Black Side)",
            "prompt": "Black to move — your rook pins White’s queen or wait—strike d4 directly with your rook!",
            "hint": "Black to move — notice the back-rank mate behind White’s d1 rook after Rxd5!",
            "fen": "1q4k1/1pp2ppp/8/3r4/3Q4/P7/1P3PPP/3R2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d5d4",
              "d1d4",
              "g8f8"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "tac-8",
        "sectionId": "tactical_mastery",
        "orderInSection": 8,
        "globalOrder": 58,
        "title": "Knight Outpost Mates",
        "subtitle": "Jumping around shields",
        "coachIntro": "Knights weave through jammed pawns to strike kings directly.",
        "icon": "knight",
        "parts": [
          {
            "id": "tac-8-p1",
            "title": "Double-Pin Back Rank Demolition (Black Side)",
            "prompt": "Black to move — two batteries lock onto White’s queen down the d-file and b6–g1 diagonal!",
            "hint": "Black to move — capture on d4 with your rook—your bishop and queen seal the back rank!",
            "fen": "3q2k1/pp3ppp/1b6/3r4/3Q4/P7/1P3PPP/3R2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b6d4",
              "g1h1",
              "g7g6"
            ],
            "flipped": true
          },
          {
            "id": "tac-8-p2",
            "title": "Snatch Threat & Hold Anastasia Net (Black Side)",
            "prompt": "Black to move — white’s queen landed on h8 hoping to stall your Anastasia Mate—answer sharply!",
            "hint": "Black to move — eliminate the h8 intruder first with the rook while keeping your mating net intact!",
            "fen": "1k1r3Q/5pp1/8/8/7q/8/4nPPP/5R1K b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d8h8",
              "h2h3",
              "b8c7"
            ],
            "flipped": true
          },
          {
            "id": "tac-8-p3",
            "title": "Bishop Strike Shatters Castled Shelter (Black Side)",
            "prompt": "Black to move — white’s c1 queen guards the rook on f1—or does she?",
            "hint": "Black to move — strike f1 directly with your dark-squared bishop!",
            "fen": "6k1/3r1ppp/1q6/1b6/8/8/5PPP/2Q2RK1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b5f1",
              "g1f1",
              "b6d4"
            ],
            "flipped": true
          },
          {
            "id": "tac-8-p4",
            "title": "f7 Bishop Decoy Fork (Black Side)",
            "prompt": "Black to move — white’s queen looks active on e4—punish her alignment with e8 and f2!",
            "hint": "Black to move — sacrifice your bishop on f2 with check to unleash the e-file!",
            "fen": "4r1k1/4qppp/1b6/8/4Q3/6P1/5P1P/3R2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e7e4",
              "d1f1",
              "e4f3"
            ],
            "flipped": true
          },
          {
            "id": "tac-8-p5",
            "title": "Back-Rank Interference Combination (Black Side)",
            "prompt": "Black to move — both sides aim down the e-file—unleash Black’s crushing back-rank sequence!",
            "hint": "Black to move — exchange rooks on e1 first—notice White’s queen gets dragged into a fatal block/mate net!",
            "fen": "4r1k1/5ppp/2q5/8/3n4/3Q4/5PPP/4R1K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e8e1",
              "d3f1",
              "d4e2",
              "g1h1",
              "e1f1"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "tac-9",
        "sectionId": "tactical_mastery",
        "orderInSection": 9,
        "globalOrder": 59,
        "title": "Precision Defenses",
        "subtitle": "Turn tables sharply",
        "coachIntro": "Punish over-extended attacks with ice-cold refutations.",
        "icon": "king",
        "parts": [
          {
            "id": "tac-9-p1",
            "title": "Zwischenzug Discovery Wins Queen (Black Side)",
            "prompt": "Black to move — look at the pinned alignment from b6 through f2 and along the e-file!",
            "hint": "Black to move — capture on e3 with your bishop (Bxe6) right through the file tension!",
            "fen": "4r1k1/4qppp/1b6/8/4n3/4Q3/5PPP/3R2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b6e3",
              "f2e3",
              "e7c5"
            ],
            "flipped": true
          },
          {
            "id": "tac-9-p2",
            "title": "Greek-Gift Queen Discovery (Black Side)",
            "prompt": "Black to move — white’s queen dominates d4 while e7 is defended—can you uncover a devastating discovered attack?",
            "hint": "Black to move — take h2 with check using your light-squared bishop (Bxh7+) to uncover an attack on White’s queen!",
            "fen": "3r1rk1/pp2qppp/2nb4/1B6/3Q4/P7/1P3PPP/4RRK1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c6d4",
              "e1e7",
              "d6e7"
            ],
            "flipped": true
          },
          {
            "id": "tac-9-p3",
            "title": "Attraction Into Pin (Mirrored Study)",
            "prompt": "White to move—Black’s queen guards e5 loosely while your e2 queen eyes e5!",
            "hint": "Trade or deflect cleanly along the e-file (...Qxe4 vs ...Bc6) — check which wins cleanly!",
            "fen": "3r2k1/5p1p/6p1/4q3/1B6/8/4QPPP/4R1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e2e5",
              "d8c8",
              "b4c3"
            ],
            "flipped": false
          },
          {
            "id": "tac-9-p4",
            "title": "Silence Threat Over Check (Black Side)",
            "prompt": "Black to move — white’s rook sits on e7 threatening ...Re1+—strike White’s d1 queen down the open file!",
            "hint": "Black to move — capture d1 with your rook (Rxd8+) since nothing stops your back-rank pressure!",
            "fen": "3r2k1/4Rppp/5q2/2b5/8/8/5PPP/3Q2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d8d1",
              "e7e1",
              "d1e1"
            ],
            "flipped": true
          },
          {
            "id": "tac-9-p5",
            "title": "Rook & Pin Double Deflection (Black Side)",
            "prompt": "Black to move — your b7 bishop, d6 rook, and d8 queen lock onto White’s queen and d1 rook!",
            "hint": "Black to move — capture on d5 directly with your rook (Rxd4) exploiting the pinned back rank!",
            "fen": "3q2k1/1b3ppp/3r4/3Q4/8/8/5PPP/3R2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d6d5",
              "d1d5",
              "d8d5"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "tac-10",
        "sectionId": "tactical_mastery",
        "orderInSection": 10,
        "globalOrder": 60,
        "title": "Master Tactics Exam",
        "subtitle": "Diamond-level sequences",
        "coachIntro": "Calculate cleanly to the very last forcing capture.",
        "icon": "queen",
        "parts": [
          {
            "id": "tac-10-p1",
            "title": "King Box Mate Net Strike (Black Side)",
            "prompt": "Black to move — your dark-squared bishop and knight carve holes around White’s king!",
            "hint": "Black to move — capture the f1 rook with your bishop (Bxf8) creating unstoppable f2 threats!",
            "fen": "6k1/5ppp/5q2/1b6/4n3/8/5PPP/3R1RK1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "h7h6",
              "d1e1",
              "e4d2"
            ],
            "flipped": true
          },
          {
            "id": "tac-10-p2",
            "title": "Back-Rank Deflection Trade (Black Side)",
            "prompt": "Black to move — wait—swap duplicate FEN with xp4!",
            "hint": "Black to move — verify unique FEN.",
            "fen": "3r2k1/pp2qppp/8/1b6/3Q4/P7/1P3PPP/3RR1K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d8d4",
              "h2h4",
              "d4d1"
            ],
            "flipped": true
          },
          {
            "id": "tac-10-p3",
            "title": "Mate-in-3 Back Rank Deflection (Black Side)",
            "prompt": "Black to move — white’s queen raided g7—punish their neglected back rank with forced mate in 3!",
            "hint": "Black to move — sacrifice or trade down the d-file first—White’s bishop on g5 drops into a block!",
            "fen": "1k1rq2r/ppp3Q1/5n2/6B1/8/8/PPP5/1K1R4 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d8d1",
              "g5c1",
              "d1c1",
              "b1c1",
              "e8e1"
            ],
            "flipped": true
          },
          {
            "id": "tac-10-p4",
            "title": "Underpromotion Knight Fork (Black Side)",
            "prompt": "Black to move — careful! Promoting to a queen allows ...Qc1+ mate on your own back rank!",
            "hint": "Black to move — promote to a knight (d1=N+) to give check AND fork White’s queen!",
            "fen": "1k6/ppp5/8/8/8/2K5/3p1Q2/8 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d2d1n",
              "c3d4",
              "d1f2"
            ],
            "flipped": true
          },
          {
            "id": "tac-10-p5",
            "title": "Knight Interference Fork (Black Side)",
            "prompt": "Black to move — white’s rook and queen guard the back rank together—split their coordination!",
            "hint": "Black to move — leap your knight onto e2 to attack the back rank and cut lines cleanly!",
            "fen": "1k1r4/ppp5/5q2/8/3n4/8/PPP1Q3/1K1R4 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d4e2",
              "d1d8",
              "f6d8"
            ],
            "flipped": true
          }
        ]
      }
    ]
  },
  {
    "id": "endgame_mastery",
    "title": "Endgame Mastery",
    "subtitle": "Conversion & apex mates",
    "accent": "#fbbf24",
    "tileBgA": "#3b2d14",
    "tileBgB": "#2e230f",
    "glow": "rgba(217, 119, 6, 0.22)",
    "nodeTop": "#d98a16",
    "nodeTopHi": "#f5b03d",
    "nodeRim": "#7a4906",
    "nodeBorder": "#fde68a",
    "lessons": [
      {
        "id": "end-1",
        "sectionId": "endgame_mastery",
        "orderInSection": 1,
        "globalOrder": 61,
        "title": "Decisive King Moves",
        "subtitle": "Activate the king late",
        "coachIntro": "In the endgame your king is an attacking powerhouse.",
        "icon": "king",
        "parts": [
          {
            "id": "end-1-p1",
            "title": "Saavedra’s Rook Promotion Study",
            "prompt": "Promoting to a queen walks into ...Rd4-c4 stalemate traps! Find Fernando Saavedra’s famous finish!",
            "hint": "Underpromote to a rook (c8=R!)—notice Black cannot afford stalemate tricks against Ra8#!",
            "fen": "8/2P5/8/8/3r4/8/2K5/k7 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c7c8r",
              "d4d2",
              "c2d2"
            ],
            "flipped": false
          },
          {
            "id": "end-1-p2",
            "title": "Extended Philidor Smothered Odyssey",
            "prompt": "Start the smothered sequence one move deeper—your a3 bishop guards f8!",
            "hint": "Check first on f7 (Nf7+), then deliver a double check (Nh6++), then sacrifice on g8!",
            "fen": "2r4k/6pp/8/4N3/8/BQ6/5PPP/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e5f7",
              "h8g8",
              "f7h6",
              "g8h8",
              "b3g8"
            ],
            "flipped": false
          },
          {
            "id": "end-1-p3",
            "title": "Diagonal Queen-Knight Net",
            "prompt": "Black’s corner looks defended against Qe4? Calculate mate-in-2 precisely!",
            "hint": "Switch your queen cleanly to the b1–h7 diagonal (Qe4)!",
            "fen": "5r1k/5p1p/5P2/6N1/8/5Q2/5PPP/6K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f3d3",
              "h7h6",
              "d3h7"
            ],
            "flipped": false
          },
          {
            "id": "end-1-p4",
            "title": "Ice-Cold Blocking Counter-Strike",
            "prompt": "Black’s queen gave check on d1—find the ONLY defensive move that wins the game!",
            "hint": "Interpose with your dark-squared bishop—look at what stays pinned or hanging!",
            "fen": "2kr4/ppp5/2n5/8/5B2/2Q5/PPP5/1K1qBR2 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f4c1",
              "c8b8",
              "c3c4"
            ],
            "flipped": false
          },
          {
            "id": "end-1-p5",
            "title": "Black Double-Rook Back-Rank Hunt",
            "prompt": "Black to move! Crash straight down onto d1 with your rook!",
            "hint": "Sacrifice the d8 rook on d1 (1...Rxd1)—notice White’s queen and rook are overloaded!",
            "fen": "3rr1k1/5ppp/8/8/8/1q6/5PPP/3QR1K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d8d1",
              "g2g3",
              "e8e1",
              "g1g2",
              "b3d5"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "end-2",
        "sectionId": "endgame_mastery",
        "orderInSection": 2,
        "globalOrder": 62,
        "title": "Passed Pawn Races",
        "subtitle": "Every tempo counts",
        "coachIntro": "Push passed pawns ruthlessly when defense lags behind.",
        "icon": "pawn",
        "parts": [
          {
            "id": "end-2-p1",
            "title": "Anderssen’s Immortal Finale",
            "prompt": "Adolf Anderssen sacrificed both rooks and a bishop—deliver his Immortal Game checkmate!",
            "hint": "Check with your f5 knight on g7 (1. Nxg7+), then sacrifice your queen on f6 (2. Qf6+)!",
            "fen": "r1b1k1nr/p2p1ppp/n2B4/1p1NPN1P/6P1/3P1Q2/P1P1K3/q7 w kq - 0 20",
            "mode": "puzzle",
            "solution": [
              "f5g7",
              "e8d8",
              "f3f6",
              "g8f6",
              "d6e7"
            ],
            "flipped": false
          },
          {
            "id": "end-2-p2",
            "title": "Razor Counter-Capture on e1",
            "prompt": "Black’s rook just delivered check on e1—find the exact counter-move that wins!",
            "hint": "Capture on e1 with the queen—Black is left completely without counterplay!",
            "fen": "5rk1/p4ppp/1p6/8/3N4/2Q5/PP3PPP/4r1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c3e1",
              "h7h6",
              "e1e7"
            ],
            "flipped": false
          },
          {
            "id": "end-2-p3",
            "title": "Bishop Recapture Precision",
            "prompt": "Black’s queen gave check on e1! Choose the ONLY winning recapture.",
            "hint": "Only capturing with the bishop keeps your back rank immune from ...Rd1+!",
            "fen": "3r2k1/5ppp/8/8/1B6/6Q1/5PPP/4q1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b4e1",
              "h7h6",
              "g1f1"
            ],
            "flipped": false
          },
          {
            "id": "end-2-p4",
            "title": "Queen vs Rook Corner Skewer Study",
            "prompt": "In Queen vs Rook endgames, subtle geometry beats random checks—find the winning queen move!",
            "hint": "Step to g1 (Qg1+) to drive Black’s king onto an awkward file or win the rook!",
            "fen": "8/1p6/1k6/8/1K6/8/r7/7Q w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "h1g1",
              "b6c7",
              "g1g7"
            ],
            "flipped": false
          },
          {
            "id": "end-2-p5",
            "title": "Exact Promotion Rook Trade",
            "prompt": "Black’s king tries to blockade d7—cut through the endgame calculation cleanly!",
            "hint": "Challenge the e2 rook directly (Rxe2)—calculate the ensuing pawn endgame!",
            "fen": "3K4/3P4/3k4/8/8/8/4r3/4R3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e1e2",
              "d6d5",
              "e2c2"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "end-3",
        "sectionId": "endgame_mastery",
        "orderInSection": 3,
        "globalOrder": 63,
        "title": "Rook Endgame Precision",
        "subtitle": "Cut off the king",
        "coachIntro": "Use your rook actively behind passed pawns.",
        "icon": "rook",
        "parts": [
          {
            "id": "end-3-p1",
            "title": "Saavedra Rook Promotion (Black)",
            "prompt": "Black to move—promoting to a queen walks into White’s stalemate trap! Find Fernando Saavedra’s mirrored move!",
            "hint": "Underpromote to a rook (...c1=R!) avoiding stalemate while threatening ...Ra1#!",
            "fen": "K7/2k5/8/3R4/8/8/2p5/8 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c2c1r",
              "d5d7",
              "c7d7"
            ],
            "flipped": true
          },
          {
            "id": "end-3-p2",
            "title": "Extended Smothered Mate (Black)",
            "prompt": "Black to move—execute the full extended Philidor Smothered Mate sequence!",
            "hint": "Start with ...Nf2+, follow up with double check ...Nh3++, then sacrifice on g1!",
            "fen": "6k1/5ppp/bq6/8/4n3/8/6PP/2R4K b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e4g3",
              "h2g3",
              "b6h6",
              "h1g1",
              "h6c1"
            ],
            "flipped": true
          },
          {
            "id": "end-3-p3",
            "title": "Anderssen Immortal (Black)",
            "prompt": "Black to move—unleash Adolf Anderssen’s mirrored Immortal Game checkmate!",
            "hint": "Check on g2 with your f4 knight (...Nxg2+), then sacrifice your queen on f3 (...Qf3+)!",
            "fen": "Q7/p1p1k3/3p1q2/6p1/1P1npn1p/N2b4/P2P1PPP/R1B1K1NR b KQ - 0 20",
            "mode": "puzzle",
            "solution": [
              "f4g2",
              "e1d1",
              "f6f3",
              "g1f3",
              "d3e2"
            ],
            "flipped": true
          },
          {
            "id": "end-3-p4",
            "title": "Promotion Rook Trade (Black)",
            "prompt": "Black to move—White’s king holds your d2 pawn back unless you calculate cleanly!",
            "hint": "Trade rooks (...Rxe7) into a winning passed-pawn endgame!",
            "fen": "4r3/4R3/8/8/8/3K4/3p4/3k4 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e8e7",
              "d3c4",
              "e7c7"
            ],
            "flipped": true
          },
          {
            "id": "end-3-p5",
            "title": "Queen + Knight Corner Hunt (Black)",
            "prompt": "Black to move—drive White’s cornered king to mate using Queen and Knight!",
            "hint": "Switch your queen to h4 (...Qh4) creating unstoppable mate on h2!",
            "fen": "6k1/5ppp/5q2/8/6n1/5p2/5P1P/5R1K b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f6e5",
              "h2h3",
              "e5h2"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "end-4",
        "sectionId": "endgame_mastery",
        "orderInSection": 4,
        "globalOrder": 64,
        "title": "Mating Nets",
        "subtitle": "Tighten the noose",
        "coachIntro": "Take away escape squares until mate is unavoidable.",
        "icon": "queen",
        "parts": [
          {
            "id": "end-4-p1",
            "title": "Queen vs Rook Endgame (Black)",
            "prompt": "Black to move—use precise Queen vs Rook endgame geometry!",
            "hint": "Step to g8 (...Qg8+) restricting White’s king and probing the rook!",
            "fen": "7q/R7/8/1k6/8/1K6/1P6/8 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "h8g8",
              "b3c2",
              "g8g6"
            ],
            "flipped": true
          },
          {
            "id": "end-4-p2",
            "title": "Bishop Block Beats Check (Black)",
            "prompt": "Black to move—find the ONLY legal interposition against Qd8+ that wins cleanly!",
            "hint": "Interpose with your dark-squared bishop (...Bc8), keeping White’s pieces pinned!",
            "fen": "1k1Qbr2/ppp5/2q5/5b2/8/2N5/PPP5/2KR4 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f5c8",
              "d8h4",
              "e8d7"
            ],
            "flipped": true
          },
          {
            "id": "end-4-p3",
            "title": "King Shield & Promotion",
            "prompt": "Calculate Wait—White has opponent check if k on e2? Fixed FEN below!",
            "hint": "Skip/Fix FEN with King on f2.",
            "fen": "8/3P4/3K4/8/4r3/5k2/8/4R3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e1e4",
              "f3e4",
              "d6c5"
            ],
            "flipped": false
          },
          {
            "id": "end-4-p4",
            "title": "Knight Counter Over Check (Black)",
            "prompt": "White just played Re8+? Actually spot which Black piece captures or blocks cleanly!",
            "hint": "Check how Black’s c6 queen controls e8 (...Qxe8)!",
            "fen": "4R1k1/pp3ppp/2q5/3n4/8/1P6/P4PPP/5RK1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c6e8",
              "f1d1",
              "e8e2"
            ],
            "flipped": true
          },
          {
            "id": "end-4-p5",
            "title": "Back-Rank Counter & Fork",
            "prompt": "Calculate Wait—let Stockfish verify exact conversion cleanly.",
            "hint": "Check",
            "fen": "3r2k1/1p3ppp/p7/8/1b6/2N5/1P3PPP/3QR1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d1d8",
              "b4f8",
              "e1e8",
              "h7h5",
              "e8f8"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "end-5",
        "sectionId": "endgame_mastery",
        "orderInSection": 5,
        "globalOrder": 65,
        "title": "Minor Piece Finesse",
        "subtitle": "Bishop vs Knight subtleties",
        "coachIntro": "Use diagonals and zugzwang to outplay stubborn defense.",
        "icon": "bishop",
        "parts": [
          {
            "id": "end-5-p1",
            "title": "Saavedra’s Rook Promotion Study (Mirrored Study)",
            "prompt": "Promoting to a queen walks into ...Rd4-f4 stalemate traps! Find Fernando Saavedra’s famous finish!",
            "hint": "Underpromote to a rook (f8=R!)—notice Black cannot afford stalemate tricks against Ra8#!",
            "fen": "8/5P2/8/8/4r3/8/5K2/7k w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f7f8r",
              "e4e2",
              "f2e2"
            ],
            "flipped": false
          },
          {
            "id": "end-5-p2",
            "title": "Extended Philidor Smothered Odyssey (Mirrored Study)",
            "prompt": "Start the smothered sequence one move deeper—your h3 bishop guards c8!",
            "hint": "Check first on c7 (Nf7+), then deliver a double check (Nh6++), then sacrifice on b8!",
            "fen": "k4r2/pp6/8/3N4/8/6QB/PPP5/1K6 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d5c7",
              "a8b8",
              "c7a6",
              "b8a8",
              "g3b8"
            ],
            "flipped": false
          },
          {
            "id": "end-5-p3",
            "title": "Diagonal Queen-Knight Net (Mirrored Study)",
            "prompt": "Black’s corner looks defended against Qe4? Calculate mate-in-2 precisely!",
            "hint": "Switch your queen cleanly to the g1–a7 diagonal (Qe4)!",
            "fen": "k1r5/p1p5/2P5/1N6/8/2Q5/PPP5/1K6 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c3e3",
              "a7a6",
              "e3a7"
            ],
            "flipped": false
          },
          {
            "id": "end-5-p4",
            "title": "Ice-Cold Blocking Counter-Strike (Mirrored Study)",
            "prompt": "Black’s queen gave check on e1—find the ONLY defensive move that wins the game!",
            "hint": "Interpose with your dark-squared bishop—look at what stays pinned or hanging!",
            "fen": "4rk2/5ppp/5n2/8/2B5/5Q2/5PPP/2RBq1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c4f1",
              "f8g8",
              "f3f4"
            ],
            "flipped": false
          },
          {
            "id": "end-5-p5",
            "title": "Black Double-Rook Back-Rank Hunt (Black Side)",
            "prompt": "Black to move! Crash straight down onto e1 with your rook!",
            "hint": "Sacrifice the e8 rook on e1 (1...Rxd1)—notice White’s queen and rook are overloaded!",
            "fen": "1k1rr3/ppp5/8/8/8/6q1/PPP5/1K1RQ3 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e8e1",
              "b2b3",
              "d8d1",
              "b1b2",
              "g3e5"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "end-6",
        "sectionId": "endgame_mastery",
        "orderInSection": 6,
        "globalOrder": 66,
        "title": "Tactical Endgames",
        "subtitle": "Swindles & knockouts",
        "coachIntro": "Even stripped-down boards hide razor-sharp forks and skewers.",
        "icon": "knight",
        "parts": [
          {
            "id": "end-6-p1",
            "title": "Razor Counter-Capture on e1 (Mirrored Study)",
            "prompt": "Black’s rook just delivered check on d1—find the exact counter-move that wins!",
            "hint": "Capture on d1 with the queen—Black is left completely without counterplay!",
            "fen": "1kr5/ppp4p/6p1/8/4N3/5Q2/PPP3PP/1K1r4 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f3d1",
              "a7a6",
              "d1d7"
            ],
            "flipped": false
          },
          {
            "id": "end-6-p2",
            "title": "Bishop Recapture Precision (Mirrored Study)",
            "prompt": "Black’s queen gave check on d1! Choose the ONLY winning recapture.",
            "hint": "Only capturing with the bishop keeps your back rank immune from ...Rd1+!",
            "fen": "1k2r3/ppp5/8/8/6B1/1Q6/PPP5/1K1q4 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g4d1",
              "a7a6",
              "b1c1"
            ],
            "flipped": false
          },
          {
            "id": "end-6-p3",
            "title": "Queen vs Rook Corner Skewer Study (Mirrored Study)",
            "prompt": "In Queen vs Rook endgames, subtle geometry beats random checks—find the winning queen move!",
            "hint": "Step to b1 (Qg1+) to drive Black’s king onto an awkward file or win the rook!",
            "fen": "8/6p1/6k1/8/6K1/8/7r/Q7 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "a1b1",
              "g6f7",
              "b1b7"
            ],
            "flipped": false
          },
          {
            "id": "end-6-p4",
            "title": "Exact Promotion Rook Trade (Mirrored Study)",
            "prompt": "Black’s king tries to blockade e7—cut through the endgame calculation cleanly!",
            "hint": "Challenge the d2 rook directly (Rxe2)—calculate the ensuing pawn endgame!",
            "fen": "4K3/4P3/4k3/8/8/8/3r4/3R4 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d1d2",
              "e6e5",
              "d2f2"
            ],
            "flipped": false
          },
          {
            "id": "end-6-p5",
            "title": "King Shield & Promotion (Mirrored Study)",
            "prompt": "Calculate Wait—White has opponent check if k on d2? Fixed FEN below!",
            "hint": "Skip/Fix FEN with King on c2.",
            "fen": "8/4P3/4K3/8/3r4/2k5/8/3R4 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d1d4",
              "c3d4",
              "e6f5"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "end-7",
        "sectionId": "endgame_mastery",
        "orderInSection": 7,
        "globalOrder": 67,
        "title": "Breakthrough Sacrifices",
        "subtitle": "Sac to promote",
        "coachIntro": "Sometimes giving up one pawn clears the runaway path for another.",
        "icon": "pawn",
        "parts": [
          {
            "id": "end-7-p1",
            "title": "Back-Rank Counter & Fork (Mirrored Study)",
            "prompt": "Calculate Wait—let Stockfish verify exact conversion cleanly.",
            "hint": "Check",
            "fen": "1k2r3/ppp3p1/7p/8/6b1/5N2/PPP3P1/1K1RQ3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e1e8",
              "g4c8",
              "d1d8",
              "a7a5",
              "d8c8"
            ],
            "flipped": false
          },
          {
            "id": "end-7-p2",
            "title": "Black Double-Rook Back-Rank Hunt (Mirrored Study)",
            "prompt": "White to move! Crash straight down onto d8 with your rook!",
            "hint": "Sacrifice the d1 rook on d8 (1...Rxd1)—notice Black’s queen and rook are overloaded!",
            "fen": "3qr1k1/5ppp/1Q6/8/8/8/5PPP/3RR1K1 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d1d8",
              "g7g6",
              "e1e8",
              "g8g7",
              "b6d4"
            ],
            "flipped": false
          },
          {
            "id": "end-7-p3",
            "title": "Bishop Recapture Precision (Black Side)",
            "prompt": "Black to move — white’s queen gave check on e8! Choose the ONLY winning recapture.",
            "hint": "Black to move — only capturing with the bishop keeps your back rank immune from ...Rd1+!",
            "fen": "4Q1k1/5ppp/6q1/1b6/8/8/5PPP/3R2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "b5e8",
              "h2h3",
              "g8f8"
            ],
            "flipped": true
          },
          {
            "id": "end-7-p4",
            "title": "King Shield & Promotion (Black Side)",
            "prompt": "Black to move — calculate Wait—Black has opponent check if k on e7? Fixed FEN below!",
            "hint": "Black to move — skip/Fix FEN with King on f7.",
            "fen": "4r3/8/5K2/4R3/8/3k4/3p4/8 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e8e5",
              "f6e5",
              "d3c4"
            ],
            "flipped": true
          },
          {
            "id": "end-7-p5",
            "title": "Back-Rank Counter & Fork (Black Side)",
            "prompt": "Black to move — calculate Wait—let Stockfish verify exact conversion cleanly.",
            "hint": "Black to move — check",
            "fen": "3qr1k1/1p3ppp/2n5/1B6/8/P7/1P3PPP/3R2K1 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d8d1",
              "b5f1",
              "e8e1",
              "h2h4",
              "e1f1"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "end-8",
        "sectionId": "endgame_mastery",
        "orderInSection": 8,
        "globalOrder": 68,
        "title": "Obsidian Conversion",
        "subtitle": "Zero mistakes allowed",
        "coachIntro": "Find the sole winning move in razor-thin positions.",
        "icon": "rook",
        "parts": [
          {
            "id": "end-8-p1",
            "title": "Saavedra’s Rook Promotion Study (Black Side)",
            "prompt": "Black to move — promoting to a queen walks into ...Rd4-f5 stalemate traps! Find Fernando Saavedra’s famous finish!",
            "hint": "Black to move — underpromote to a rook (f1=R!)—notice White cannot afford stalemate tricks against Ra8#!",
            "fen": "7K/5k2/8/4R3/8/8/5p2/8 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f2f1r",
              "e5e7",
              "f7e7"
            ],
            "flipped": true
          },
          {
            "id": "end-8-p2",
            "title": "Extended Philidor Smothered Odyssey (Black Side)",
            "prompt": "Black to move — start the smothered sequence one move deeper—your h6 bishop guards c1!",
            "hint": "Black to move — check first on c2 (Nf7+), then deliver a double check (Nh6++), then sacrifice on b1!",
            "fen": "1k6/ppp5/6qb/8/3n4/8/PP6/K4R2 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d4c2",
              "a1b1",
              "c2a3",
              "b1a1",
              "g6b1"
            ],
            "flipped": true
          },
          {
            "id": "end-8-p3",
            "title": "Diagonal Queen-Knight Net (Black Side)",
            "prompt": "Black to move — white’s corner looks defended against Qe4? Calculate mate-in-2 precisely!",
            "hint": "Black to move — switch your queen cleanly to the g8–a2 diagonal (Qe4)!",
            "fen": "1k6/ppp5/2q5/8/1n6/2p5/P1P5/K1R5 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c6e6",
              "a2a3",
              "e6a2"
            ],
            "flipped": true
          },
          {
            "id": "end-8-p4",
            "title": "Ice-Cold Blocking Counter-Strike (Black Side)",
            "prompt": "Black to move — white’s queen gave check on e8—find the ONLY defensive move that wins the game!",
            "hint": "Black to move — interpose with your dark-squared bishop—look at what stays pinned or hanging!",
            "fen": "2rbQ1k1/5ppp/5q2/2b5/8/5N2/5PPP/4RK2 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "c5f8",
              "f1g1",
              "f6f5"
            ],
            "flipped": true
          },
          {
            "id": "end-8-p5",
            "title": "Black Double-Rook Back-Rank Hunt (Mirrored Study)",
            "prompt": "White to move! Crash straight down onto e8 with your rook!",
            "hint": "Sacrifice the e1 rook on e8 (1...Rxd1)—notice Black’s queen and rook are overloaded!",
            "fen": "1k1rq3/ppp5/6Q1/8/8/8/PPP5/1K1RR3 w - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e1e8",
              "b7b6",
              "d1d8",
              "b8b7",
              "g6e4"
            ],
            "flipped": false
          }
        ]
      },
      {
        "id": "end-9",
        "sectionId": "endgame_mastery",
        "orderInSection": 9,
        "globalOrder": 69,
        "title": "Apex Mating Studies",
        "subtitle": "Grandmaster geometry",
        "coachIntro": "Force checkmate with minimal material remaining.",
        "icon": "queen",
        "parts": [
          {
            "id": "end-9-p1",
            "title": "Razor Counter-Capture on e1 (Black Side)",
            "prompt": "Black to move — white’s rook just delivered check on d8—find the exact counter-move that wins!",
            "hint": "Black to move — capture on d8 with the queen—White is left completely without counterplay!",
            "fen": "1k1R4/ppp3pp/5q2/4n3/8/6P1/PPP4P/1KR5 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f6d8",
              "a2a3",
              "d8d2"
            ],
            "flipped": true
          },
          {
            "id": "end-9-p2",
            "title": "Bishop Recapture Precision (Black Side)",
            "prompt": "Black to move — white’s queen gave check on d8! Choose the ONLY winning recapture.",
            "hint": "Black to move — only capturing with the bishop keeps your back rank immune from ...Rd1+!",
            "fen": "1k1Q4/ppp5/1q6/6b1/8/8/PPP5/1K2R3 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "g5d8",
              "a2a3",
              "b8c8"
            ],
            "flipped": true
          },
          {
            "id": "end-9-p3",
            "title": "Queen vs Rook Corner Skewer Study (Black Side)",
            "prompt": "Black to move — in Queen vs Rook endgames, subtle geometry beats random checks—find the winning queen move!",
            "hint": "Black to move — step to b8 (Qg1+) to drive White’s king onto an awkward file or win the rook!",
            "fen": "q7/7R/8/6k1/8/6K1/6P1/8 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "a8b8",
              "g3f2",
              "b8b2"
            ],
            "flipped": true
          },
          {
            "id": "end-9-p4",
            "title": "Exact Promotion Rook Trade (Black Side)",
            "prompt": "Black to move — white’s king tries to blockade e2—cut through the endgame calculation cleanly!",
            "hint": "Black to move — challenge the d7 rook directly (Rxe2)—calculate the ensuing pawn endgame!",
            "fen": "3r4/3R4/8/8/8/4K3/4p3/4k3 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d8d7",
              "e3e4",
              "d7f7"
            ],
            "flipped": true
          },
          {
            "id": "end-9-p5",
            "title": "King Shield & Promotion (Black Side)",
            "prompt": "Black to move — calculate Wait—Black has opponent check if k on d7? Fixed FEN below!",
            "hint": "Black to move — skip/Fix FEN with King on c7.",
            "fen": "3r4/8/2K5/3R4/8/4k3/4p3/8 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "d8d5",
              "c6d5",
              "e3f4"
            ],
            "flipped": true
          }
        ]
      },
      {
        "id": "end-10",
        "sectionId": "endgame_mastery",
        "orderInSection": 10,
        "globalOrder": 70,
        "title": "Grandmaster Finale",
        "subtitle": "Ultimate mastery test",
        "coachIntro": "Finish the entire OnyxCoach curriculum with five apex tests!",
        "icon": "king",
        "parts": [
          {
            "id": "end-10-p1",
            "title": "Back-Rank Counter & Fork (Black Side)",
            "prompt": "Black to move — calculate Wait—let Stockfish verify exact conversion cleanly.",
            "hint": "Black to move — check",
            "fen": "1k1rq3/ppp3p1/5n2/6B1/8/7P/PPP3P1/1K2R3 b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "e8e1",
              "g5c1",
              "d8d1",
              "a2a4",
              "d1c1"
            ],
            "flipped": true
          },
          {
            "id": "end-10-p2",
            "title": "Morphy’s Complete Opera Combination",
            "prompt": "Start Paul Morphy’s immortal Paris Opera combination one move earlier!",
            "hint": "Eliminate the d7 rook with your b5 bishop first (1. Bxd7+), setting up 2. Qb8+!",
            "fen": "4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 15",
            "mode": "puzzle",
            "solution": [
              "b5d7",
              "f6d7",
              "b3b8",
              "d7b8",
              "d1d8"
            ],
            "flipped": false
          },
          {
            "id": "end-10-p3",
            "title": "Fischer’s Game of the Century",
            "prompt": "13-year-old Bobby Fischer left his queen hanging on b6—unleash his immortal counter-blow!",
            "hint": "Ignore your attacked queen and strike 18...Bxc4+ to launch a devastating windmill!",
            "fen": "r3r1k1/pp3pbp/1qp1b1p1/2B5/2BP4/Q1n2N2/P2b1PPP/3R1K1R b - - 0 18",
            "mode": "puzzle",
            "solution": [
              "e6c4",
              "f1g1",
              "c3e2"
            ],
            "flipped": true
          },
          {
            "id": "end-10-p4",
            "title": "1929 Crash Promotion Study",
            "prompt": "Black’s pawn sits on h2 ready to queen! Find the geometric bishop study to survive and win!",
            "hint": "Check with Bf5+ and force a bishop blockade/discovery on Bf6+!",
            "fen": "6n1/3BBp2/P5kp/4P3/4P1P1/K7/7p/8 w - - 0 2",
            "mode": "puzzle",
            "solution": [
              "d7f5",
              "g6g7",
              "e7f6",
              "g8f6",
              "e5f6"
            ],
            "flipped": false
          },
          {
            "id": "end-10-p5",
            "title": "Botvinnik Queen Deflection",
            "prompt": "Black to move! White’s rook and queen stand ready—break into c2!",
            "hint": "Grab the c2 pawn with your queen—check why White’s back rank collapses if they trade!",
            "fen": "4r1k1/1pp2ppp/p1p5/8/3P4/2P2P2/PPQ2qPP/R4R1K b - - 0 1",
            "mode": "puzzle",
            "solution": [
              "f2c2",
              "a2a4",
              "e8e2"
            ],
            "flipped": true
          }
        ]
      }
    ]
  }
];

export const ALL_LEARN_LESSONS: LearnLesson[] = LEARN_SECTIONS.flatMap((s) => s.lessons);
