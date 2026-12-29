import type { LinkStrength } from "@/lib/types";
import styles from "./Thread.module.css";

const WHOLE = "M0 30 C18 12 30 12 44 28 S62 48 70 30 S54 14 62 32 S92 46 120 30";
const LOOSE = "M0 30 C14 18 24 20 34 32 S42 44 44 50 M120 30 C106 18 96 20 86 32 S78 44 76 50";

/** The thread between two papers. Its shape changes with the strength, so colour is never the only sign. */
export function Thread({ strength }: { strength: LinkStrength }) {
  const whole = strength === "strong" || strength === "weak";
  const path = whole ? WHOLE : LOOSE;
  return (
    <svg className={styles.thread} data-strength={strength} viewBox="0 0 120 60" aria-hidden="true">
      <path d={path} />
      {strength === "strong" && <path className={styles.twist} d={path} />}
    </svg>
  );
}
