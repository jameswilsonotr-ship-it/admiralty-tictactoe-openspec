# Admiralty Tic-Tac-Toe (OpenSpec Cross-Platform Web & Android APK)

Spec-driven cross-platform Tic-Tac-Toe featuring an unbeaten exhaustive Minimax AI engine, offline HTML5/CSS/JS web bundle, Android WebView APK project (`xyz.fleet061513.tictactoe`), strict OpenSpec artifact validation, and automated GitHub Actions CI.

## Verification & Build

- **Strict OpenSpec Validation:** `python3 scripts/openspec_spark_validator.py . --strict`
- **Exhaustive Minimax Unit Tests:** `node tests/test_game_engine.js`
- **Android Debug APK Build:** `cd android && gradle assembleDebug`
