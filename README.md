# Word Ladder BFS Solver (`v3.0.0`)

Zero-dependency Breadth-First Search (BFS) shortest-path solver, **Weaver-X (`+1 / -1` letter)** cross-length solver, exact-step DFS (`--steps`), LeetCode #127 wavefront tracer (`--trace`), **5 native word-ladder dictionaries (`EN / ES / DE / FR / PT`)**, and **60 CC0 K–2 CVC phonics ladders** with rung clues.

- **Interactive Browser Explorer (GitHub Pages)**: https://soler-yang.github.io/word-ladder-bfs-solver/
- **Full 52,068-Word Web Solver (3–7 Letters, 0 Ads)**: https://getwordladder.com/word-ladder-solver
- **Play Daily Word Ladder (PWA, Dark Mode, 60-Day Archive)**: https://getwordladder.com/
- **60 Interactive Kids CVC Ladders & CC0 Printable Worksheets**: https://getwordladder.com/word-ladder-for-kids · https://getwordladder.com/doublets-word-ladder-worksheets

## What’s New in `v3.0.0`

1. **5 Native Languages (`--lang en|es|de|fr|pt`)**:
   - English ENABLE2K: `978` (3-letter), `3,920` (4-letter), `8,672` (5-letter)
   - Spanish (`es`): `1,769` native 4-letter words (Hunspell ∩ FrequencyWords) — live at https://getwordladder.com/es
   - German (`de`): `1,552` native 4-letter words — live at https://getwordladder.com/de
   - French (`fr`): `2,265` native 4-letter words — live at https://getwordladder.com/fr
   - Portuguese (`pt`): `3,469` native 4-letter words — live at https://getwordladder.com/pt
2. **Weaver-X Mode (`--weaver-x`)**: Substitute, insert, or delete 1 letter per move across 3–5 letter English words (`CAT → COAT → BOAT → BOATS`).
3. **17-Move ENABLE2K 4-Letter Graph Diameter (`--diameter`)**: Instant verification of `ATOM → ... → UNAU` (17 moves).
4. **60 CC0 Kids CVC Phonics Ladders (`data/kids-cvc-60.csv` & `.json`)**: Verified 3-letter ENABLE2K ladders with kid-friendly clues for classroom worksheets and ESL warm-ups.

## CLI Quickstart (Node 18+, Zero Dependencies)

```bash
# Classic shortest path + LeetCode #127 BFS wavefront layers
node bin/solve-ladder.mjs COLD WARM --trace

# Exact N-move worksheet solution (reverse-BFS pruned DFS)
node bin/solve-ladder.mjs COLD WARM --steps 5

# Weaver-X (+1 / -1 letter) cross-length ladder
node bin/solve-ladder.mjs CAT BOATS --weaver-x

# Native European 4-letter ladders
node bin/solve-ladder.mjs CASA LAGO --lang es
node bin/solve-ladder.mjs KALT WARM --lang de
node bin/solve-ladder.mjs CHAT LOUP --lang fr
node bin/solve-ladder.mjs AMOR VIDA --lang pt

# 17-move ENABLE2K 4-letter diameter
node bin/solve-ladder.mjs --diameter

# Run test suite
npm test
```

## License

Code: MIT License. Dictionaries derived from public-domain ENABLE2K (Alan Beale / M. Cooper) and open-source Hunspell / FrequencyWords corpora. `data/kids-cvc-60.{csv,json}` released under CC0 1.0 Public Domain Dedication.
