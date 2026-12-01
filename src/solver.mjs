import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DATA_DIR = join(dirname(fileURLToPath(import.meta.url)), '../data');
const loadJson = (name) => JSON.parse(readFileSync(join(DATA_DIR, name), 'utf8'));

export const WORDS = loadJson('enable2k-4letter.json');
export const SUPPORTED_LANGS = ['en', 'es', 'de', 'fr', 'pt'];

const graphCache = new Map();

function buildGraph(words) {
  const set = new Set(words);
  const buckets = new Map();
  for (const w of words) {
    for (let i = 0; i < w.length; i++) {
      const pattern = w.slice(0, i) + '*' + w.slice(i + 1);
      let list = buckets.get(pattern);
      if (!list) { list = []; buckets.set(pattern, list); }
      list.push(w);
    }
  }
  return { words, set, buckets };
}

export function getGraph(lang = 'en', length = 4) {
  const key = `${lang}:${length}`;
  if (graphCache.has(key)) return graphCache.get(key);
  let words;
  if (lang === 'en') {
    if (length === 3) words = loadJson('enable2k-3letter.json');
    else if (length === 4) words = WORDS;
    else if (length === 5) words = loadJson('enable2k-5letter.json');
    else return null;
  } else if (SUPPORTED_LANGS.includes(lang) && length === 4) {
    words = loadJson(`${lang}-4letter.json`);
  } else {
    return null;
  }
  const graph = buildGraph(words);
  graphCache.set(key, graph);
  return graph;
}

function neighborsOf(graph, word) {
  const out = [];
  for (let i = 0; i < word.length; i++) {
    const list = graph.buckets.get(word.slice(0, i) + '*' + word.slice(i + 1)) || [];
    for (const next of list) {
      if (next !== word) out.push(next);
    }
  }
  return out;
}

export function solveShortestLadder(startRaw, targetRaw, lang = 'en') {
  const start = String(startRaw).trim().toLowerCase();
  const target = String(targetRaw).trim().toLowerCase();
  if (!start || start.length !== target.length) return null;
  const graph = getGraph(lang, start.length);
  if (!graph || !graph.set.has(start) || !graph.set.has(target)) return null;
  if (start === target) return [start.toUpperCase()];
  const parent = new Map([[start, null]]);
  const queue = [start];
  for (let head = 0; head < queue.length; head++) {
    const cur = queue[head];
    for (const next of neighborsOf(graph, cur)) {
      if (parent.has(next)) continue;
      parent.set(next, cur);
      if (next === target) {
        const path = [];
        for (let node = target; node !== null; node = parent.get(node)) path.push(node.toUpperCase());
        return path.reverse();
      }
      queue.push(next);
    }
  }
  return null;
}

/**
 * Weaver-X BFS: allows 1-letter substitute, 1-letter insert, OR 1-letter delete
 * across 3-, 4-, and 5-letter English ENABLE2K words (e.g., CAT -> COAT -> BOAT -> BOATS).
 */
