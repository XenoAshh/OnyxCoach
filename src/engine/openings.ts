export interface OpeningEntry {
  moves: string[];
  eco: string;
  name: string;
  idea: string;
}

const OPENINGS: OpeningEntry[] = [
  // English Opening
  {
    moves: ['c4'],
    eco: 'A10',
    name: 'English Opening',
    idea: 'A patient flank approach, controlling the d5 square before committing central pawns.'
  },
  {
    moves: ['c4', 'e5'],
    eco: 'A20',
    name: 'English Opening: Reversed Sicilian',
    idea: 'Black claims central space with e5, turning the game into a Sicilian with an extra tempo for White.'
  },
  {
    moves: ['c4', 'c5'],
    eco: 'A30',
    name: 'English Opening: Symmetrical Variation',
    idea: 'Black mirrors White on the queenside to fight equally for d4 and d5.'
  },
  {
    moves: ['c4', 'Nf6'],
    eco: 'A15',
    name: 'English Opening: Anglo-Indian Defense',
    idea: 'Flexible knight development keeping Black’s pawn options open.'
  },
  {
    moves: ['c4', 'e6'],
    eco: 'A13',
    name: 'English Opening: Agincourt Defense',
    idea: 'Preparing a solid ...d5 strike in the center.'
  },

  // King's Pawn (e4) Openings
  {
    moves: ['e4'],
    eco: 'B00',
    name: "King's Pawn Opening",
    idea: 'Staking a claim in the center and opening lines for both your queen and bishop right away.'
  },
  {
    moves: ['e4', 'e5'],
    eco: 'C20',
    name: "King's Pawn Game",
    idea: 'Classic symmetrical reply fighting directly for central space.'
  },
  {
    moves: ['e4', 'e5', 'Nf3'],
    eco: 'C40',
    name: "King's Knight Opening",
    idea: 'Developing a piece with tempo by attacking the undefended e5 pawn.'
  },
  {
    moves: ['e4', 'e5', 'Nf3', 'Nc6'],
    eco: 'C44',
    name: "King's Knight Opening",
    idea: 'Defending e5 cleanly while bringing a knight toward the center.'
  },
  {
    moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4'],
    eco: 'C50',
    name: 'Italian Game',
    idea: 'Aiming the bishop straight at Black’s weakest starting point: f7.'
  },
  {
    moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5'],
    eco: 'C50',
    name: 'Italian Game: Giuoco Piano',
    idea: 'Quiet but rich—both sides target the weak f2 and f7 pawns while fighting for d4.'
  },
  {
    moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6'],
    eco: 'C55',
    name: 'Italian Game: Two Knights Defense',
    idea: 'Black counterattacks the e4 pawn immediately instead of copying White.'
  },
  {
    moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'Ng5'],
    eco: 'C57',
    name: 'Italian Game: Knight Attack (Fried Liver Threat)',
    idea: 'Teaming up the knight and bishop on f7—Black has to know the sharp counter d5!'
  },
  {
    moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5'],
    eco: 'C60',
    name: 'Ruy Lopez (Spanish Game)',
    idea: 'Putting pressure on the c6 knight that defends e5, building long-term central tension.'
  },
  {
    moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6'],
    eco: 'C70',
    name: 'Ruy Lopez: Morphy Defense',
    idea: 'Asking the bishop a question right away and gaining queenside breathing room.'
  },
  {
    moves: ['e4', 'e5', 'Nf3', 'Nc6', 'd4'],
    eco: 'C45',
    name: 'Scotch Game',
    idea: 'Opening the center immediately instead of slow maneuvering.'
  },
  {
    moves: ['e4', 'e5', 'Nf3', 'Nf6'],
    eco: 'C42',
    name: "Petrov's Defense",
    idea: 'A rock-solid counterattack on e4 instead of passively defending e5.'
  },
  {
    moves: ['e4', 'e5', 'Nc3'],
    eco: 'C25',
    name: 'Vienna Game',
    idea: 'Protecting e4 flexibly while keeping f4 or Bc4 attacks ready.'
  },
  {
    moves: ['e4', 'e5', 'Bc4'],
    eco: 'C23',
    name: "Bishop's Opening",
    idea: 'Eyeing f7 right from move two without blocking the f-pawn.'
  },
  {
    moves: ['e4', 'e5', 'f4'],
    eco: 'C30',
    name: "King's Gambit",
    idea: 'Offering a pawn early for rapid development and an open f-file attack!'
  },

  // Sicilian, French, Caro-Kann, Scandinavian, Pirc
  {
    moves: ['e4', 'c5'],
    eco: 'B20',
    name: 'Sicilian Defense',
    idea: 'Fighting asymmetrically for the center—Black trades a flank c-pawn to gain counterplay.'
  },
  {
    moves: ['e4', 'c5', 'Nf3', 'd6', 'd4', 'cxd4', 'Nxd4'],
    eco: 'B50',
    name: 'Open Sicilian',
    idea: 'White gets active pieces and space; Black gets an extra central pawn and open c-file.'
  },
  {
    moves: ['e4', 'c5', 'c3'],
    eco: 'B22',
    name: 'Sicilian Defense: Alapin Variation',
    idea: 'Preparing a strong pawn center with d4 without letting Black trade into Open Sicilian lines.'
  },
  {
    moves: ['e4', 'c5', 'Nc3'],
    eco: 'B23',
    name: 'Sicilian Defense: Closed Sicilian',
    idea: 'A steady buildup aiming for kingside expansion rather than an early d4 break.'
  },
  {
    moves: ['e4', 'e6'],
    eco: 'C00',
    name: 'French Defense',
    idea: 'Preparing ...d5 with solid backup—watch out for keeping the c8 bishop active later.'
  },
  {
    moves: ['e4', 'e6', 'd4', 'd5'],
    eco: 'C00',
    name: 'French Defense: Main Line',
    idea: 'Striking back at e4 immediately with protected center pawns.'
  },
  {
    moves: ['e4', 'c6'],
    eco: 'B10',
    name: 'Caro-Kann Defense',
    idea: 'Supporting ...d5 solidly while keeping the light-squared bishop free to develop.'
  },
  {
    moves: ['e4', 'c6', 'd4', 'd5'],
    eco: 'B12',
    name: 'Caro-Kann Defense: Main Line',
    idea: 'Very sturdy structure—challenging White’s e4 pawn right away.'
  },
  {
    moves: ['e4', 'd5'],
    eco: 'B01',
    name: 'Scandinavian Defense',
    idea: 'Challenging White’s center on move one—just be careful not to lose time moving the queen too often.'
  },
  {
    moves: ['e4', 'd6'],
    eco: 'B07',
    name: 'Pirc Defense',
    idea: 'Letting White build a center first so Black can counterattack it from the flanks.'
  },
  {
    moves: ['e4', 'g6'],
    eco: 'B06',
    name: 'Modern Defense',
    idea: 'Fianchettoing the bishop to pressure the long dark-square diagonal.'
  },

  // Queen's Pawn (d4) Openings
  {
    moves: ['d4'],
    eco: 'D00',
    name: "Queen's Pawn Opening",
    idea: 'Claiming the center with a pawn that is already naturally protected by your queen.'
  },
  {
    moves: ['d4', 'd5'],
    eco: 'D00',
    name: "Closed Game",
    idea: 'Planting a solid pawn in the center to stop White from taking e4 easily.'
  },
  {
    moves: ['d4', 'd5', 'c4'],
    eco: 'D06',
    name: "Queen's Gambit",
    idea: 'Offering a wing pawn to lure Black’s center pawn away and dominate the middle.'
  },
  {
    moves: ['d4', 'd5', 'c4', 'e6'],
    eco: 'D30',
    name: "Queen's Gambit Declined",
    idea: 'Holding the center firmly with e6 instead of grabbing the c4 pawn.'
  },
  {
    moves: ['d4', 'd5', 'c4', 'c6'],
    eco: 'D10',
    name: 'Slav Defense',
    idea: 'Reinforcing d5 while keeping the light-squared bishop free to come outside.'
  },
  {
    moves: ['d4', 'd5', 'c4', 'dxc4'],
    eco: 'D20',
    name: "Queen's Gambit Accepted",
    idea: 'Taking the pawn temporarily, planning active piece play rather than trying to hold c4 forever.'
  },
  {
    moves: ['d4', 'd5', 'Bf4'],
    eco: 'D00',
    name: 'London System',
    idea: 'Developing the dark-squared bishop outside the pawn chain before setting up a sturdy e3-c3 pyramid.'
  },
  {
    moves: ['d4', 'Nf6', 'c4', 'g6'],
    eco: 'E60',
    name: "King's Indian Defense",
    idea: 'Dynamic hypermodern setup: castle fast and strike back later with ...e5 or ...c5!'
  },
  {
    moves: ['d4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4'],
    eco: 'E20',
    name: 'Nimzo-Indian Defense',
    idea: 'Pinning the c3 knight to fight for control over e4 and double White’s pawns if allowed.'
  },
  {
    moves: ['d4', 'Nf6', 'Bf4'],
    eco: 'A45',
    name: 'London System',
    idea: 'A reliable, easy-to-play setup that fights for the e5 square.'
  },
  {
    moves: ['d4', 'f5'],
    eco: 'A80',
    name: 'Dutch Defense',
    idea: 'An ambitious flank counter aiming to control e4 and launch a kingside attack.'
  },

  // Reti / Flank
  {
    moves: ['Nf3'],
    eco: 'A04',
    name: 'Réti Opening',
    idea: 'Developing a knight first to control e5 and d4 without showing your pawn plan yet.'
  },
  {
    moves: ['g3'],
    eco: 'A00',
    name: "King's Fianchetto Opening",
    idea: 'Preparing to place your bishop on g2 where it slices across the long diagonal.'
  },
  {
    moves: ['b3'],
    eco: 'A01',
    name: "Nimzowitsch-Larsen Attack",
    idea: 'Putting your dark-squared bishop on b2 to snipe at the center from afar.'
  }
];

export function matchOpeningUpToPly(sans: string[]): {
  matchedAtPly: number;
  entry: OpeningEntry | null;
} {
  let bestEntry: OpeningEntry | null = null;
  let matchedAtPly = 0;

  for (const entry of OPENINGS) {
    if (entry.moves.length > sans.length) continue;
    let same = true;
    for (let i = 0; i < entry.moves.length; i++) {
      if (entry.moves[i] !== sans[i]) {
        same = false;
        break;
      }
    }
    if (same && entry.moves.length >= matchedAtPly) {
      matchedAtPly = entry.moves.length;
      bestEntry = entry;
    }
  }

  return { matchedAtPly, entry: bestEntry };
}

export function isBookLineUpTo(sansPrefix: string[]): OpeningEntry | null {
  for (const entry of OPENINGS) {
    if (entry.moves.length === sansPrefix.length) {
      if (entry.moves.every((m, idx) => m === sansPrefix[idx])) {
        return entry;
      }
    }
  }
  return null;
}
