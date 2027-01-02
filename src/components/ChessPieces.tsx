import { useId } from 'react';
import type { PieceSymbol } from 'chess.js';
import type { PieceStyle } from '../engine/appSettings';

const PIECE_SVG_MODULES = import.meta.glob<string>('../assets/pieces/*/*.svg', {
  eager: true,
  import: 'default'
});

function getPieceSvgUrl(pieceStyle: PieceStyle, color: 'w' | 'b', type: PieceSymbol): string | null {
  const key = `../assets/pieces/${pieceStyle}/${color}${type.toUpperCase()}.svg`;
  return PIECE_SVG_MODULES[key] ?? null;
}

export function ChessPieceSvg({
  type,
  color,
  pieceStyle = 'neo'
}: {
  type: PieceSymbol;
  color: 'w' | 'b';
  pieceStyle?: PieceStyle;
}) {
  const uid = useId().replace(/:/g, '');
  const isWhite = color === 'w';

  if (pieceStyle !== 'neo') {
    const svgUrl = getPieceSvgUrl(pieceStyle, color, type);
    if (svgUrl) {
      return (
        <img
          src={svgUrl}
          alt=""
          className="piece-svg piece-svg-ext"
          draggable={false}
          aria-hidden="true"
        />
      );
    }
  }

  // Exact Chess.com Neo 2.5D grounded Staunton shader palette (no floating oval shadows)
  const gBody = `${uid}-b`;
  const gShade = `${uid}-s`;
  const gPlinth = `${uid}-p`;
  const outline = isWhite ? '#2f2c29' : '#191716';
  const bevelRim = isWhite ? '#c6bfb2' : '#272523';
  const interior = isWhite ? '#383430' : '#221f1e';
  const topSheen = isWhite ? 'rgba(255, 255, 255, 0.85)' : 'rgba(255, 255, 255, 0.16)';

  return (
    <svg viewBox="0 0 45 45" className="piece-svg piece-svg-neo" aria-hidden="true">
      <defs>
        <linearGradient id={gBody} x1="12%" y1="8%" x2="88%" y2="92%">
          {isWhite ? (
            <>
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="56%" stopColor="#f3f0e8" />
              <stop offset="100%" stopColor="#dad4c7" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#65625f" />
              <stop offset="48%" stopColor="#484543" />
              <stop offset="100%" stopColor="#2e2b29" />
            </>
          )}
        </linearGradient>

        <linearGradient id={gShade} x1="0%" y1="0%" x2="100%" y2="0%">
          {isWhite ? (
            <>
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="68%" stopColor="#cfc7b9" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#aca394" stopOpacity="0.58" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#7d7975" stopOpacity="0.3" />
              <stop offset="60%" stopColor="#2a2826" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#141211" stopOpacity="0.55" />
            </>
          )}
        </linearGradient>

        <linearGradient id={gPlinth} x1="0%" y1="0%" x2="0%" y2="100%">
          {isWhite ? (
            <>
              <stop offset="0%" stopColor="#f7f4ed" />
              <stop offset="62%" stopColor="#dfd9cc" />
              <stop offset="100%" stopColor="#b8b0a2" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#585452" />
              <stop offset="60%" stopColor="#3c3937" />
              <stop offset="100%" stopColor="#23211f" />
            </>
          )}
        </linearGradient>
      </defs>

      {type === 'p' && (
        <g stroke={outline} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {/* Grounded double-stepped 2.5D pedestal */}
          <path
            d="M11.8 36.2c0-2.5 2.4-4 5.1-4.3h11.2c2.7.3 5.1 1.8 5.1 4.3l1.1 3.3H10.7l1.1-3.3z"
            fill={`url(#${gPlinth})`}
          />
          <path d="M10.9 37.8h23.2" stroke={bevelRim} strokeWidth="1.5" fill="none" />
          {/* Full curved Neo stem */}
          <path
            d="M16.2 31.9c1.2-4.6 2.3-8.1 2-11.5h8.6c-.3 3.4.8 6.9 2 11.5H16.2z"
            fill={`url(#${gBody})`}
          />
          {/* Rounded Collar */}
          <rect x="15.3" y="18.1" width="14.4" height="2.7" rx="1.35" fill={`url(#${gPlinth})`} />
          {/* Chunky Staunton Orb */}
          <circle cx="22.5" cy="12.6" r="5.6" fill={`url(#${gBody})`} />
          {/* Subtle 2.5D Shading + Rim */}
          <path d="M19.2 10.1a3.6 3.6 0 0 1 4.3-1.8" fill="none" stroke={topSheen} strokeWidth="1.25" />
          <path d="M24.6 18.4c1.2 4.2 2.2 8.2 2.6 12.6" fill="none" stroke={`url(#${gShade})`} strokeWidth="2.4" />
        </g>
      )}

      {type === 'r' && (
        <g stroke={outline} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {/* Broad Heavy Castle Base */}
          <path d="M9.6 36.2h25.8l1.2 3.3H8.4l1.2-3.3z" fill={`url(#${gPlinth})`} />
          <path d="M8.8 37.9h27.4" stroke={bevelRim} strokeWidth="1.4" fill="none" />
          <path d="M11.6 32.8h21.8l1 3.4H10.6l1-3.4z" fill={`url(#${gBody})`} />
          {/* Solid Tower Shaft */}
          <path d="M13.8 17.3h17.4l1.8 15.5H12l1.8-15.5z" fill={`url(#${gBody})`} />
          {/* Battlements & Crown */}
          <path d="M11.2 14.2h22.6l-2.3 3.1H13.5l-2.3-3.1z" fill={`url(#${gPlinth})`} />
          <path
            d="M11 8.5h4.8v2.8h3.7V8.5h6v2.8h3.7V8.5H34v5.7H11V8.5z"
            fill={`url(#${gBody})`}
          />
          <path d="M13.8 17.3h17.4M12.2 32.8h20.6" stroke={interior} strokeWidth="1.2" opacity="0.55" />
          <path d="M15.1 19.3l-1.1 11.4" fill="none" stroke={topSheen} strokeWidth="1.3" />
        </g>
      )}

      {type === 'n' && (
        <g stroke={outline} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {/* Wide Heavy Rounded Base */}
          <path d="M9.8 35.8h25.4l1.1 3.7H8.7l1.1-3.7z" fill={`url(#${gPlinth})`} />
          <path d="M9.1 37.9h26.8" stroke={bevelRim} strokeWidth="1.4" fill="none" />
          {/* Bold Chess.com Stallion Silhouette */}
          <path
            d="M13.6 35.8c.7-7.8 3.6-11.2 7.2-14.4-2.1.6-4.7 1.9-6.6 3.5-1.7 1.4-3.7.7-4.4-.9-.7-1.6.3-3.7 2.2-5.4 3.4-3 6.8-5.4 9.7-10.3l1.3 2.5c2.9-.4 5.3-.1 6.7 1.1.3-1.4.9-2.8 2.1-3.7.9 2.1.9 4 .2 5.6 3.6 4.4 5 11.5 2.4 22H13.6z"
            fill={`url(#${gBody})`}
          />
          {/* Sculpted Mane Bevel & Cheek */}
          <path
            d="M27.8 13.7c3 4.8 3.9 11 2.2 20"
            fill="none"
            stroke={isWhite ? '#b9b1a3' : '#23201e'}
            strokeWidth="1.8"
          />
          <path d="M12.5 19.8c2.9-2.5 6.1-5 8.7-8.7" fill="none" stroke={topSheen} strokeWidth="1.35" />
          <circle cx="19.1" cy="15.8" r="1.25" fill={interior} stroke="none" />
          <path d="M13.2 22.8c.6-.7 1.2-1 1.9-1.1" stroke={interior} strokeWidth="1.3" fill="none" />
        </g>
      )}

      {type === 'b' && (
        <g stroke={outline} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {/* Flowing Curved 2.5D Ribbons Base */}
          <path
            d="M9.4 36.1c3.8-1.6 8-1.7 13.1-1.7s9.3.1 13.1 1.7l.9 3.4h-28l.9-3.4z"
            fill={`url(#${gPlinth})`}
          />
          <path d="M8.9 37.9h27.2" stroke={bevelRim} strokeWidth="1.3" fill="none" />
          {/* Rounded Collar */}
          <rect x="14.2" y="30.8" width="16.6" height="3.2" rx="1.6" fill={`url(#${gPlinth})`} />
          {/* Full Mitre Dome */}
          <path
            d="M15.4 31c-2.1-6.5 1-14.9 7.1-19.5 6.1 4.6 9.2 13 7.1 19.5H15.4z"
            fill={`url(#${gBody})`}
          />
          {/* Top Finial */}
          <circle cx="22.5" cy="8.5" r="2.8" fill={`url(#${gBody})`} />
          {/* Miter Slit & Bold Center Cross */}
          <path d="M21 15.2l5.6 5.6" stroke={outline} strokeWidth="1.75" />
          <path d="M18.9 25.8h7.2M22.5 22.4v6.6" stroke={interior} strokeWidth="1.6" />
          <path d="M18 27.6c-.5-4.3 1-9.1 3.4-12.2" fill="none" stroke={topSheen} strokeWidth="1.3" />
        </g>
      )}

      {type === 'q' && (
        <g stroke={outline} strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
          {/* Crown Coronets */}
          <circle cx="6.8" cy="13.2" r="2.2" fill={`url(#${gBody})`} />
          <circle cx="14.1" cy="9.4" r="2.2" fill={`url(#${gBody})`} />
          <circle cx="22.5" cy="7.8" r="2.4" fill={`url(#${gBody})`} />
          <circle cx="30.9" cy="9.4" r="2.2" fill={`url(#${gBody})`} />
          <circle cx="38.2" cy="13.2" r="2.2" fill={`url(#${gBody})`} />
          {/* Sculpted Royal Crown */}
          <path
            d="M7.9 15.4l5.4 10.6 1.8-14.3 4.8 13.7 2.6-15.2 2.6 15.2 4.8-13.7 1.8 14.3 5.4-10.6-3.5 18.6H11.4L7.9 15.4z"
            fill={`url(#${gBody})`}
          />
          {/* Grounded Cushioned Pedestal */}
          <path
            d="M11.2 34h22.6c1.2 0 2 1.4 2.1 2.2l.8 3.3H8.3l.8-3.3c.1-.8.9-2.2 2.1-2.2z"
            fill={`url(#${gPlinth})`}
          />
          <path d="M8.7 37.9h27.6" stroke={bevelRim} strokeWidth="1.3" fill="none" />
          <path d="M12.3 33.8c6.7-1.4 13.7-1.4 20.4 0" fill="none" stroke={interior} strokeWidth="1.25" />
          <path d="M10.8 19.3l3.1 8.8" fill="none" stroke={topSheen} strokeWidth="1.2" />
        </g>
      )}

      {type === 'k' && (
        <g stroke={outline} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {/* Imperial Crown Finial */}
          <path d="M22.5 5.2v6.6M19.1 8h6.8" strokeWidth="2.3" stroke={outline} />
          <path d="M22.5 5.5v6M19.4 8h6.2" strokeWidth="1.15" stroke={isWhite ? '#ffffff' : '#65625f'} />
          {/* Twin Crown Cushion Lobes */}
          <path
            d="M22.5 14.1c-3.9-2.8-10.8-1.1-13 4.5-2.1 5.3 1.7 11.4 5.2 14h15.6c3.5-2.6 7.3-8.7 5.2-14-2.2-5.6-9.1-7.3-13-4.5z"
            fill={`url(#${gBody})`}
          />
          {/* Central Miter & Bands */}
          <path d="M22.5 14.1v18.5" stroke={interior} strokeWidth="1.45" />
          <path d="M12.2 32.6h20.6v3.3H12.2z" fill={`url(#${gPlinth})`} />
          <path d="M9.9 35.9h25.2l1.1 3.6H8.8l1.1-3.6z" fill={`url(#${gPlinth})`} />
          <path d="M9.2 37.9h26.6" stroke={bevelRim} strokeWidth="1.4" fill="none" />
          <path d="M12.4 18.2c1.3-2.7 4-4 7-3.5" fill="none" stroke={topSheen} strokeWidth="1.35" />
        </g>
      )}
    </svg>
  );
}