export function solveWeaverXLadder(startRaw, targetRaw) {
  const start = String(startRaw).trim().toLowerCase();
  const target = String(targetRaw).trim().toLowerCase();
  if (start.length < 3 || start.length > 5 || target.length < 3 || target.length > 5) return null;
  const sets = new Map([
    [3, getGraph('en', 3).set],
    [4, getGraph('en', 4).set],
    [5, getGraph('en', 5).set],
  ]);
  if (!sets.get(start.length)?.has(start) || !sets.get(target.length)?.has(target)) return null;
  if (start === target) return [start.toUpperCase()];

  const alphabet = 'abcdefghijklmnopqrstuvwxyz';
  const parent = new Map([[start, null]]);
  const queue = [start];
  const reconstruct = (node) => {
    const out = [];
    for (let cur = node; cur !== null; cur = parent.get(cur)) out.push(cur.toUpperCase());
    return out.reverse();
  };

  for (let head = 0; head < queue.length && parent.size < 30000; head++) {
    const cur = queue[head];
    const len = cur.length;
    const sameSet = sets.get(len);
    for (let i = 0; i < len; i++) {
      const pre = cur.slice(0, i);
      const suf = cur.slice(i + 1);
      for (let a = 0; a < 26; a++) {
        const cand = pre + alphabet[a] + suf;
        if (cand !== cur && sameSet.has(cand) && !parent.has(cand)) {
          parent.set(cand, cur);
          if (cand === target) return reconstruct(cand);
          queue.push(cand);
        }
      }
    }
    const shorter = sets.get(len - 1);
    if (shorter) {
      for (let i = 0; i < len; i++) {
        const cand = cur.slice(0, i) + cur.slice(i + 1);
        if (shorter.has(cand) && !parent.has(cand)) {
          parent.set(cand, cur);
          if (cand === target) return reconstruct(cand);
          queue.push(cand);
        }
      }
    }
    const longer = sets.get(len + 1);
    if (longer) {
      for (let i = 0; i <= len; i++) {
        const pre = cur.slice(0, i);
        const suf = cur.slice(i);
        for (let a = 0; a < 26; a++) {
          const cand = pre + alphabet[a] + suf;
          if (longer.has(cand) && !parent.has(cand)) {
            parent.set(cand, cur);
            if (cand === target) return reconstruct(cand);
            queue.push(cand);
          }
        }
      }
    }
  }
  return null;
}

export function solveExactStepLadder(startRaw, targetRaw, exactSteps, lang = 'en') {
  const start = String(startRaw).trim().toLowerCase();
  const target = String(targetRaw).trim().toLowerCase();
  if (!start || start.length !== target.length) return null;
  if (!Number.isInteger(exactSteps) || exactSteps < 1 || exactSteps > 8) return null;
  const graph = getGraph(lang, start.length);
  if (!graph || !graph.set.has(start) || !graph.set.has(target)) return null;

  const distToTarget = new Map([[target, 0]]);
  const q = [target];
  for (let h = 0; h < q.length; h++) {
    const cur = q[h];
    const d = distToTarget.get(cur);
    if (d >= exactSteps) continue;
    for (const prev of neighborsOf(graph, cur)) {
      if (!distToTarget.has(prev)) {
        distToTarget.set(prev, d + 1);
        q.push(prev);
      }
    }
  }
  if (!distToTarget.has(start) || distToTarget.get(start) > exactSteps) return null;

  const used = new Set([start]);
  const path = [start.toUpperCase()];
  let expansions = 0;

  function dfs(cur, remaining) {
    if (++expansions > 60000) return false;
    if (remaining === 0) return cur === target;
    const candidates = neighborsOf(graph, cur).filter((next) => {
      if (used.has(next)) return false;
      const d = distToTarget.get(next);
      return d !== undefined && d <= remaining - 1;
    });
    candidates.sort((a, b) => distToTarget.get(a) - distToTarget.get(b));
    for (const next of candidates) {
      used.add(next);
      path.push(next.toUpperCase());
      if (dfs(next, remaining - 1)) return true;
      path.pop();
      used.delete(next);
    }
    return false;
  }

  return dfs(start, exactSteps) ? path : null;
}

export function traceBfsWavefront(startRaw, targetRaw, lang = 'en') {
  const start = String(startRaw).trim().toLowerCase();
  const target = String(targetRaw).trim().toLowerCase();
  if (!start || start.length !== target.length) return null;
  const graph = getGraph(lang, start.length);
  if (!graph || !graph.set.has(start) || !graph.set.has(target)) return null;
  const depth = new Map([[start, 0]]);
  const layers = [[start.toUpperCase()]];
  const queue = [start];
  for (let h = 0; h < queue.length; h++) {
    const cur = queue[h];
    const d = depth.get(cur);
    if (cur === target) break;
    for (const next of neighborsOf(graph, cur)) {
      if (depth.has(next)) continue;
      depth.set(next, d + 1);
      if (!layers[d + 1]) layers[d + 1] = [];
      layers[d + 1].push(next.toUpperCase());
      queue.push(next);
      if (next === target) {
        return { totalVisited: depth.size, layers };
      }
    }
  }
  return depth.has(target) ? { totalVisited: depth.size, layers } : null;
}
