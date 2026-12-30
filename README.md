# OnyxCoach

Offline-ready chess game review and 160-level Chess.com-style Puzzle Journey built with React, Stockfish 19 WASM, Express, and Capacitor Android.

## Features
- **Unlimited ELO-Adaptive Game Review:** Import Chess.com or Lichess games or paste PGNs offline. Local Stockfish 19 analysis with plain-English coaching and interactive blunder retry.
- **160-Level Puzzle Journey (489 Verified Puzzles):** 8 ranks × 20 levels (`Wood` to `Obsidian`) powered by Chess.com-style point progression (base tier payouts, speed clock bonuses, hot-streak flames, animated golden level bar, overflow carry-over, and prestige cycles), plus Daily Challenges.
- **Neo 2.5D Pieces & Board Themes:** Smooth pointer drag-and-drop with thumb-magnifier halo, WebAudio move/capture/solve cues, and Tournament Green, Classic Walnut, or Obsidian Black themes.

## Downloads
Check the [Releases](../../releases) page for `OnyxCoach.apk` (Android) and tagged source archives.

## Development
```bash
bun install
bun run build
node server.js
```

To build the Android APK:
```bash
npx cap sync android
cd android && ./gradlew assembleDebug
```
