"use client";

import { Fragment, useState } from "react";
import {
  PAPER_LABELS,
  type ChainLink,
  type LinkStrength,
  type Paper,
  type PaperFields,
  type PaperKind,
} from "@/lib/types";
import { Hinglish } from "./Hinglish";
import { useT } from "./Language";
import { Line } from "./Line";
import { PaperSheet } from "./PaperSheet";
import styles from "./ProofChain.module.css";

const STRENGTH: Record<LinkStrength, string> = {
  strong: "Strong link",
  weak: "Weak link",
  unproven: "Not proven yet",
  conflict: "These do not agree",
};

/** The detail that can tie each pair of papers. */
function sharedField({ from, to }: ChainLink): keyof PaperFields {
  const pair = [from, to];
  if (pair.includes("death_certificate")) return "fatherName";
  return pair.includes("passbook") ? "accountNumber" : "pan";
}

interface Props {
  papers: Paper[];
  chain: ChainLink[];
  reference: PaperKind | null;
}

export function ProofChain({ papers, chain, reference }: Props) {
  const t = useT();
  const [active, setActive] = useState<number | null>(null);
  if (chain.length === 0) return null;

  const find = (kind: PaperKind) => papers.find((p) => p.kind === kind);
  const against = papers.find((p) => p.kind === reference)?.fields.name ?? null;
  const link = active === null ? null : chain[active];
  const tied = (kind: PaperKind) => (link && (link.from === kind || link.to === kind) ? [sharedField(link)] : []);

  return (
    <section aria-labelledby="chain-heading">
      <h2 id="chain-heading">
        <Hinglish>{t("What ties the *kaagaz* together")}</Hinglish>
      </h2>
      <p className={styles.intro}>
        {t("Shared details help show that these papers belong to one person. Tap a link to see what matches.")}
        {reference && against && (
          <>
            {" "}
            <mark>{t("This line")}</mark> {t("marks what differs from the {0}.", t(PAPER_LABELS[reference]))}
          </>
        )}
      </p>
      <div className={styles.chain}>
        <PaperSheet kind={chain[0].from} paper={find(chain[0].from)} against={against} tied={tied(chain[0].from)} />
        {chain.map((item, index) => (
          <Fragment key={`${item.from}-${item.to}`}>
            <button
              type="button"
              className={styles.link}
              aria-pressed={active === index}
              onClick={() => setActive(active === index ? null : index)}
            >
              <Line strength={item.strength} />
              <span>
                <strong>{t(STRENGTH[item.strength])}</strong>
                <span>{t(item.basis)}</span>
              </span>
            </button>
            <PaperSheet kind={item.to} paper={find(item.to)} against={against} tied={tied(item.to)} />
          </Fragment>
        ))}
      </div>
    </section>
  );
}
