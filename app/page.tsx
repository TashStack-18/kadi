import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { PersonName } from "@/components/PersonName";
import { ProofChain } from "@/components/ProofChain";
import { EmptyChair, GoingHome, HisEvening, LongRoad, Office, TheCounter, TheLamp } from "@/components/Tale";
import { raoPapers } from "@/lib/sample/rao";
import { raoResult } from "@/lib/sample/rao-result";
import { PAPER_LABELS, type PaperKind } from "@/lib/types";
import styles from "./home.module.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** In this order every shared detail sits on neighbouring papers. */
const ORDER: PaperKind[] = ["passbook", "pf", "pan", "death_certificate"];
const papers = ORDER.map((kind) => raoPapers.find((p) => p.kind === kind)!);
const reference = raoPapers.find((p) => p.kind === "pan")!.fields.name;

const QUESTIONS = [
  [
    "Which papers do I need?",
    "A PAN card, bank passbook, PF record and death certificate. Use the ones you have. It is fine if some are missing.",
  ],
  [
    "Which claims does it cover?",
    "Bank deposits and employees’ provident fund (PF). Its death certificate steps are for Karnataka only.",
  ],
  [
    "Is my Aadhaar number safe?",
    "Your photos stay on your phone or computer, and you can black the number out before Kadi reads them. Kadi never asks for an OTP, a password or money.",
  ],
  [
    "Will my claim be approved?",
    "We cannot promise that. We point out likely problems, and steps vary by state and institution. If there is a dispute, speak to a lawyer. This is guidance, not legal advice.",
  ],
];

export default function Home() {
  return (
    <main id="main" className={`wide ${styles.tale}`}>
      <section className={styles.hero}>
        <ul className={styles.names} aria-label="His name on four papers">
          {papers.map(({ kind, fields }) => (
            <li key={kind} data-kind={kind}>
              <b>
                <PersonName name={fields.name!} reference={reference} />
              </b>
              <small>{PAPER_LABELS[kind]}</small>
            </li>
          ))}
        </ul>
        <div className={styles.told}>
          <h1>There was a man whose name was written four ways.</h1>
          <p>
            After someone dies, one wrong letter can hold up the family&rsquo;s bank or PF claim. Kadi shows what to fix
            first, where to go and what to take.
          </p>
          <div className={styles.actions}>
            <Link href="/start" className="button">
              Use our own papers
            </Link>
            <Link href="/sample" className="button secondary">
              See an example family
            </Link>
          </div>
        </div>
        <HisEvening />
      </section>

      <section className={styles.act} data-text="right">
        <div className={styles.told}>
          <h2>
            On 4 October, he died.
            <br />
            His tea was still warm.
          </h2>
          <p>Rajesh Kumar Rao and his family are made up. What happens next is not rare.</p>
        </div>
        <EmptyChair />
      </section>

      <section className={styles.act} data-text="sky">
        <div className={styles.told}>
          <h2>She took his papers from office to office.</h2>
          <p>Each one wanted to see the same name. No two of his papers had it.</p>
        </div>
        <LongRoad />
      </section>

      <section className={styles.act} data-text="left">
        <div className={styles.told}>
          <h2>&ldquo;This one says Rajash. Not Rajesh.&rdquo;</h2>
          <p>She had the right man. She had the wrong letter. The claim can stop here.</p>
        </div>
        <TheCounter />
      </section>

      <section className={styles.act} data-text="low">
        <div className={styles.told}>
          <h2>That night, she looked under the name.</h2>
          <p>Other details on the same papers still matched.</p>
        </div>
        <TheLamp />
      </section>

      <div className={`inner ${styles.part}`}>
        <ProofChain papers={raoPapers} chain={raoResult.chain} reference={raoResult.reference} />
      </div>

      <section className={`inner ${styles.word}`}>
        <Logo />
        <div>
          <h2>
            Kadi, <span lang="hi">कड़ी</span>, means link.
          </h2>
          <p>
            In Hindi, one line along the top joins separate letters into a word. Kadi looks for the line that joins
            separate papers into one person.
          </p>
        </div>
      </section>

      <section className={`inner ${styles.part}`}>
        <h2>Then, one office at a time.</h2>
        <ol className={styles.offices}>
          {raoResult.fixes.map((fix, index) => (
            <li key={fix.order}>
              <Office step={index} />
              <h3>{fix.title}</h3>
              <p>{fix.office}</p>
            </li>
          ))}
        </ol>
        <Link href="/sample" className="button secondary">
          Walk through the Rao family&rsquo;s papers
        </Link>
      </section>

      <section className={`inner ${styles.part} ${styles.questions}`}>
        <h2>Before you start</h2>
        <div>
          {QUESTIONS.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.close}>
        <div className={styles.told}>
          <h2>He was one person. Let&rsquo;s help you show it.</h2>
          <Link href="/start" className="button">
            Start with the papers you have
          </Link>
        </div>
        <GoingHome />
      </section>
    </main>
  );
}
