"use client";

import { useEffect, useRef } from "react";
import { nameAdvice } from "@/lib/case/advice";
import { labelInSentence } from "@/lib/labels";
import { PAPER_LABELS, type ChainLink, type Difference, type FamilyAnswer } from "@/lib/types";
import { useT } from "./Language";
import { PersonName } from "./PersonName";
import { TwoPapers } from "./Tale";
import styles from "./flow.module.css";

const ANSWERS: [FamilyAnswer, string][] = [
  ["same_person", "Same person"],
  ["different_person", "Someone else"],
  ["not_sure", "Not sure"],
];

interface Props {
  difference: Difference;
  chain: ChainLink[];
  note?: string;
  onAnswer: (answer: FamilyAnswer) => void;
  onEdit?: () => void;
}

export function FamilyQuestion({ difference, chain, note, onAnswer, onEdit }: Props) {
  const t = useT();
  const { paper, reference, match } = difference;
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus({ preventScroll: true }), []);
  const clues = chain.filter(
    (link) => (link.from === paper || link.to === paper) && (link.strength === "strong" || link.strength === "weak"),
  );

  const advice = nameAdvice(difference, chain);

  return (
    <>
      <div className={styles.top}>
        <div className="inner">
          <h1 ref={heading} tabIndex={-1}>
            {t("Is this the same person?")}
          </h1>
          <dl className={styles.names}>
            {[
              { kind: reference, name: match.b, against: null },
              { kind: paper, name: match.a, against: match.b },
            ].map(({ kind, name, against }) => (
              <div key={kind}>
                <dt>{t(PAPER_LABELS[kind])}</dt>
                <dd>
                  <PersonName name={name} reference={against} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className={`inner ${styles.question}`}>
        <p>{t(match.reason)}</p>
        {clues.length > 0 && (
          <p>
            <strong>{t("What may help:")}</strong> {clues.map((c) => t("{0}.", t(c.basis))).join(" ")}
          </p>
        )}
        {advice && (
          <div className={styles.advice} data-kind={advice.kind}>
            <p className={styles.small}>{t("Kadi's advice")}</p>
            <h2>{t(advice.title)}</h2>
            <p>{t(advice.text)}</p>
          </div>
        )}
        <div className={styles.actions}>
          {ANSWERS.map(([answer, text]) => (
            <button key={answer} type="button" className="button secondary" onClick={() => onAnswer(answer)}>
              {t(text)}
            </button>
          ))}
        </div>
        <p className={styles.small}>
          {t(
            "Only say “same person” if you are certain. If you are not, we will not suggest changing the {0}.",
            t(labelInSentence(paper)),
          )}
        </p>
        {onEdit && (
          <button type="button" className={styles.back} onClick={onEdit}>
            {t("A name is typed wrong. Change the details")}
          </button>
        )}
        {note && <p className={styles.small}>{note}</p>}
        <TwoPapers />
      </div>
    </>
  );
}
