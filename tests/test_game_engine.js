const assert = require("assert");
const Engine = require("../web/game.js");

// Scenario 1: Valid move & occupied cell rejection
let s = Engine.createState(false);
s = Engine.applyMove(s, 4);
assert.strictEqual(s.board[4], "X");
assert.strictEqual(s.turn, "O");
const rejected = Engine.applyMove(s, 4);
assert.strictEqual(rejected.board[4], "X");
assert.strictEqual(rejected.turn, "O");

// Scenario 2: Diagonal victory
s = Engine.createState(false);
s = Engine.applyMove(s, 0); // X
s = Engine.applyMove(s, 1); // O
s = Engine.applyMove(s, 4); // X
s = Engine.applyMove(s, 2); // O
s = Engine.applyMove(s, 8); // X wins [0,4,8]
assert.strictEqual(s.status, "WIN_X");
assert.deepStrictEqual(s.winLine, [0, 4, 8]);

// Scenario 3: AI blocks immediate threat
const blockIdx = Engine.computeBestMove(["X", "X", null, null, "O", null, null, null, null]);
assert.strictEqual(blockIdx, 2);

// Scenario 4: Exhaustive proof that Minimax AI NEVER loses across all possible X game trees
let gamesSimulated = 0;
function checkAllXPaths(state) {
  if (state.status !== "IN_PROGRESS") {
    gamesSimulated++;
    assert.notStrictEqual(state.status, "WIN_X", "Minimax AI lost a game!");
    return;
  }
  for (let i = 0; i < 9; i++) {
    if (state.board[i] === null) {
      checkAllXPaths(Engine.applyMove(state, i));
    }
  }
}
checkAllXPaths(Engine.createState(true));
console.log(`[PASS] Sub-Bay 19A Node Unit Tests: ${gamesSimulated} exhaustive Minimax terminal branches verified with 0 AI losses.`);
