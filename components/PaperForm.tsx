"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { FIELDS, blankFields } from "@/lib/read/schema";
import { PAPER_KINDS, PAPER_LABELS, type CaseInput, type Paper, type PaperFields, type PaperKind } from "@/lib/types";
import { PaperIcon } from "./PaperSheet";
import styles from "./flow.module.css";

const LABELS: Partial<Record<keyof PaperFields, string>> = {
  name: "Name, exactly as written",
  fatherName: "Father's name, exactly as written",
  pan: "PAN",
  accountNumber: "Account number",
};

const NOMINEE = [
  ["yes", "Yes"],
  ["no", "No"],
  ["unknown", "Not sure"],
] as const;

interface Props {
  papers: Paper[];
  /** Papers whose photo could not be read, with what to tell the family. */
  problems: Partial<Record<PaperKind, string>>;
  bankHasNominee: boolean | null;
  onDone: (input: CaseInput) => void;
}

/** The family checks what was read from the photos, or types it in. Submitting confirms every detail. */
export function PaperForm({ papers, problems, bankHasNominee, onDone }: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [error, setError] = useState(false);
  useEffect(() => heading.current?.focus(), []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (name: string) => (form.get(name) as string | null)?.trim() || null;
    const filled = PAPER_KINDS.map((kind): Paper => {
      const fields = { ...blankFields };
      for (const field of FIELDS[kind]) fields[field] = text(`${kind}.${field}`);
      return { kind, fields, unclear: [] };
    }).filter((paper) => Object.values(paper.fields).some(Boolean));

    if (filled.filter((paper) => paper.fields.name).length < 2) {
      setError(true);
      return;
    }
    const nominee = form.get("nominee");
    onDone({ papers: filled, answers: {}, bankHasNominee: nominee === "yes" ? true : nominee === "no" ? false : null });
  };

  return (
    <form onSubmit={submit} autoComplete="off">
      <h1 ref={heading} tabIndex={-1}>
        Check the details
      </h1>
      <p>
        Copy each paper exactly, even if the spelling looks wrong. Leave a paper empty if you do not have it. These
        details stay on this page, unless you download the affidavit. Then they are sent to make it, and not saved.
      </p>
      {papers.some((paper) => paper.unclear.length > 0) && (
        <p className={styles.alert}>
          Some letters were hard to read in your photos. Check the marked boxes against the paper, letter by letter.
        </p>
      )}
      {PAPER_KINDS.map((kind) => {
        const paper = papers.find((p) => p.kind === kind);
        return (
          <fieldset key={kind} className={styles.paper}>
            <legend>
              <PaperIcon kind={kind} />
              {PAPER_LABELS[kind]}
            </legend>
            {problems[kind] && <p className={styles.alert}>{problems[kind]}</p>}
            {FIELDS[kind].map((field) => {
              const id = `${kind}.${field}`;
              const unclear = paper?.unclear.includes(field);
              return (
                <div key={field} className={styles.field}>
                  <label htmlFor={id}>{LABELS[field]}</label>
                  <input
                    id={id}
                    name={id}
                    defaultValue={paper?.fields[field] ?? ""}
                    maxLength={200}
                    spellCheck={false}
                    autoCorrect="off"
                    inputMode={field === "accountNumber" ? "numeric" : "text"}
                    aria-describedby={unclear ? `${id}-check` : undefined}
                    data-unclear={unclear || undefined}
                  />
                  {unclear && (
                    <p id={`${id}-check`} className={styles.check}>
                      Please check this. It was hard to read.
                    </p>
                  )}
                </div>
              );
            })}
          </fieldset>
        );
      })}
      <fieldset className={styles.paper}>
        <legend>Is there a nominee on the bank account?</legend>
        <div className={styles.choices}>
          {NOMINEE.map(([value, label]) => (
            <label key={value}>
              <input
                type="radio"
                name="nominee"
                value={value}
                defaultChecked={value === (bankHasNominee === null ? "unknown" : bankHasNominee ? "yes" : "no")}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      {error && (
        <p role="alert" className={styles.alert}>
          Add the name from at least two papers, so there is something to compare.
        </p>
      )}
      <button type="submit" className="button">
        These are right, compare them
      </button>
    </form>
  );
}
