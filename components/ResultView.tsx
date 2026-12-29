import type { ReactNode } from "react";
import { labelInSentence } from "@/lib/labels";
import type { T } from "@/lib/i18n/translate";
import { PAPER_LABELS, type CaseInput, type CaseResult, type PaperKind } from "@/lib/types";
import { DifferenceList } from "./DifferenceList";
import { FixList } from "./FixList";
import { Hinglish } from "./Hinglish";
import { useT } from "./Language";
import { ProofChain } from "./ProofChain";
import styles from "./result.module.css";

const COUNT = ["No", "One", "Two", "Three", "Four"];

const names = (kinds: PaperKind[], t: T) => kinds.map((k) => t(PAPER_LABELS[k])).join(", ");

function summary({ differences, fixes, questions }: CaseResult, t: T): string {
  if (questions.length > 0) return t("We need your help with a *naam* before we can give the full list.");
  if (differences.length === 0) return t("We found no name differences between these papers.");
  const count =
    differences.length === 1
      ? t("One paper spells the *naam* differently.")
      : t("{0} papers spell the *naam* differently.", t(COUNT[differences.length] ?? String(differences.length)));
  const first = fixes[0]?.paper;
  return first ? `${count} ${t("Start with the {0}.", t(labelInSentence(first)))}` : count;
}

interface Props {
  input: CaseInput;
  result: CaseResult;
  /** Shown under the heading, for example to say the papers are fictional. */
  note?: string;
  /** Buttons shown after the steps. */
  children?: ReactNode;
}

export function ResultView({ input, result, note, children }: Props) {
  const t = useT();
  const conflicts = result.chain.filter((link) => link.strength === "conflict");

  return (
    <>
      <div className={styles.top}>
        <div className="inner">
          <h1>
            <Hinglish>{summary(result, t)}</Hinglish>
          </h1>
          {note && <p className={styles.fictional}>{note}</p>}

          {result.questions.length > 0 && (
            <p className={styles.notice}>
              <strong>{t("Still to answer:")}</strong> {names(result.questions, t)}.{" "}
              {t("We will not suggest a fix for these until you are sure.")}
              {conflicts.length > 0 &&
                ` ${conflicts.map((link) => t("{0}.", t(link.basis))).join(" ")} ${t("Check the papers again, and ask the office that issued them.")}`}
            </p>
          )}
          {result.excluded.length > 0 && (
            <p className={styles.notice}>
              <strong>{t("Left out:")}</strong> {names(result.excluded, t)}.{" "}
              {t(
                "This may belong to someone else. If you think it is the same person, speak to a lawyer or the office that issued it.",
              )}
            </p>
          )}

          <div className={styles.chain}>
            <ProofChain papers={input.papers} chain={result.chain} reference={result.reference} />
          </div>
        </div>
      </div>

      <div className="inner">
        <div className={styles.section}>
          <FixList fixes={result.fixes} />
          {children}
        </div>
        <DifferenceList differences={result.differences} />

        <section aria-labelledby="limits-heading" className={`${styles.section} ${styles.limits}`}>
          <h2 id="limits-heading">{t("What Kadi cannot do")}</h2>
          <p>
            {t(
              "Steps vary by state and institution. The death certificate steps here are for Karnataka only. We point out likely problems and cannot promise a claim will be approved. If there is a dispute, speak to a lawyer. This is guidance, not legal advice.",
            )}
          </p>
        </section>
      </div>
    </>
  );
}
