import { PAPER_LABELS, type Difference, type NameVerdict } from "@/lib/types";
import { PersonName } from "./PersonName";
import styles from "./result.module.css";

const VERDICT: Record<NameVerdict, string> = {
  same: "Same name",
  initials: "Initials used",
  added_word: "Extra word",
  spelling_variant: "Known spelling difference",
  unsure: "We could not be sure",
  different: "Looks like a different name",
};

export function DifferenceList({ differences }: { differences: Difference[] }) {
  if (differences.length === 0) return null;
  return (
    <section aria-labelledby="differences-heading" className={styles.section}>
      <h2 id="differences-heading">Look closely at the names</h2>
      <ul className={styles.differences}>
        {differences.map((d) => (
          <li key={d.paper}>
            <dl>
              <div>
                <dt>{PAPER_LABELS[d.reference]}</dt>
                <dd>{d.match.b || "Name not readable"}</dd>
              </div>
              <div>
                <dt>{PAPER_LABELS[d.paper]}</dt>
                <dd>{d.match.a ? <PersonName name={d.match.a} reference={d.match.b || null} /> : "Name not readable"}</dd>
              </div>
            </dl>
            <div>
              <h3>{VERDICT[d.match.verdict]}</h3>
              <p>{d.match.reason}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