function FlatPieceGlyph({
  type,
  fill,
  stroke,
  detail
}: {
  type: PieceSymbol;
  fill: string;
  stroke: string;
  detail: string;
}) {
  return (
    <svg viewBox="0 0 45 45" className="piece-svg" aria-hidden="true">
      {type === 'p' && (
        <path
          d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.65"
          strokeLinecap="round"
        />
      )}

      {type === 'r' && (
        <g fill={fill} stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5" />
          <path d="M34 14l-3 3H14l-3-3" />
          <path d="M31 17v12.5H14V17" />
          <path d="M31 29.5l1.5 2.5h-20l1.5-2.5" />
          <path d="M11 14h23" fill="none" />
          <path d="M14 29.5h17M14 17h17" stroke={detail} strokeWidth="1.15" />
        </g>
      )}

      {type === 'n' && (
        <g fill={fill} stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" />
          <path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3" />
          <circle cx="15" cy="15.5" r="1.2" fill={detail} stroke="none" />
          <path d="M9.5 25.5c-.5 0-.8.5-.8.8" stroke={detail} fill="none" />
        </g>
      )}

      {type === 'b' && (
        <g fill="none" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <g fill={fill}>
            <path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z" />
            <path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z" />
            <circle cx="22.5" cy="8" r="2.5" />
          </g>
          <path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke={detail} strokeWidth="1.35" />
        </g>
      )}

      {type === 'q' && (
        <g fill={fill} stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="12" r="2.3" />
          <circle cx="14" cy="9" r="2.3" />
          <circle cx="22.5" cy="8" r="2.3" />
          <circle cx="31" cy="9" r="2.3" />
          <circle cx="39" cy="12" r="2.3" />
          <path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z" />
          <path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" />
          <path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none" stroke={detail} strokeWidth="1.2" />
        </g>
      )}

      {type === 'k' && (
        <g fill="none" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22.5 11.63V6M20 8h5" />
          <path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill={fill} />
          <path
            d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"
            fill={fill}
          />
          <path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" stroke={detail} strokeWidth="1.25" />
        </g>
      )}
    </svg>
  );
}
