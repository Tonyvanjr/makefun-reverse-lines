// Reverse LF-delimited lines byte-for-byte. Only LF separates lines; a final
// LF terminates the last line and does not create another trailing line.
const { readdirSync, readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

function reverseLines(input) {
  if (input.length === 0) return Buffer.alloc(0);

  const endsWithLf = input[input.length - 1] === 0x0a;
  const lineRegionEnd = input.length - (endsWithLf ? 1 : 0);
  const output = Buffer.allocUnsafe(input.length + (endsWithLf ? 0 : 1));
  let written = 0;
  let lineEnd = lineRegionEnd;

  // Scan backward once and copy each line once, with no UTF-8 decoding or
  // per-line recursion. This is O(n) time and O(n) output memory.
  for (let i = lineRegionEnd - 1; i >= -1; i--) {
    if (i === -1 || input[i] === 0x0a) {
      const lineStart = i + 1;
      const lineLength = lineEnd - lineStart;
      if (lineLength > 0) {
        input.copy(output, written, lineStart, lineEnd);
        written += lineLength;
      }
      output[written++] = 0x0a;
      lineEnd = i;
    }
  }

  return output.subarray(0, written);
}

if (require.main === module) {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  const inputFiles = readdirSync(inputDir).filter((name) => name.endsWith('.in'));
  if (inputFiles.length !== 1) {
    throw new Error(`expected one .in file in ${inputDir}, found ${inputFiles.length}`);
  }

  const inputName = inputFiles[0];
  const input = readFileSync(join(inputDir, inputName));
  const outputName = `${inputName.slice(0, -3)}.out`;
  writeFileSync(join(outputDir, outputName), reverseLines(input));
}

module.exports = { reverseLines };
