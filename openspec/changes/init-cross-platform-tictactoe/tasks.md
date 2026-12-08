# Tasks

## 1. OpenSpec & Core Engine
- [x] 1.1 Write `web/game.js` with board transitions, 8-line win/draw detection, and depth-scored minimax AI, verified by `node tests/test_game_engine.js`
- [x] 1.2 Build responsive touch UI in `web/index.html` and `web/styles.css` with 2-Player and Unbeatable AI modes, verified by offline asset check

## 2. Android Native Shell & GitHub Actions CI
- [x] 2.1 Create Android Gradle project (`android/build.gradle`, `android/app/build.gradle`, `AndroidManifest.xml`, `MainActivity.java`) loading `file:///android_asset/www/index.html`
- [x] 2.2 Author `.github/workflows/build-apk-and-web.yml` running OpenSpec validator, Node tests, asset copy, and Gradle `assembleDebug` APK artifact upload
