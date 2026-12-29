import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { runnerImport } from "vite";

// Node cannot resolve the @/ alias or extensionless imports, so Vite (installed with Vitest) loads the matcher.
const root = fileURLToPath(new URL("..", import.meta.url));
const { module } = await runnerImport<typeof import("@/lib/match/names")>(`${root}lib/match/names.ts`, {
  root,
  logLevel: "error",
  resolve: { alias: { "@": root.slice(0, -1) } },
});

const VERDICTS = ["same", "initials", "added_word", "spelling_variant", "unsure", "different"];

// No field contains a comma or a quote; tests/name-pairs.test.ts checks this.
const rows = readFileSync(`${root}tests/data/name-pairs.csv`, "utf8")
  .trim()
  .split("\n")
  .slice(1)
  .map((line) => {
    const [a, b, samePerson, expected, note] = line.split(",");
    return { a, b, samePerson, expected, note, got: module.matchNames(a, b).verdict as string };
  });

type Row = (typeof rows)[number];

function list(title: string, found: Row[]) {
  console.log(`${title}: ${found.length}`);
  for (const r of found) {
    console.log(`  ${r.a} | ${r.b}: expected ${r.expected}, got ${r.got}, same_person=${r.samePerson} (${r.note})`);
  }
}

function report(title: string, set: Row[]) {
  const differentPeople = set.filter((r) => r.samePerson === "no");
  const agreed = set.filter((r) => r.got === r.expected).length;
  console.log(`\n== ${title} ==`);
  console.log(`Pairs: ${set.length} (${differentPeople.length} are different people)`);
  for (const v of VERDICTS) console.log(`  ${v}: ${set.filter((r) => r.got === v).length}`);
  console.log(`Agreement with expected_verdict: ${agreed} of ${set.length}`);
  list("Disagreements", set.filter((r) => r.got !== r.expected));
  list(
    'Wrong "same person" calls (different people given same or spelling_variant)',
    differentPeople.filter((r) => ["same", "spelling_variant"].includes(r.got)),
  );
  list(
    "Different people given initials or added_word (need a shared number before they count)",
    differentPeople.filter((r) => ["initials", "added_word"].includes(r.got)),
  );
}

const isHoldout = (r: Row) => r.note.startsWith("holdout");
report("Tuning", rows.filter((r) => !isHoldout(r)));
report("Holdout", rows.filter(isHoldout));
