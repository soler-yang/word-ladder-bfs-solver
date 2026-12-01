import assert from 'node:assert/strict';
import test from 'node:test';
import {
  solveExactStepLadder,
  solveShortestLadder,
  solveWeaverXLadder,
  traceBfsWavefront,
} from '../src/solver.mjs';

test('solves English 3L, 4L, 5L and 17-move diameter', () => {
  const coldWarm = solveShortestLadder('cold', 'warm');
  assert.equal(coldWarm.length - 1, 4);
  const pigSty = solveShortestLadder('pig', 'sty');
  assert.equal(pigSty.length - 1, 5);
  const wheatBread = solveShortestLadder('wheat', 'bread');
  assert.ok(wheatBread && wheatBread.length >= 6);
  const diameter = solveShortestLadder('atom', 'unau');
  assert.equal(diameter.length - 1, 17);
});

test('solves Weaver-X (+1 / -1 letter) ladders across 3-5 letter words', () => {
  const catBoats = solveWeaverXLadder('cat', 'boats');
  assert.ok(catBoats && catBoats[0] === 'CAT' && catBoats.at(-1) === 'BOATS');
  assert.ok(catBoats.length - 1 <= 4);
});

test('solves native Spanish, German, French, and Portuguese 4-letter ladders', () => {
  for (const [lang, a, b] of [
    ['es', 'casa', 'lago'],
    ['de', 'kalt', 'warm'],
    ['fr', 'chat', 'loup'],
    ['pt', 'amor', 'vida'],
  ]) {
    const path = solveShortestLadder(a, b, lang);
    assert.ok(path && path[0] === a.toUpperCase() && path.at(-1) === b.toUpperCase(), `${lang}: ${a}->${b}`);
  }
});

test('supports exact-step DFS and BFS wavefront tracing', () => {
  const exact5 = solveExactStepLadder('cold', 'warm', 5);
  assert.equal(exact5.length - 1, 5);
  const trace = traceBfsWavefront('cold', 'warm');
  assert.ok(trace && trace.layers.length === 5 && trace.totalVisited > 20);
});
