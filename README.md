# OnyxCoach

Offline-ready chess game review and 160-stage tactical puzzle adventure built with React, Stockfish 19 WASM, Express, and Capacitor Android.

## Features
- **Unlimited ELO-Adaptive Game Review:** Import Chess.com or Lichess games or paste PGNs offline. Local Stockfish 19 analysis with plain-English coaching and interactive blunder retry.
- **160-Stage Tactics Adventure:** 20 Stockfish-verified puzzles across 8 progressive ranks (`Wood` to `Obsidian`), locked 1-by-1 bottom-to-top, plus Daily Challenges.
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
