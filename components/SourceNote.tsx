import type { Rule, SourceLevel } from "@/lib/types";
import styles from "./SourceNote.module.css";

const LEVEL: Record<SourceLevel, string> = {
  official: "Official document.",
  secondary: "Read in a secondary source.",
  unconfirmed: "Not confirmed. Ask the office.",
};

const date = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function SourceNote({ rule }: { rule: Rule }) {
  return (
    <div className={styles.rule}>
      <p>{rule.text}</p>
      {rule.caution && (
        <p>
          <strong>Take care:</strong> {rule.caution}
        </p>
      )}
      <p className={styles.source}>
        <a href={rule.url} target="_blank" rel="noreferrer">
          {rule.source}
        </a>
        <span>
          {LEVEL[rule.level]} Checked {date.format(new Date(rule.checkedOn))}.
        </span>
      </p>
    </div>
  );
}
