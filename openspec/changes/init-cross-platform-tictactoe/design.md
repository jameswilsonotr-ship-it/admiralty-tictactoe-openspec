# Design: Cross-Platform Tic-Tac-Toe APK & Web Architecture

## Context
See `proposal.md`. Mobile cross-platform frameworks like React Native or Flutter add hundreds of megabytes of toolchain churn for a clean 2D game canary. A zero-dependency ES6 engine paired with a thin native Android SDK `WebView` Activity compiles in under 90 seconds on standard GitHub `ubuntu-latest` runners without requiring NDK or third-party npm packages.

## Goals / Non-Goals
- **Goals**: Single shared `game.js` logic file; 100% offline execution; automated Node test suite verifying minimax never loses; reproducible Gradle command-line APK build.
- **Non-Goals**: Multiplayer WebSocket matchmaking or Play Store billing integration.

## Decisions
- **Isomorphic CommonJS/Browser UMD export in `game.js`**: Allows `node tests/test_game_engine.js` to import the exact file loaded by `<script src="game.js">` in the APK without a bundler step.
- **Pure Android SDK 34 `android.webkit.WebView` wrapper**: Eliminates Capacitor/Cordova npm supply-chain drift while producing a tiny (< 1.5 MB) native `.apk`.

## Risks / Trade-offs
- [Gradle wrapper binary JAR omitted from plain text] -> Mitigation: CI workflow uses `gradle/actions/setup-gradle@v4` with Gradle `8.7` directly so no binary `.jar` needs to be committed to Git!
