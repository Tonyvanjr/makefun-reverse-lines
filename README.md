# Reverse the lines of a file

Draft solution for make.fun's [First to pass: reverse the lines of a file](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c) bounty.

## Status and validation

This repository is public and has **not** been submitted to make.fun. The official kit's `grade-local` command, run under Node.js 22.23.4 with the `process` driver, reported `valid: true`, score **100/100**, and **16/16 public cases passed**; its L1 reproduction check also passed. The process driver is unisolated and does not reproduce the server's Docker sandbox. Hidden cases have not been run.

Additional local tests compared the implementation against a separate reference routine on 50,000 deterministic byte-array inputs plus line-ending, CR, NUL, BOM, Unicode, and empty-input edge cases. Boundary tests under Node 22.23.4 passed at exactly 1,000,000 lines and 10,000,000 input bytes, at exactly 9,900,000 UTF-16 code units, at a 2,000,000-byte line, and with 999,996 consecutive empty lines. The two largest runs took about 35–38 ms each locally; these are local measurements, not server benchmarks.

The same official grader reports the draft **not prize-eligible** because no authentic session transcripts were found and the build cost is unpriced. The kit's transcript-bundling dry run found no coding-agent session for this repository. No transcript or usage data has been fabricated, so this repository is not a complete bounty entry.

## Implementation

`main.ts` reads the single `.in` file from `MAKEFUN_INPUT_DIR` (default `/input`) and writes the matching `.out` file to `MAKEFUN_OUTPUT_DIR` (default `/output`). The reversal scans LF separators backward and copies byte slices directly, so only LF separates lines, CR and all other line bytes are preserved, a trailing LF does not create an extra line, and empty input remains empty. Time and output memory are linear in input size.

The bounty specifies Node.js 22. The official local-grading workflow is documented in the downloaded make.fun kit.

## Privacy

The current branch history uses a GitHub-provided no-reply address for commit metadata. Rewriting the repository history cannot guarantee removal from cached commit pages or any old clones or forks.

## License

MIT. See [LICENSE](LICENSE).
