# Game Engine Specification

## Purpose

Defines the deterministic 3x3 Tic-Tac-Toe state machine, win and draw detection rules, and unbeatable minimax AI opponent shared across Web, Desktop, and Android APK surfaces.

## ADDED Requirements

### Requirement: Deterministic board state transitions
The game engine SHALL maintain a 9-cell board array, reject moves on occupied cells or completed games, and alternate turns strictly between player `X` and player `O`.

#### Scenario: Valid move on empty cell
- **WHEN** player `X` selects cell index `4` on an active board where cell `4` is empty
- **THEN** cell `4` records `X` and the active turn advances to `O`

#### Scenario: Move rejected on occupied cell
- **WHEN** player `O` selects cell index `4` while cell `4` already holds `X`
- **THEN** the board state remains unchanged and the active turn stays `O`

### Requirement: Win line and draw detection
The game engine SHALL evaluate all 8 orthogonal and diagonal 3-cell lines after every move and declare either a winner with the winning line indices or a draw when all 9 cells are filled.

#### Scenario: Diagonal victory detected
- **WHEN** player `X` occupies indices `0`, `4`, and `8`
- **THEN** the engine transitions status to `WIN_X` and returns winning line `[0, 4, 8]`

#### Scenario: Full board without 3-in-a-row
- **WHEN** the ninth cell is filled and none of the 8 lines contain three matching marks
- **THEN** the engine transitions status to `DRAW`

### Requirement: Unbeatable minimax AI mode
When single-player AI mode is enabled, the engine SHALL compute `O` responses via full-depth minimax with depth-penalized scoring so the AI never loses from an empty board.

#### Scenario: AI blocks immediate player fork or win
- **WHEN** player `X` holds indices `0` and `1` with index `2` empty on `O` turn
- **THEN** the minimax engine selects index `2` to block `X`
