// One spreadsheet formula that saves an hour: list difference without ticking.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const parts = [
  "Find what's in list A but missing from list B (no manual ticking-off):",
  '=FILTER(A2:A100,(A2:A100<>"")*ISNA(MATCH(A2:A100,B2:B100,0)))',
  'Example — A (orders): 101, 102, 103, 104 | B (shipped): 102, 104 | Result spills: 101, 103',
  'Use it to reconcile orders vs shipped, roster vs attendance, invoices vs paid.',
  'Checklist: "101" (text) never matches 101 (number) — fix formats first; trailing spaces break matches — TRIM the source; duplicates in A repeat in the result — wrap in UNIQUE(...) if unwanted; clear cells below for the spill or you get #SPILL!; needs Excel 365 or Google Sheets.',
];
const entry = parts.join('\n').trim();

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), entry, 'utf8');
