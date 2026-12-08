# Proposal: Initialize Cross-Platform APK + Web Tic-Tac-Toe Canary

## Why
Sub-Bay 19A serves as our end-to-end software engineering canary proving that Bunny's pinned `OpenSpec` workflow governs real executable code, automated unit tests, and headless GitHub Actions Android `.apk` + Web compilation.

## What Changes
- Introduce pure ES6 isomorphic `game.js` engine (usable in Node unit tests, desktop/mobile browsers, and Android WebView).
- Introduce responsive dark-admiralty UI (`web/index.html`, `web/styles.css`) supporting Pass-and-Play (`2P`) and Unbeatable Minimax (`vs AI`) with persistent score tally.
- Introduce lightweight native Android Gradle project (`xyz.fleet061513.tictactoe`) wrapping the offline web bundle in a full-screen hardware-accelerated `WebView` with zero external dependencies.
- Introduce `.github/workflows/build-apk-and-web.yml` to validate specs, test minimax invariants, and compile the `.apk` automatically on GitHub.

## Capabilities
### New Capabilities
- `game-engine`: Deterministic 3x3 board state machine, win/draw detector, and minimax solver.
- `cross-platform-apk-build`: Shared asset sync and GitHub Actions Android SDK 34 `.apk` + Web CI pipeline.

### Modified Capabilities
- None.

## Impact
- Creates self-contained starter repository ready to push to `jameswilsonotr-ship-it` via `GH_MCP_*_FG`.
