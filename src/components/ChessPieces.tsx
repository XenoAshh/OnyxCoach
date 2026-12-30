import { useId } from 'react';
import type { PieceSymbol } from 'chess.js';
import type { PieceStyle } from '../engine/appSettings';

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

  if (pieceStyle === 'flat') {
    const fill = isWhite ? '#f8f6ef' : '#262930';
    const stroke = isWhite ? '#1b1d22' : '#0f1014';
    const detail = isWhite ? '#202228' : '#e6e8ec';
    return <FlatPieceGlyph type={type} fill={fill} stroke={stroke} detail={detail} />;
  }

  // Chess.com-inspired Neo 2.5D sculpted vector shaders
  const gBody = `${uid}-b`;
  const gBevel = `${uid}-v`;
  const gBase = `${uid}-s`;
  const gShadow = `${uid}-d`;
  const outerStroke = isWhite ? '#231f1a' : '#0d0f14';
  const detailStroke = isWhite ? '#3b3328' : '#cbd5e1';
  const detailFill = isWhite ? '#584c3d' : '#d8dee9';
  const rimHighlight = isWhite ? 'rgba(255,255,255,0.82)' : 'rgba(226,232,240,0.34)';

  return (
    <svg viewBox="0 0 45 45" className="piece-svg piece-svg-neo" aria-hidden="true">
      <defs>
        <linearGradient id={gBody} x1="18%" y1="6%" x2="86%" y2="94%">
          {isWhite ? (
            <>
              <stop offset="0%" stopColor="#fffef9" />
              <stop offset="46%" stopColor="#f2ebd9" />
              <stop offset="100%" stopColor="#cbbca0" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#666d7c" />
              <stop offset="42%" stopColor="#353a46" />
              <stop offset="100%" stopColor="#161920" />
            </>
          )}
        </linearGradient>

        <linearGradient id={gBevel} x1="0%" y1="0%" x2="0%" y2="100%">
          {isWhite ? (
            <>
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#b5a385" stopOpacity="0.4" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#090b10" stopOpacity="0.65" />
            </>
          )}
        </linearGradient>

        <linearGradient id={gBase} x1="0%" y1="0%" x2="100%" y2="0%">
          {isWhite ? (
            <>
              <stop offset="0%" stopColor="#d8ccb4" />
              <stop offset="35%" stopColor="#fdf9ee" />
              <stop offset="100%" stopColor="#aa987a" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#262b35" />
              <stop offset="35%" stopColor="#525a6a" />
              <stop offset="100%" stopColor="#12141a" />
            </>
          )}
        </linearGradient>

        <radialGradient id={gShadow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.46" />
          <stop offset="72%" stopColor="#000000" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft grounded oval contact shadow (2.5D depth) */}
      <ellipse cx="22.5" cy="39.8" rx="14.5" ry="3.2" fill={`url(#${gShadow})`} />

      {type === 'p' && (
        <g stroke={outerStroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Pedestal Ring */}
          <path d="M12.2 35.8c0-2.1 2-3.4 4.1-3.8h12.4c2.1.4 4.1 1.7 4.1 3.8l.7 2.4H11.5l.7-2.4z" fill={`url(#${gBase})`} />
          {/* Sculpted Stem */}
          <path d="M16.4 32c1-4.8 2.4-8.4 2.1-12h8c-.3 3.6 1.1 7.2 2.1 12H16.4z" fill={`url(#${gBody})`} />
          {/* Collar */}
          <rect x="15.8" y="18.1" width="13.4" height="2.6" rx="1.3" fill={`url(#${gBase})`} />
          {/* Crown Orb */}
          <circle cx="22.5" cy="12.6" r="5.3" fill={`url(#${gBody})`} />
          {/* 2.5D Rim Specular */}
          <path d="M19.3 10.6a3.4 3.4 0 0 1 4-2.1" fill="none" stroke={rimHighlight} strokeWidth="1.3" />
          <path d="M18.8 29.8c.5-3.2 1.2-5.6 1.2-8.2" fill="none" stroke={rimHighlight} strokeWidth="1.1" />
        </g>
      )}

      {type === 'r' && (
        <g stroke={outerStroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Plinth */}
          <path d="M9.8 36.2h25.4l.8 2.4H9l.8-2.4z" fill={`url(#${gBase})`} />
          <path d="M12 33.4h21v2.8H12z" fill={`url(#${gBody})`} />
          {/* Tapered Tower */}
          <path d="M14.2 17.5h16.6l1.7 15.9H12.5l1.7-15.9z" fill={`url(#${gBody})`} />
          {/* Battlements */}
          <path d="M11.6 14.5h21.8l-2.2 3H13.8l-2.2-3z" fill={`url(#${gBase})`} />
          <path
            d="M11.2 9h4.6v2.7h3.8V9h5.8v2.7h3.8V9h4.6v5.5H11.2V9z"
            fill={`url(#${gBody})`}
          />
          {/* Carved Masonry Lines & Specular */}
          <path d="M14.5 17.5h16" stroke={detailStroke} strokeWidth="1.1" fill="none" opacity="0.6" />
          <path d="M14.2 33.4h16.6" stroke={detailStroke} strokeWidth="1.1" fill="none" opacity="0.6" />
          <path d="M15.4 19.6l-1.2 11.4" fill="none" stroke={rimHighlight} strokeWidth="1.2" />
        </g>
      )}

      {type === 'n' && (
        <g stroke={outerStroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Plinth */}
          <path d="M10.4 36h24.2l.8 2.6H9.6l.8-2.6z" fill={`url(#${gBase})`} />
          {/* Sculpted Horse Neck & Mane */}
          <path
            d="M14.5 36c.6-7.6 3.5-11.2 6.8-14.4-2.2.7-4.5 1.8-6.4 3.4-1.6 1.2-3.4.3-3.9-1.2-.5-1.5.5-3.4 2.2-5 3.1-2.9 6.6-5.2 9.4-9.8l1.2 2.4c3-.3 5.2-.1 6.4 1 .2-1.4.8-2.7 1.9-3.6.7 2 .8 3.9.2 5.4 3.4 4.2 4.8 11.4 2.3 21.8H14.5z"
            fill={`url(#${gBody})`}
          />
          {/* Mane Ridge Highlight */}
          <path
            d="M27.6 14.2c2.8 4.4 3.6 10.6 2.1 19"
            fill="none"
            stroke={isWhite ? '#c3b397' : rimHighlight}
            strokeWidth="1.35"
          />
          {/* Ear & Eye Details */}
          <circle cx="19.6" cy="15.8" r="1.15" fill={detailFill} stroke="none" />
          <path d="M14.4 22.8c.5-.6 1-.9 1.6-1" stroke={detailStroke} strokeWidth="1.2" fill="none" />
          {/* Muzzle Highlight */}
          <path d="M13.8 19.8c2.7-2.4 5.8-4.8 8.3-8.4" fill="none" stroke={rimHighlight} strokeWidth="1.2" />
        </g>
      )}

      {type === 'b' && (
        <g stroke={outerStroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Curved 2.5D Ribbons Base */}
          <path
            d="M9.6 35.8c3.8-1.5 7.9-1.6 12.9-1.6s9.1.1 12.9 1.6l.6 2.6H9l.6-2.6z"
            fill={`url(#${gBase})`}
          />
          {/* Mitre Dome */}
          <path
            d="M15.8 31.8c-1.8-6.4 1.2-14.6 6.7-19.1 5.5 4.5 8.5 12.7 6.7 19.1H15.8z"
            fill={`url(#${gBody})`}
          />
          {/* Collar */}
          <rect x="14.5" y="31" width="16" height="3" rx="1.5" fill={`url(#${gBase})`} />
          {/* Top Orb */}
          <circle cx="22.5" cy="9.2" r="2.7" fill={`url(#${gBody})`} />
          {/* Diagonal Mitre Cleft + Cross Inlay */}
          <path d="M21 15.6l5.4 5.4" stroke={outerStroke} strokeWidth="1.6" />
          <path d="M18.8 26.2h7.4M22.5 23v6.2" stroke={detailStroke} strokeWidth="1.4" />
          {/* Dome Highlight */}
          <path d="M18.4 27.6c-.4-4.2 1-8.8 3.2-11.8" fill="none" stroke={rimHighlight} strokeWidth="1.2" />
        </g>
      )}

      {type === 'q' && (
        <g stroke={outerStroke} strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
          {/* 5 Crown Coronets */}
          <circle cx="7.4" cy="13.5" r="2.1" fill={`url(#${gBody})`} />
          <circle cx="14.4" cy="9.7" r="2.1" fill={`url(#${gBody})`} />
          <circle cx="22.5" cy="8.1" r="2.3" fill={`url(#${gBody})`} />
          <circle cx="30.6" cy="9.7" r="2.1" fill={`url(#${gBody})`} />
          <circle cx="37.6" cy="13.5" r="2.1" fill={`url(#${gBody})`} />
          {/* Sculpted Crown */}
          <path
            d="M8.4 15.6l5.1 10.6 1.8-14.3 4.6 13.7 2.6-15.2 2.6 15.2 4.6-13.7 1.8 14.3 5.1-10.6-3.3 18.8H11.7L8.4 15.6z"
            fill={`url(#${gBody})`}
          />
          {/* Jeweled Collar & Tiered Base */}
          <path d="M11.6 34.4h21.8c1.1 0 1.8 1.4 1.8 1.9l.5 2.3H9.3l.5-2.3c0-.5.7-1.9 1.8-1.9z" fill={`url(#${gBase})`} />
          <path d="M12.8 34.4c6.4-1.3 13-1.3 19.4 0" fill="none" stroke={detailStroke} strokeWidth="1.2" />
          <path d="M11.2 19.5l3.1 8.8" fill="none" stroke={rimHighlight} strokeWidth="1.1" />
        </g>
      )}

      {type === 'k' && (
        <g stroke={outerStroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Finial Cross */}
          <path d="M22.5 5.4v6.4M19.3 8h6.4" strokeWidth="2.1" stroke={outerStroke} />
          <path d="M22.5 5.4v6.4M19.3 8h6.4" strokeWidth="1.1" stroke={isWhite ? '#f8f0db' : '#cbd5e1'} />
          {/* Dual Imperial Cushions */}
          <path
            d="M22.5 14.3c-3.7-2.6-10.3-1-12.5 4.4-2.1 5.1 1.6 11.1 5 13.7h15c3.4-2.6 7.1-8.6 5-13.7-2.2-5.4-8.8-7-12.5-4.4z"
            fill={`url(#${gBody})`}
          />
          {/* Central Miter Ridge */}
          <path d="M22.5 14.3v18.1" stroke={detailStroke} strokeWidth="1.3" />
          {/* Base Ring & Plinth */}
          <path d="M12.5 32.4h20v3.2h-20z" fill={`url(#${gBevel})`} />
          <path d="M10.4 35.6h24.2l.8 2.8H9.6l.8-2.8z" fill={`url(#${gBase})`} />
          {/* Crown Rim Specular */}
          <path d="M12.8 18.2c1.2-2.6 3.9-3.9 6.8-3.4" fill="none" stroke={rimHighlight} strokeWidth="1.2" />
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
