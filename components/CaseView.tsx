"use client";

import { useState } from "react";
import { analyseCase } from "@/lib/case/analyse";
import { canDraftAffidavit } from "@/lib/case/included";
import type { CaseInput, FamilyAnswer, PaperKind } from "@/lib/types";
import { AffidavitButton } from "./AffidavitButton";
import { FamilyQuestion } from "./FamilyQuestion";
import { useT } from "./Language";
import { ResultView } from "./ResultView";
import styles from "./flow.module.css";

interface Props {
  input: CaseInput;
  note?: string;
  /** Goes back to the details, when the family typed them in. */
  onEdit?: () => void;
}

/** Asks what the logic is unsure about, one name at a time, then shows the result. */
export function CaseView({ input, note, onEdit }: Props) {
  const t = useT();
  const [answers, setAnswers] = useState<Partial<Record<PaperKind, FamilyAnswer>>>(input.answers);
  const current = { ...input, answers };
  const result = analyseCase(current);

  const blocked = (kind: PaperKind) =>
    result.chain.some((link) => link.strength === "conflict" && (link.from === kind || link.to === kind));
  // A conflict cannot be settled by an answer, so it goes to the result as something to check.
  const asking = result.differences.find(
    (d) => result.questions.includes(d.paper) && !answers[d.paper] && !blocked(d.paper) && d.match.a.trim(),
  );

  if (asking) {
    return (
      <FamilyQuestion
        key={asking.paper}
        difference={asking}
        chain={result.chain}
        note={note}
        onEdit={onEdit}
        onAnswer={(answer) => {
          setAnswers({ ...answers, [asking.paper]: answer });
          window.scrollTo(0, 0);
        }}
      />
    );
  }

  return (
    <ResultView input={current} result={result} note={note}>
      <div className={styles.actions}>
        {canDraftAffidavit(current, result) && <AffidavitButton input={current} result={result} />}
        {Object.keys(answers).length > 0 && (
          <button type="button" className="button secondary" onClick={() => setAnswers({})}>
            {t("Change my answers")}
          </button>
        )}
        {onEdit && (
          <button type="button" className="button secondary" onClick={onEdit}>
            {t("Change the details")}
          </button>
        )}
      </div>
    </ResultView>
  );
}
