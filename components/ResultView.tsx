import type { ReactNode } from "react";
import { labelInSentence } from "@/lib/labels";
import { PAPER_LABELS, type CaseInput, type CaseResult, type PaperKind } from "@/lib/types";
import { DifferenceList } from "./DifferenceList";
import { FixList } from "./FixList";
import { ProofChain } from "./ProofChain";
import styles from "./result.module.css";

const COUNT = ["No", "One", "Two", "Three", "Four"];

const names = (kinds: PaperKind[]) => kinds.map((k) => PAPER_LABELS[k]).join(", ");

function summary({ differences, fixes, questions }: CaseResult): string {
  if (questions.length > 0) return "We need your help with a name before we can give the full list.";
  if (differences.length === 0) return "We found no name differences between these papers.";
  const count = differences.length === 1 ? "One paper spells" : `${COUNT[differences.length] ?? differences.length} papers spell`;
  const first = fixes[0]?.paper;
  return `${count} the name differently.${first ? ` Start with the ${labelInSentence(first)}.` : ""}`;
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
  const conflicts = result.chain.filter((link) => link.strength === "conflict");

  return (
    <>
      <div className={styles.top}>
        <div className="inner">
          <h1>{summary(result)}</h1>
          {note && <p className={styles.fictional}>{note}</p>}

          {result.questions.length > 0 && (
            <p className={styles.notice}>
              <strong>Still to answer:</strong> {names(result.questions)}. We will not suggest a fix for these until you
              are sure.
              {conflicts.length > 0 &&
                ` ${conflicts.map((link) => link.basis).join(". ")}. Check the papers again, and ask the office that issued them.`}
            </p>
          )}
          {result.excluded.length > 0 && (
            <p className={styles.notice}>
              <strong>Left out:</strong> {names(result.excluded)}. This may belong to someone else. If you think it is
              the same person, speak to a lawyer or the office that issued it.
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
          <h2 id="limits-heading">What Kadi cannot do</h2>
          <p>
            Steps vary by state and institution. The death certificate steps here are for Karnataka only. We point out
            likely problems and cannot promise a claim will be approved. If there is a dispute, speak to a lawyer. This
            is guidance, not legal advice.
          </p>
        </section>
      </div>
    </>
  );
}
