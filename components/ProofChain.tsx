import { Fragment } from "react";
import { mask } from "@/lib/mask";
import { PAPER_LABELS, type ChainLink, type LinkStrength, type Paper, type PaperKind } from "@/lib/types";
import styles from "./result.module.css";

const STRENGTH: Record<LinkStrength, string> = {
  strong: "Strong link",
  weak: "Weak link",
  unproven: "Not proven yet",
  conflict: "These do not agree",
};

const NUMBERS = [
  ["accountNumber", "Account"],
  ["pan", "PAN"],
  ["uan", "UAN"],
] as const;

/** Two interlocked rings. The second ring changes with the strength; the words beside it say the same thing. */
function Rings({ strength }: { strength: LinkStrength }) {
  return (
    <svg className={styles.rings} data-strength={strength} viewBox="0 0 28 60" aria-hidden="true">
      <rect x="5" y="3" width="18" height="32" rx="9" />
      <rect x="5" y={strength === "conflict" ? 40 : 25} width="18" height={strength === "conflict" ? 17 : 32} rx="8.5" />
    </svg>
  );
}

function PaperCard({ kind, paper }: { kind: PaperKind; paper: Paper | undefined }) {
  return (
    <div className={styles.paper} data-missing={!paper || undefined}>
      <p className={styles.paperKind}>{PAPER_LABELS[kind]}</p>
      <p className={styles.paperName}>{paper ? (paper.fields.name ?? "Name not readable") : "Not added"}</p>
      {paper && (
        <p className={styles.numbers}>
          {NUMBERS.filter(([field]) => paper.fields[field]).map(([field, label]) => (
            <span key={field}>
              {label} {mask(paper.fields[field])}
            </span>
          ))}
        </p>
      )}
    </div>
  );
}

export function ProofChain({ papers, chain }: { papers: Paper[]; chain: ChainLink[] }) {
  if (chain.length === 0) return null;
  const find = (kind: PaperKind) => papers.find((p) => p.kind === kind);

  return (
    <section aria-labelledby="chain-heading">
      <h2 id="chain-heading">How the papers connect</h2>
      <div className={styles.chain}>
        <PaperCard kind={chain[0].from} paper={find(chain[0].from)} />
        {chain.map((link) => (
          <Fragment key={`${link.from}-${link.to}`}>
            <div className={styles.link}>
              <Rings strength={link.strength} />
              <p>
                <strong>{STRENGTH[link.strength]}</strong>
                <span>{link.basis}</span>
              </p>
            </div>
            <PaperCard kind={link.to} paper={find(link.to)} />
          </Fragment>
        ))}
      </div>
    </section>
  );
}
