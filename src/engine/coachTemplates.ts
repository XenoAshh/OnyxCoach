import type {
  EloBracket,
  MotifFact,
  MoveClassification
} from '../types/chess';

const CLASS_LABEL: Record<MoveClassification, string> = {
  brilliant: 'is brilliant!!',
  great: 'is a great move!',
  best: 'is best',
  excellent: 'is excellent',
  good: 'is good',
  book: 'is a book move',
  inaccuracy: 'is an inaccuracy',
  mistake: 'is a mistake',
  miss: 'is a missed win',
  blunder: 'is a blunder'
};

export function generateCoachCopy(params: {
  san: string;
  bestMoveSan: string;
  classification: MoveClassification;
  motifs: MotifFact[];
  elo: EloBracket;
  openingName?: string;
  openingIdea?: string;
  evalLabel: string;
  pvSan: string[];
}): {
  headline: string;
  coachText: string;
  explainDetail: string;
} {
  const {
    san,
    bestMoveSan,
    classification,
    motifs,
    elo,
    openingName,
    openingIdea,
    pvSan
  } = params;

  const primary = motifs[0] || { type: 'solid' };
  const headline = `${san} ${CLASS_LABEL[classification]}`;
  const isBeginner = elo === 'beginner';
  const isAdvanced = elo === 'club' || elo === 'advanced';

  // Book move
  if (classification === 'book' || primary.type === 'book') {
    return {
      headline: openingName ? `${san} — ${openingName}` : `${san} is a book move`,
      coachText: openingIdea || 'Standard opening theory—getting your pieces ready and fighting for space.',
      explainDetail: openingName
        ? `This follows known theory in the ${openingName}. Keep developing your knights and bishops and look to castle safely.`
        : 'Following established opening principles keeps your position balanced and healthy.'
    };
  }

  // Mate delivered
  if (primary.type === 'mate_delivered') {
    return {
      headline: `${san} is checkmate!`,
      coachText: 'Lights out—game over! Clean finish spotting the mating square.',
      explainDetail: 'The enemy king has zero legal escapes. Great awareness closing out the game!'
    };
  }

  // Mistakes, Blunders, Misses, Inaccuracies
  if (['blunder', 'mistake', 'miss', 'inaccuracy'].includes(classification)) {
    const altNote = bestMoveSan && bestMoveSan !== san ? bestMoveSan : '';

    switch (primary.type) {
      case 'blundered_mate':
        return {
          headline,
          coachText: isBeginner
            ? `Whoa—watch your king! This lets your opponent force checkmate in ${primary.mateIn ?? 'a few'} moves.`
            : `Careful—this walks into a forced mate in ${primary.mateIn ?? 'a few'} moves.${altNote ? ` Playing ${altNote} kept the king safe.` : ''}`,
          explainDetail: `Your king loses crucial defenders after ${san}. Tap Step Through below to see how the mating attack lands.`
        };

      case 'missed_mate':
        return {
          headline,
          coachText: isBeginner
            ? `You had checkmate right there! ${altNote || 'The winning move'} finishes the game on the spot.`
            : `Missed forced mate in ${primary.mateIn ?? 'a few'}! ${altNote ? `${altNote} starts the decisive mating sequence.` : ''}`,
          explainDetail: `Instead of ${san}, look at the opponent's trapped king—${altNote || 'the best move'} takes away their final escape squares.`
        };

      case 'hanging_piece': {
        const piece = primary.targetPiece || 'piece';
        const sq = primary.targetSquare || '';
        if (isBeginner) {
          return {
            headline,
            coachText: `You left a ${piece}${sq ? ` on ${sq}` : ''} out there, for free?! Gotta watch out for those freebies, my friend!`,
            explainDetail: `${primary.attackerPiece ? `Their ${primary.attackerPiece}` : 'Your opponent'} can capture your unprotected ${piece} on ${sq} right away${altNote ? `. Playing ${altNote} kept everything protected.` : '.'}`
          };
        }
        return {
          headline,
          coachText: `${san} leaves the ${piece} on ${sq} undefended—your opponent can win it cleanly.${altNote ? ` ${altNote} avoided the material loss.` : ''}`,
          explainDetail: `After ${san}, the ${piece} on ${sq} doesn't have enough defenders against ${primary.attackerPiece || 'the attack'}. ${altNote ? `${altNote} protects or moves the danger away.` : ''}`
        };
      }

      case 'bad_trade':
        return {
          headline,
          coachText: isBeginner
            ? `Ouch—that trade loses material on ${primary.targetSquare || 'that square'}! Always count attackers vs defenders before trading.`
            : `Unfavorable exchange on ${primary.targetSquare || 'that square'}: you end up down material after the recaptures.${altNote ? ` ${altNote} was much cleaner.` : ''}`,
          explainDetail: `Before capturing or placing a piece on a contested square, count how many pieces defend it vs attack it.`
        };

      case 'walked_into_fork':
        return {
          headline,
          coachText: isBeginner
            ? `Careful! That lets their ${primary.attackerPiece || 'piece'} jump to ${primary.targetSquare || 'a key square'} and attack two things at once!`
            : `This allows a nasty fork on ${primary.targetSquare || 'that square'}${primary.forkTargets?.length ? ` hitting your ${primary.forkTargets.join(' and ')}` : ''}.`,
          explainDetail: `When two of your pieces line up on vulnerable squares, watch for knight jumps or queen checks that hit both at once.`
        };

      case 'missed_capture':
        return {
          headline,
          coachText: isBeginner
            ? `A free ${primary.targetPiece || 'piece'}${primary.targetSquare ? ` on ${primary.targetSquare}` : ''}? Don't miss grabbing free material when they leave it unguarded!`
            : `You missed a chance to win their ${primary.targetPiece || 'piece'} on ${primary.targetSquare || 'the board'} with ${altNote || 'the capture'}.`,
          explainDetail: `Always scan for loose, undefended pieces before settling on a quiet move. ${altNote ? `${altNote} wins material cleanly.` : ''}`
        };

      case 'missed_fork':
        return {
          headline,
          coachText: isBeginner
            ? `Sneaky miss! ${altNote || 'Moving'} to ${primary.targetSquare || 'that square'} would have attacked two pieces at once!`
            : `Missed tactic: ${altNote || 'moving'} to ${primary.targetSquare || 'that square'} sets up a double attack${primary.forkTargets?.length ? ` against ${primary.forkTargets.join(' and ')}` : ''}.`,
          explainDetail: `Check captures and double attacks first on every turn—${altNote} creates two threats your opponent can't both answer.`
        };

      case 'king_exposure':
        return {
          headline,
          coachText: isBeginner
            ? `Careful—your king feels exposed here! ${altNote ? `${altNote} keeps things much safer.` : 'Try keeping defenders near your king.'}`
            : `This loosens your king safety and invites annoying checks.${altNote ? ` ${altNote} keeps your defenses tight.` : ''}`,
          explainDetail: `Keeping pawns in front of your castled king and covering checking squares makes it far harder for your opponent to counterattack.`
        };

      default:
        if (classification === 'inaccuracy') {
          return {
            headline,
            coachText: isBeginner
              ? `Not bad, though ${altNote ? `${altNote} was a bit sharper` : 'there was a slightly stronger square'} here.`
              : `A small slip—${altNote ? `${altNote} kept better control of the position` : 'there was a more accurate continuation'}.`,
            explainDetail: isAdvanced && pvSan.length > 0
              ? `Engine preference: ${pvSan.slice(0, 3).join(' ')} keeps tighter pressure.`
              : `${altNote ? `${altNote} activates your pieces more cleanly without losing tempo.` : 'A small accuracy loss, still totally playable.'}`
          };
        }
        return {
          headline,
          coachText: isBeginner
            ? `This gives away your edge.${altNote ? ` ${altNote} kept you in the driver's seat!` : ''}`
            : `This lets your opponent back into the game.${altNote ? ` ${altNote} kept strong pressure on the position.` : ''}`,
          explainDetail: `${altNote ? `Instead of ${san}, ${altNote} keeps your pieces coordinated and limits counterplay.` : 'Tap Step Through to inspect the opponent’s best reply.'}`
        };
    }
  }

  // Positive / Great / Brilliant / Best / Excellent / Good
  if (primary.type === 'brilliant_sacrifice') {
    return {
      headline,
      coachText: 'Brilliant sacrifice!! You gave up material to blow open the opponent’s defenses!',
      explainDetail: 'A sacrifice is only brilliant when the attack pays it back—and here the opponent cannot survive the follow-up.'
    };
  }

  if (primary.type === 'only_move') {
    return {
      headline,
      coachText: isBeginner
        ? 'Clutch find! That was the only move that keeps your position together!'
        : 'Great find—the single accurate move in a razor-sharp position!',
      explainDetail: 'Any other choice dropped the advantage significantly. Staying alert under pressure pays off!'
    };
  }

  switch (primary.type) {
    case 'free_capture':
      return {
        headline,
        coachText: isBeginner
          ? `A free ${primary.targetPiece || 'piece'}? Don't mind if you do!`
          : `Cleanly snapping up the undefended ${primary.targetPiece || 'piece'} on ${primary.targetSquare || 'the board'}!`,
        explainDetail: 'Taking free material immediately swings the game in your favor. Keep checking for loose enemy pieces!'
      };
    case 'fork':
      return {
        headline,
        coachText: `Nice fork! Attacking ${primary.forkTargets?.join(' and ') || 'two targets'} at the same time.`,
        explainDetail: 'Double attacks are the most reliable way to win material because your opponent can only save one piece.'
      };
    case 'pin_or_skewer':
      return {
        headline,
        coachText: `Pinning the ${primary.targetPiece || 'piece'} down—now it can't move freely!`,
        explainDetail: 'Pins freeze enemy defenders and create tactical targets for your next moves.'
      };
    case 'castle':
      return {
        headline,
        coachText: 'Tucking your king away safely and connecting the rooks—textbook chess!',
        explainDetail: 'Castling early protects your king from central attacks and brings a rook into the game.'
      };
    case 'check_pressure':
      return {
        headline,
        coachText: 'Keeping the pressure on with check—forcing their king to react.',
        explainDetail: 'Checks seize the initiative when they force the opponent onto the back foot.'
      };
    case 'promotion':
      return {
        headline,
        coachText: 'All the way to the back rank! Promoting into a brand-new powerhouse.',
        explainDetail: 'Advancing passed pawns to promotion is the ultimate endgame goal.'
      };
    case 'passed_pawn':
      return {
        headline,
        coachText: `Pushing that pawn up the board to ${primary.targetSquare || 'create pressure'}—passed pawns must be pushed!`,
        explainDetail: 'An advanced pawn ties down your opponent’s pieces so they cannot attack freely.'
      };
    case 'development':
      return {
        headline,
        coachText: `Good habit—developing your ${primary.attackerPiece || 'piece'} toward active squares!`,
        explainDetail: 'Getting knights and bishops off the back rank early gives you control of the board.'
      };
    case 'center_control':
      return {
        headline,
        coachText: `Planting a pawn on ${primary.targetSquare || 'the center'} to claim important central space.`,
        explainDetail: 'Controlling the center squares gives all your pieces better mobility.'
      };
    case 'rook_open_file':
      return {
        headline,
        coachText: `Bringing the rook to ${primary.targetSquare || 'an active file'} where it can exert pressure.`,
        explainDetail: 'Rooks shine on open and half-open files pointing toward targets.'
      };
    case 'good_trade':
      return {
        headline,
        coachText: 'Clean exchange that keeps your structure healthy.',
        explainDetail: 'Trading off active opponent pieces often eases pressure or simplifies a lead.'
      };
    default:
      if (classification === 'best') {
        return {
          headline,
          coachText: isBeginner
            ? 'Spot on! That was the exact top move here.'
            : 'Accurate choice—keeping full control of the position.',
          explainDetail: 'Strong, disciplined move keeping your pieces well coordinated.'
        };
      }
      return {
        headline,
        coachText: classification === 'excellent'
          ? 'Very solid move—keeping everything steady and well protected.'
          : 'A playable, sensible move that keeps you in the game.',
        explainDetail: bestMoveSan && bestMoveSan !== san
          ? `${bestMoveSan} was a tiny bit sharper, but ${san} keeps the position solid.`
          : 'Keeps your pieces working together smoothly.'
      };
  }
}
