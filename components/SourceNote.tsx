import type { Rule, SourceLevel } from "@/lib/types";
import { useLang, useT } from "./Language";
import styles from "./SourceNote.module.css";

const LEVEL: Record<SourceLevel, string> = {
  official: "Official document.",
  secondary: "Read in a secondary source.",
  unconfirmed: "Not confirmed. Ask the office.",
};

const date = (lang: string, day: string) =>
  new Intl.DateTimeFormat(`${lang}-IN`, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(day),
  );

export function SourceNote({ rule }: { rule: Rule }) {
  const lang = useLang();
  const t = useT();
  return (
    <div className={styles.rule}>
      <p>{t(rule.text)}</p>
      {rule.caution && (
        <p>
          <strong>{t("Take care:")}</strong> {t(rule.caution)}
        </p>
      )}
      <p className={styles.source}>
        <a href={rule.url} lang="en" target="_blank" rel="noreferrer">
          {rule.source}
        </a>
        <span>
          {t(LEVEL[rule.level])} {t("Checked {0}.", date(lang, rule.checkedOn))}
        </span>
      </p>
    </div>
  );
}
