import { getRule } from "@/lib/rules/rules";
import type { ClaimKind, Fix } from "@/lib/types";
import { SourceNote } from "./SourceNote";
import styles from "./result.module.css";

export function claimText(claims: ClaimKind[]): string {
  if (claims.length > 1) return "the bank and PF claims";
  return claims[0] === "bank" ? "the bank claim" : "the PF claim";
}

function FixItem({ fix }: { fix: Fix }) {
  const rules = fix.ruleIds.map(getRule);
  const open = rules.filter((r) => r.level === "unconfirmed");
  const sourced = rules.filter((r) => r.level !== "unconfirmed");

  return (
    <li className={styles.fix}>
      <span className={styles.order} aria-hidden="true">
        {fix.order}
      </span>
      <div>
        <h3>{fix.title}</h3>
        {fix.paper && fix.holdsUp.length > 0 && <p className={styles.waits}>Can hold up {claimText(fix.holdsUp)}</p>}
        <dl className={styles.details}>
          <dt>Where to go</dt>
          <dd>{fix.office}</dd>
          <dt>What to take</dt>
          <dd>
            <ul>
              {fix.proof.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </dd>
        </dl>
        {open.map((rule) => (
          <div key={rule.id} className={styles.unconfirmed}>
            <SourceNote rule={rule} />
          </div>
        ))}
        {sourced.length > 0 && (
          <details>
            <summary>
              <span>The rules behind this step</span>
            </summary>
            {sourced.map((rule) => (
              <SourceNote key={rule.id} rule={rule} />
            ))}
          </details>
        )}
      </div>
    </li>
  );
}

export function FixList({ fixes }: { fixes: Fix[] }) {
  if (fixes.length === 0) return null;
  return (
    <section aria-labelledby="fixes-heading">
      <h2 id="fixes-heading">What to do, in order</h2>
      <p>
        We suggest this order because every claim relies on the death certificate. It is not a legal rule. If a deadline
        is close or you need money urgently, ask the bank or EPFO if they will take the claim while a correction is under
        way.
      </p>
      <ol className={styles.fixes}>
        {fixes.map((fix) => (
          <FixItem key={fix.order} fix={fix} />
        ))}
      </ol>
    </section>
  );
}
