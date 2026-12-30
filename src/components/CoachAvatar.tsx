export type CoachMood = 'calm' | 'excited' | 'alert';

export function CoachAvatar({
  size = 48,
  mood = 'calm'
}: {
  size?: number;
  mood?: CoachMood;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-label="OnyxCoach Avatar"
    >
      <defs>
        <linearGradient id="onyxCoachBg" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1f2026" />
          <stop offset="1" stopColor="#09090b" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="32" r="30" fill="url(#onyxCoachBg)" />

      {/* Dark monochrome hoodie */}
      <path
        d="M11 60C11 46.5 20.5 41 32 41C43.5 41 53 46.5 53 60"
        fill="#18181b"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1.4"
      />
      <path d="M26 42L32 51L38 42" fill="#e4e4e7" />

      {/* Neck & Head */}
      <rect x="27" y="33" width="10" height="10" rx="4" fill="#f1c5a8" />
      <rect x="19" y="12" width="26" height="27" rx="13" fill="#fad5bc" />

      {/* Hair */}
      <path
        d="M18 23C18 13.5 24 9.5 32 9.5C40 9.5 46 13.5 46 23C44 18 39 16 32 16C25 16 20 18 18 23Z"
        fill="#18181b"
      />

      {/* Beard */}
      <path
        d="M20 28.5C20 35.5 25.5 40.5 32 40.5C38.5 40.5 44 35.5 44 28.5C42 32.5 38 34 32 34C26 34 22 32.5 20 28.5Z"
        fill="#27272a"
      />

      {/* Eyebrows */}
      {mood === 'alert' ? (
        <>
          <path d="M21.5 19.5L29 18" stroke="#18181b" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M35 18L42.5 19.5" stroke="#18181b" strokeWidth="1.5" strokeLinecap="round" />
        </>
      ) : null}

      {/* Crystal Silver Glasses */}
      <rect x="21" y="20.5" width="9" height="7" rx="2.5" fill="rgba(255,255,255,0.22)" stroke="#e4e4e7" strokeWidth="1.7" />
      <rect x="34" y="20.5" width="9" height="7" rx="2.5" fill="rgba(255,255,255,0.22)" stroke="#e4e4e7" strokeWidth="1.7" />
      <line x1="30" y1="23.8" x2="34" y2="23.8" stroke="#e4e4e7" strokeWidth="1.7" />

      {/* Eyes */}
      <circle cx="25.5" cy="24" r="1.4" fill="#09090b" />
      <circle cx="38.5" cy="24" r="1.4" fill="#09090b" />

      {/* Expression Mouth */}
      {mood === 'excited' ? (
        <path
          d="M27 31C29 34.5 35 34.5 37 31Z"
          fill="#ffffff"
          stroke="#7c2d12"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      ) : mood === 'alert' ? (
        <circle cx="32" cy="32.5" r="2" fill="#7c2d12" />
      ) : (
        <path
          d="M28 31.5C29.5 33.4 34.5 33.4 36 31.5"
          stroke="#7c2d12"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      )}

      {/* Lively hands-on-cheeks pose when excited (matches Pic 1!) */}
      {mood === 'excited' && (
        <>
          <rect x="14.5" y="29.5" width="6.5" height="12" rx="3.2" fill="#fad5bc" stroke="#e0b293" strokeWidth="1" />
          <rect x="43" y="29.5" width="6.5" height="12" rx="3.2" fill="#fad5bc" stroke="#e0b293" strokeWidth="1" />
        </>
      )}
    </svg>
  );
}
