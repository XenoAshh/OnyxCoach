export type CoachMood = 'calm' | 'excited' | 'alert';

export function CoachAvatar({
  size = 54,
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
      aria-label="OnyxCoach Portrait"
    >
      {/* Warm Crimson Hoodie (matching expressive Chess.com Coach silhouette!) */}
      <path
        d="M8 64C8 47 18.5 41 32 41C45.5 41 56 47 56 64H8Z"
        fill="#991b1b"
      />
      <path
        d="M21 43C25 49 39 49 43 43L38 41.5H26L21 43Z"
        fill="#7f1d1d"
      />
      {/* Hoodie drawstrings */}
      <path d="M26.5 47V59M37.5 47V59" stroke="#fca5a5" strokeWidth="1.6" strokeLinecap="round" opacity="0.72" />

      {/* Ears */}
      <circle cx="17.5" cy="26.5" r="3.4" fill="#eec0a0" />
      <circle cx="46.5" cy="26.5" r="3.4" fill="#eec0a0" />

      {/* Neck & Warm Face */}
      <rect x="27" y="34" width="10" height="9.5" rx="4" fill="#eab795" />
      <path
        d="M18.5 22C18.5 12.8 24 8.5 32 8.5C40 8.5 45.5 12.8 45.5 22V27.5C45.5 35.5 39.5 40.5 32 40.5C24.5 40.5 18.5 35.5 18.5 27.5V22Z"
        fill="#fad4b8"
      />

      {/* Hair */}
      <path
        d="M17.5 22.5C17 12.5 23.2 6.8 32 6.8C40.8 6.8 47 12.5 46.5 22.5C44.5 16.8 39.5 14 32 14C24.5 14 19.5 16.8 17.5 22.5Z"
        fill="#3b2618"
      />
      <path
        d="M22 11.2C26 9 32.5 8.5 38.5 10.5"
        stroke="#573925"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Short Styled Beard & Goatee */}
      <path
        d="M19.5 29.5C20.2 36.2 25.5 40.5 32 40.5C38.5 40.5 43.8 36.2 44.5 29.5C42.8 33.4 38.8 35.2 32 35.2C25.2 35.2 21.2 33.4 19.5 29.5Z"
        fill="#443025"
      />

      {/* Eyebrows */}
      {mood === 'alert' ? (
        <>
          <path d="M21 19.5L29 18.2" stroke="#3b2618" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M35 18.2L43 19.5" stroke="#3b2618" strokeWidth="1.7" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M21.5 18.8Q25.5 17 29.5 18.6" stroke="#3b2618" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M34.5 18.6Q38.5 17 42.5 18.8" stroke="#3b2618" strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}

      {/* Bright Rimless/Silver Glasses */}
      <rect x="20.2" y="20.2" width="9.8" height="7.4" rx="2.5" fill="rgba(255,255,255,0.28)" stroke="#f8fafc" strokeWidth="1.5" />
      <rect x="34" y="20.2" width="9.8" height="7.4" rx="2.5" fill="rgba(255,255,255,0.28)" stroke="#f8fafc" strokeWidth="1.5" />
      <line x1="30" y1="23.6" x2="34" y2="23.6" stroke="#f8fafc" strokeWidth="1.5" />

      {/* Warm Eyes */}
      <circle cx="25.1" cy="23.8" r="1.4" fill="#18181b" />
      <circle cx="38.9" cy="23.8" r="1.4" fill="#18181b" />

      {/* Nose */}
      <path d="M32 24.5V28.4C32 29.1 30.8 29.5 30 29.2" stroke="#d99a74" strokeWidth="1.35" strokeLinecap="round" />

      {/* Mouth Expression */}
      {mood === 'excited' ? (
        <path
          d="M27.2 31.2C29.4 34.8 34.6 34.8 36.8 31.2Z"
          fill="#ffffff"
          stroke="#7c2d12"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
      ) : mood === 'alert' ? (
        <circle cx="32" cy="32.6" r="1.9" fill="#7c2d12" />
      ) : (
        <path
          d="M28 31.6C29.8 33.6 34.2 33.6 36 31.6"
          stroke="#7c2d12"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
      )}

      {/* Celebratory hands on cheeks when excited */}
      {mood === 'excited' && (
        <>
          <rect x="13.5" y="29" width="6.5" height="12" rx="3.2" fill="#fad4b8" stroke="#d99a74" strokeWidth="1" />
          <rect x="44" y="29" width="6.5" height="12" rx="3.2" fill="#fad4b8" stroke="#d99a74" strokeWidth="1" />
        </>
      )}
    </svg>
  );
}
