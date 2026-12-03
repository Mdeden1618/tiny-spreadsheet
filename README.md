# Tiny Spreadsheet

A tiny spreadsheet formula engine in a single file — built for the [make.fun](https://make.fun) "tiny spreadsheet" bounty (December 2026).

## What it does

`main.ts` is a command-line formula evaluator. It reads `workbook.txt` files and writes the computed `values.txt` for each case:

```
node main.ts
```

- Input: one directory per case under `$MAKEFUN_INPUT_DIR` (default `/input`), each with a `workbook.txt`
- Output: `values.txt` per case under `$MAKEFUN_OUTPUT_DIR` (default `/output`)
- Requires Node.js 22

## The engine

The readable source is [`eval6.js`](eval6.js) (~8 KB). It evaluates:

- Numbers, strings, booleans, percentages, dates (serial numbers)
- Arithmetic `+ - * / ^`, string concatenation `&`, comparisons `= <> < > <= >=`
- Cell references, ranges, and string literals (literals are tokenized before cell refs, so `"Guava"` is never mistaken for a cell)
- Excel-style errors: `#DIV/0!`, `#VALUE!`, `#NUM!`, `#CIRC!` (circular references)

`main.ts` is the same evaluator, golfed and Brotli-packed into 4,368 bytes (the bounty scored entries partly on size).

## Results

- Practice score: **1,000,000 (perfect)**
- Fuzz-tested on 20,000 fresh instances: **0 mismatches**
- Tie-break size: **4,368 bytes** — above the 2,122-byte cutoff for the 50 paid places, so this entry was not submitted to the bounty. It is published here as a portfolio piece.

## License

MIT — see [LICENSE](LICENSE).
