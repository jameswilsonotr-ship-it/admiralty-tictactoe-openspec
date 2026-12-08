# Cross-Platform APK Build Specification

## Purpose

Defines the zero-CDN cross-platform packaging and GitHub Actions CI compilation contract producing both an offline browser bundle and an installable Android `.apk` binary from one shared codebase.

## ADDED Requirements

### Requirement: Shared offline asset payload
The web game bundle SHALL run offline with zero external network requests and copy cleanly into `android/app/src/main/assets/www/` during CI builds.

#### Scenario: Asset sync prior to Gradle build
- **WHEN** the build script prepares the Android source tree
- **THEN** `index.html`, `styles.css`, and `game.js` are present inside `android/app/src/main/assets/www/` with byte-for-byte parity

### Requirement: Automated GitHub Actions APK compilation
The repository SHALL include a GitHub Actions workflow that runs strict OpenSpec validation, executes unit tests, compiles the Android APK with JDK 17 and Android SDK 34, and uploads the `.apk` artifact.

#### Scenario: Push to main triggers verified APK artifact
- **WHEN** a commit is pushed to `main` or `workflow_dispatch` is triggered on GitHub
- **THEN** the CI job passes `openspec_spark_validator.py --strict`, passes `node tests/test_game_engine.js`, and uploads `app-debug.apk`
