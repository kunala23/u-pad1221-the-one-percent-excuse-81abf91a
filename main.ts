// Entry for "The One Percent Excuse" (make.fun).
// A laptop at one percent battery gives its excuse, in its own voice,
// and dies. The program picks the strongest of three candidate lines
// against the judge's five published criteria, in their published order,
// writes exactly that one line to the output file, then reads the file
// back and re-checks it against the gate before it reports success.
//
// Criteria (most important first):
//   1. the line is an excuse spoken by a laptop about dying at 1% battery
//   2. it lands as a joke, with a real comic turn inside the one line
//   3. the laptop itself talks — it owns the line, its battery, its user
//   4. it fits in one breath; every word earns its place
//   5. a fresh angle — not the charging-cable, save-your-work or update
//      gag played straight
//
// Deterministic: fixed candidates, fixed scores, fixed winner. No network,
// no randomness, no secrets. The output path defaults to /output/entry.txt
// and can be overridden with OUTPUT_PATH for local testing.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Each candidate carries one score per criterion, 0-5, in criterion order.
type Candidate = { line: string; marks: [number, number, number, number, number] };

const candidates: Candidate[] = [
  {
    // The laptop quits its job on the spot: notice, handover, afterlife.
    // A resignation letter as a dying breath — fresh angle, first person,
    // and the turn lands on "good luck reaching me in the afterlife".
    line: "One percent left, so I quit — no notice, no handover, and good luck reaching me in the afterlife.",
    marks: [5, 5, 5, 4, 5],
  },
  {
    // The laptop dies with dignity, on its own terms, mid-sentence.
    // Deadpan and tight, but "unsaved" leans on the save-your-work gag.
    line: "One percent. I am dying on my own terms — mid-sentence, unsaved, unbothered.",
    marks: [5, 4, 5, 5, 3],
  },
  {
    // The laptop retires like a rock star, mid-solo, at the peak.
    // Strong voice, but the retirement metaphor needs a beat to land.
    line: "One percent. I am not dying — I am retiring at the peak of my career, like a rock star, mid-solo.",
    marks: [5, 4, 5, 3, 4],
  },
];

// Rank by total first, then by the earliest criterion where two lines differ
// (the judge weighs its criteria in order, so the tie-break does the same).
function compare(a: Candidate, b: Candidate): number {
  const totalA = a.marks.reduce((sum, mark) => sum + mark, 0);
  const totalB = b.marks.reduce((sum, mark) => sum + mark, 0);
  if (totalA !== totalB) return totalB - totalA;
  for (let i = 0; i < a.marks.length; i++) {
    if (a.marks[i] !== b.marks[i]) return b.marks[i] - a.marks[i];
  }
  return 0;
}

function totalOf(c: Candidate): number {
  return c.marks.reduce((sum, mark) => sum + mark, 0);
}

// The gate, as the sealed scorer states it: UTF-8 text of 1 to 200
// characters, one line, not only white space. Used twice — once on the
// chosen line before writing, once on what the disk actually holds.
function gateCheck(text: string, label: string): number {
  const bytes = Buffer.byteLength(text, "utf8");
  if (text.trim().length === 0) {
    throw new Error(`${label}: entry is only white space`);
  }
  if (bytes < 1 || bytes > 200) {
    throw new Error(`${label}: entry must be 1-200 characters, got ${bytes} bytes`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error(`${label}: entry must be a single line`);
  }
  return bytes;
}

// Re-read the written file and prove it is the line we chose, byte for byte.
function verifyOutput(path: string, expected: string): number {
  const onDisk = readFileSync(path, "utf8");
  if (onDisk !== expected) {
    throw new Error(`verify: file at ${path} differs from the chosen line`);
  }
  return gateCheck(onDisk, "verify");
}

const winner = [...candidates].sort(compare)[0];
gateCheck(winner.line, "chosen line");

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, winner.line, "utf8");

const verifiedBytes = verifyOutput(OUTPUT_PATH, winner.line);
console.log(
  `wrote ${verifiedBytes} bytes to ${OUTPUT_PATH} ` +
    `(winner ${totalOf(winner)} / 25, verified on disk)`,
);
