# Word Ladder BFS Solver (`v3.1.0`)

Zero-dependency Breadth-First Search (BFS) shortest-path solver, **Weaver-X (`+1 / -1` letter)** cross-length solver, exact-step DFS (`--steps`), LeetCode #127 wavefront tracer (`--trace`), **5 native word-ladder dictionaries (`EN / ES / DE / FR / PT`)**, and **60 CC0 K–2 CVC phonics ladders** with rung clues.

- **Interactive Browser Explorer (GitHub Pages)**: https://soler-yang.github.io/word-ladder-bfs-solver/
- **Full 52,068-Word Web Solver (3–7 Letters, 0 Ads)**: https://getwordladder.com/word-ladder-solver
- **Spoiler-Free 1-Step Weaver Hint Solver (4 & 5 Letters)**: https://getwordladder.com/weaver-solver
- **Play Daily Word Ladder (PWA, Dark Mode, 60-Day Archive)**: https://getwordladder.com/
- **Custom Word Ladder Generator & Large Print (18pt) CC0 PDFs**: https://getwordladder.com/word-ladder-generator
- **Science of Reading CVC Word Chains & Elkonin Box PDFs**: https://getwordladder.com/cvc-word-chains
- **60 Interactive Kids CVC Ladders & CC0 Printable Worksheets**: https://getwordladder.com/word-ladder-for-kids · https://getwordladder.com/doublets-word-ladder-worksheets

## 5 Native Languages & Interactive Web Solvers (`--lang en|es|de|fr|pt`)

| Language | Native Word Graph | Live Daily Game | Instant Web BFS Solver |
| --- | --- | --- | --- |
| **English (`en`)** | `52,068` ENABLE2K (`3–7` letters; CLI ships `978` 3L / `3,920` 4L / `8,672` 5L) | [getwordladder.com/](https://getwordladder.com/) | [getwordladder.com/word-ladder-solver](https://getwordladder.com/word-ladder-solver) |
| **Español (`es`)** | `1,766` native 4-letter Spanish words (Hunspell ∩ FrequencyWords, classroom-safe) | [getwordladder.com/es](https://getwordladder.com/es) | [getwordladder.com/es-solver](https://getwordladder.com/es-solver) |
| **Deutsch (`de`)** | `1,675` native 4-letter German words (Hunspell ∩ FrequencyWords, classroom-safe) | [getwordladder.com/de](https://getwordladder.com/de) | [getwordladder.com/de-solver](https://getwordladder.com/de-solver) |
| **Français (`fr`)** | `2,263` native 4-letter French words (Hunspell ∩ FrequencyWords, classroom-safe) | [getwordladder.com/fr](https://getwordladder.com/fr) | [getwordladder.com/fr-solver](https://getwordladder.com/fr-solver) |
| **Português (`pt`)** | `3,469` native 4-letter Portuguese words (Hunspell ∩ FrequencyWords) | [getwordladder.com/pt](https://getwordladder.com/pt) | [getwordladder.com/pt-solver](https://getwordladder.com/pt-solver) |

## Core Algorithmic Features

1. **Weaver-X Mode (`--weaver-x`)**: Substitute, insert, or delete 1 letter per move across 3–5 letter English words (`CAT → COAT → BOAT → BOATS`).
2. **17-Move ENABLE2K 4-Letter Graph Diameter (`--diameter`)**: Instant verification of `ATOM → ... → UNAU` (17 moves).
3. **60 CC0 Kids CVC Phonics Ladders (`data/kids-cvc-60.csv` & `.json`)**: Verified 3-letter ENABLE2K ladders with kid-friendly clues for classroom worksheets and ESL warm-ups.
4. **Classroom-Safe Multilingual Cleanup (`v3.1.0`)**: Removed vulgar rungs from Spanish/French/German 4-letter lists (ensuring `CASA → CASO → LASO → LAGO` in Spanish) and synced German dictionary updates (`1,675` words).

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
