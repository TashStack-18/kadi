import { mask } from "@/lib/mask";
import { PAPER_LABELS, type Paper, type PaperFields, type PaperKind } from "@/lib/types";
import { useT } from "./Language";
import { PersonName } from "./PersonName";
import styles from "./PaperSheet.module.css";

const ROWS: Record<PaperKind, (keyof PaperFields)[]> = {
  passbook: ["accountNumber", "nominee"],
  pf: ["accountNumber", "pan", "fatherName"],
  pan: ["pan", "fatherName"],
  death_certificate: ["fatherName"],
};

const LABELS: Partial<Record<keyof PaperFields, string>> = {
  accountNumber: "Account",
  pan: "PAN",
  fatherName: "Father",
  nominee: "Nominee",
};

const isNumber = (field: keyof PaperFields) => field === "accountNumber" || field === "pan" || field === "uan";

interface Props {
  kind: PaperKind;
  paper?: Paper;
  /** The name to compare with. What differs is marked. */
  against?: string | null;
  /** Fields tied to a neighbouring paper right now. */
  tied?: (keyof PaperFields)[];
}

/** A simple drawing of a paper. It deliberately carries no official emblem. */
export function PaperSheet({ kind, paper, against = null, tied = [] }: Props) {
  const t = useT();
  if (!paper) {
    return (
      <div className={styles.sheet} data-missing>
        <p className={styles.head}>{t(PAPER_LABELS[kind])}</p>
        <p className={styles.name}>{t("Not added")}</p>
      </div>
    );
  }
  const { fields } = paper;
  return (
    <div className={styles.sheet} data-kind={kind}>
      <p className={styles.head}>{t(PAPER_LABELS[kind])}</p>
      <div className={styles.body}>
        <p className={styles.name}>
          {fields.name ? <PersonName name={fields.name} reference={against} /> : t("Name not readable")}
        </p>
        <dl>
          {ROWS[kind]
            .filter((field) => fields[field])
            .map((field) => (
              <div key={field} data-tied={tied.includes(field) || undefined}>
                <dt>{t(LABELS[field]!)}</dt>
                <dd>{isNumber(field) ? t(mask(fields[field])) : fields[field]}</dd>
              </div>
            ))}
        </dl>
      </div>
    </div>
  );
}

/** A small picture of a paper for lists, so people can spot it without reading. */
export function PaperIcon({ kind }: { kind: PaperKind }) {
  return (
    <span className={styles.icon} data-kind={kind} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}
