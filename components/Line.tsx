import type { LinkStrength } from "@/lib/types";
import styles from "./Line.module.css";

/** The line between two papers: whole, dashed, open or snapped, so colour is never the only sign. */
export function Line({ strength }: { strength: LinkStrength }) {
  return <span className={styles.line} data-strength={strength} aria-hidden="true" />;
}
