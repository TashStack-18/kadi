"use client";

import { useRef, useState } from "react";
import { getRule } from "@/lib/rules/rules";
import type { T } from "@/lib/i18n/translate";
import type { ClaimKind, Fix } from "@/lib/types";
import { Hinglish } from "./Hinglish";
import { useT } from "./Language";
import { ListenButton } from "./ListenButton";
import { PaperIcon } from "./PaperSheet";
import { SourceNote } from "./SourceNote";
import styles from "./FixList.module.css";

function claimText(claims: ClaimKind[]): string {
  if (claims.length > 1) return "Can hold up the bank and PF claims";
  return claims[0] === "bank" ? "Can hold up the bank claim" : "Can hold up the PF claim";
}

const spoken = (fix: Fix, t: T) =>
  t(
    "Step {0}. {1}. Where to go: {2}. What to take: {3}.",
    fix.order,
    t(fix.title),
    t(fix.office),
    fix.proof.map((item) => t(item)).join(". "),
  );

interface StepProps {
  fix: Fix;
  open: boolean;
  done: boolean;
  last: boolean;
  onOpen: (open: boolean) => void;
  onDone: () => void;
}

function Step({ fix, open, done, last, onOpen, onDone }: StepProps) {
  const t = useT();
  const rules = fix.ruleIds.map(getRule);
  const unconfirmed = rules.filter((r) => r.level === "unconfirmed");
  const sourced = rules.filter((r) => r.level !== "unconfirmed");

  return (
    <li className={styles.step} data-done={done || undefined}>
      <details open={open} onToggle={(event) => onOpen(event.currentTarget.open)}>
        <summary>
          <span className={styles.order}>
            {done ? (
              <svg viewBox="0 0 24 24" role="img" aria-label={t("Done")}>
                <path d="M5 13l5 5L19 7" />
              </svg>
            ) : (
              fix.order
            )}
          </span>
          <span className={styles.title}>
            <h3>{t(fix.title)}</h3>
            {fix.paper && fix.holdsUp.length > 0 && <span>{t(claimText(fix.holdsUp))}</span>}
          </span>
          {fix.paper && <PaperIcon kind={fix.paper} />}
        </summary>
        <div className={styles.body}>
          <div className={styles.facts}>
            <div>
              <h4>{t("Where to go")}</h4>
              <p>{t(fix.office)}</p>
            </div>
            <div>
              <h4>{t("What to take")}</h4>
              <ul>
                {fix.proof.map((item) => (
                  <li key={item}>{t(item)}</li>
                ))}
              </ul>
            </div>
          </div>
          {unconfirmed.map((rule) => (
            <div key={rule.id} className={styles.unconfirmed}>
              <SourceNote rule={rule} />
            </div>
          ))}
          <div className={styles.actions}>
            <button type="button" className="button" aria-pressed={done} onClick={onDone}>
              {done ? t("Not done yet") : last ? t("I have done this") : t("I have done this, show the next")}
            </button>
            <ListenButton text={spoken(fix, t)} label={t("to step {0}", fix.order)} />
          </div>
          {sourced.length > 0 && (
            <details className={styles.rules}>
              <summary>{t("Why? See the rules")}</summary>
              {sourced.map((rule) => (
                <SourceNote key={rule.id} rule={rule} />
              ))}
            </details>
          )}
        </div>
      </details>
    </li>
  );
}

export function FixList({ fixes }: { fixes: Fix[] }) {
  const t = useT();
  const list = useRef<HTMLOListElement>(null);
  const [open, setOpen] = useState<number[]>(fixes.length > 0 ? [fixes[0].order] : []);
  const [done, setDone] = useState<number[]>([]);
  if (fixes.length === 0) return null;

  const finish = (index: number) => {
    const { order } = fixes[index];
    if (done.includes(order)) {
      setDone(done.filter((d) => d !== order));
      return;
    }
    setDone([...done, order]);
    const next = fixes[index + 1];
    if (!next) return;
    setOpen([next.order]);
    // Wait for the finished step to close, so the next one is where we scroll to.
    requestAnimationFrame(() => {
      const summary = list.current?.children[index + 1]?.querySelector("summary");
      summary?.focus({ preventScroll: true });
      summary?.scrollIntoView({ block: "center" });
    });
  };

  return (
    <section aria-labelledby="fixes-heading">
      <h2 id="fixes-heading">
        <Hinglish>{t("*Ab kya karein:* what to do, in order")}</Hinglish>
      </h2>
      <p className={styles.intro}>
        {t(
          "Every claim relies on the death certificate, so we suggest starting there. It is not a legal rule. If a deadline is close or you need money urgently, ask the bank or EPFO if they will take the claim while a correction is under way.",
        )}
      </p>
      <p className={styles.progress} role="status">
        {t("{0} of {1} done", done.length, fixes.length)}
      </p>
      <ol className={styles.steps} ref={list}>
        {fixes.map((fix, index) => (
          <Step
            key={fix.order}
            fix={fix}
            open={open.includes(fix.order)}
            done={done.includes(fix.order)}
            last={index === fixes.length - 1}
            onOpen={(isOpen) =>
              setOpen((all) => (isOpen ? [...new Set([...all, fix.order])] : all.filter((o) => o !== fix.order)))
            }
            onDone={() => finish(index)}
          />
        ))}
      </ol>
      <p className={styles.forget}>{t("Your ticks are not saved. They clear when you close this page.")}</p>
    </section>
  );
}
