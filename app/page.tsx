import Link from "next/link";
import { PersonName } from "@/components/PersonName";
import { raoPapers } from "@/lib/sample/rao";
import { PAPER_LABELS } from "@/lib/types";
import styles from "./home.module.css";

const reference = raoPapers.find((p) => p.kind === "pan")?.fields.name ?? null;

const STEPS = [
  ["Compare", "See where the name differs, and which claim that can hold up."],
  ["Connect", "Find the numbers the papers share. They help show that it is one person."],
  ["Correct", "Get the steps in order: which office, what to take, and the rule behind it."],
];

export default function Home() {
  return (
    <main className="wide">
      <div className={styles.hero}>
        <div>
          <h1>
            <span>Many papers. </span>
            <span>One person.</span>
          </h1>
          <p className={styles.lead}>
            When someone dies, one spelling difference can hold up the family&rsquo;s claim. Kadi shows you what to
            correct, where to go and what to take.
          </p>
          <div className={styles.actions}>
            <Link href="/sample" className="button">
              Try the Rao family&rsquo;s papers
            </Link>
            <Link href="/start" className="button secondary">
              Use our own papers
            </Link>
          </div>
        </div>

        <figure className={styles.papers}>
          <dl>
            {raoPapers.map(({ kind, fields }) => (
              <div key={kind}>
                <dt>{PAPER_LABELS[kind]}</dt>
                <dd>
                  <PersonName name={fields.name ?? ""} reference={reference} />
                </dd>
              </div>
            ))}
          </dl>
          <figcaption>One man, four spellings. Orange marks what differs from the PAN card. The Rao family is fictional.</figcaption>
        </figure>
      </div>

      <section aria-labelledby="how-heading">
        <h2 id="how-heading">What Kadi does</h2>
        <ol className={styles.steps}>
          {STEPS.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="limits-heading" className={styles.limits}>
        <h2 id="limits-heading">Before you rely on this</h2>
        <p>
          This version covers bank deposits and employees&rsquo; provident fund (PF) claims. Its death certificate steps
          are for Karnataka only.
        </p>
        <p>
          Steps vary by state and institution. We point out likely problems and cannot promise a claim will be approved.
          If there is a dispute, speak to a lawyer. This is guidance, not legal advice.
        </p>
      </section>
    </main>
  );
}
