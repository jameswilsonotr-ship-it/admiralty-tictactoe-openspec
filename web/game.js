/**
 * Isomorphic Deterministic Tic-Tac-Toe Engine + Unbeatable Minimax AI
 * Governed by Sub-Bay 19A OpenSpec (openspec/specs/game-engine/spec.md)
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.TicTacToeEngine = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const WIN_LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];

  function createState(vsAi = true) {
    return {
      board: Array(9).fill(null),
      turn: "X",
      status: "IN_PROGRESS",
      winLine: null,
      vsAi: Boolean(vsAi)
    };
  }

  function evaluateBoard(board) {
    for (let i = 0; i < WIN_LINES.length; i++) {
      const [a, b, c] = WIN_LINES[i];
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { status: board[a] === "X" ? "WIN_X" : "WIN_O", winLine: [a, b, c] };
      }
    }
    if (board.every((cell) => cell !== null)) {
      return { status: "DRAW", winLine: null };
    }
    return { status: "IN_PROGRESS", winLine: null };
  }

  function minimax(board, depth, isMaximizing) {
    const res = evaluateBoard(board);
    if (res.status === "WIN_O") return 10 - depth;
    if (res.status === "WIN_X") return depth - 10;
    if (res.status === "DRAW") return 0;

    if (isMaximizing) {
      let best = -Infinity;
      for (let i = 0; i < 9; i++) {
        if (board[i] === null) {
          board[i] = "O";
          const score = minimax(board, depth + 1, false);
          board[i] = null;
          if (score > best) best = score;
        }
      }
      return best;
    } else {
      let best = Infinity;
      for (let i = 0; i < 9; i++) {
        if (board[i] === null) {
          board[i] = "X";
          const score = minimax(board, depth + 1, true);
          board[i] = null;
          if (score < best) best = score;
        }
      }
      return best;
    }
  }

  function computeBestMove(board) {
    if (board[4] === null && board.filter(Boolean).length <= 1) {
      return 4;
    }
    let bestScore = -Infinity;
    let bestMove = -1;
    const copy = board.slice();
    for (let i = 0; i < 9; i++) {
      if (copy[i] === null) {
        copy[i] = "O";
        const score = minimax(copy, 0, false);
        copy[i] = null;
        if (score > bestScore) {
          bestScore = score;
          bestMove = i;
        }
      }
    }
    return bestMove;
  }

  function applyMove(state, index) {
    if (state.status !== "IN_PROGRESS" || index < 0 || index > 8 || state.board[index] !== null) {
      return state;
    }
    const nextBoard = state.board.slice();
    nextBoard[index] = state.turn;
    const evalRes = evaluateBoard(nextBoard);
    let nextState = {
      board: nextBoard,
      turn: evalRes.status === "IN_PROGRESS" ? (state.turn === "X" ? "O" : "X") : state.turn,
      status: evalRes.status,
      winLine: evalRes.winLine,
      vsAi: state.vsAi
    };

    if (nextState.vsAi && nextState.status === "IN_PROGRESS" && nextState.turn === "O") {
      const aiIdx = computeBestMove(nextState.board);
      if (aiIdx !== -1) {
        const aiBoard = nextState.board.slice();
        aiBoard[aiIdx] = "O";
        const aiEval = evaluateBoard(aiBoard);
        nextState = {
          board: aiBoard,
          turn: aiEval.status === "IN_PROGRESS" ? "X" : "O",
          status: aiEval.status,
          winLine: aiEval.winLine,
          vsAi: state.vsAi
        };
      }
    }
    return nextState;
  }

  return { WIN_LINES, createState, evaluateBoard, computeBestMove, applyMove };
});
