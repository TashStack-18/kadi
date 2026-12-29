import type { Metadata } from "next";
import Link from "next/link";
import { Counter, EmptyChair, Rays, Run, WalkHome } from "@/components/Doodle";
import { Logo } from "@/components/Logo";
import { PaperSheet } from "@/components/PaperSheet";
import { PersonName } from "@/components/PersonName";
import { mask } from "@/lib/mask";
import { raoPapers } from "@/lib/sample/rao";
import { raoResult } from "@/lib/sample/rao-result";
import { PAPER_LABELS, type PaperFields, type PaperKind } from "@/lib/types";
import styles from "./home.module.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** In this order every shared detail sits on neighbouring papers. */
const ORDER: PaperKind[] = ["passbook", "pf", "pan", "death_certificate"];
const papers = ORDER.map((kind) => raoPapers.find((p) => p.kind === kind)!);
const reference = raoPapers.find((p) => p.kind === "pan")!.fields.name;

const DETAILS: [keyof PaperFields, string, string][] = [
  ["name", "His name", "Four papers, four spellings. The line breaks."],
  ["accountNumber", "His account", "The same on the passbook and the PF record. A strong link."],
  ["pan", "His PAN", "The same on the PF record and the PAN card. A strong link."],
  ["fatherName", "His father", "The same on three papers. A weaker link, because other men can share it."],
];

const shown = (field: keyof PaperFields, value: string | null) =>
  value && (field === "accountNumber" || field === "pan") ? mask(value) : value;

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
    <main id="main" className="wide">
      <section className={styles.hero}>
        <div className="inner">
          <h1>
            One man. <span>Four spellings.</span>
          </h1>
          <ul className={styles.names} aria-label="His name on four papers">
            {papers.map(({ kind, fields }) => (
              <li key={kind} data-kind={kind}>
                <b>
                  <PersonName name={fields.name!} reference={reference} />
                </b>
                <small>{PAPER_LABELS[kind]}</small>
                {kind === "death_certificate" && <Rays className={styles.rays} />}
              </li>
            ))}
          </ul>
          <div className={styles.pitch}>
            <p>
              After someone dies, one wrong letter can hold up the family&rsquo;s bank or PF claim. Kadi shows what to
              fix first, where to go and what to take.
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
        </div>
        <Run />
      </section>

      <section className={styles.chair}>
        <EmptyChair className={styles.drawing} />
        <h2>
          On 4 October, he died.
          <br />
          His tea was still warm.
        </h2>
        <p>Rajesh Kumar Rao and his family are made up. What happens next is not rare.</p>
        <Run flip />
      </section>

      <section className={styles.pile}>
        <h2>Then came the papers.</h2>
        <div className={styles.papers}>
          {papers.map((paper) => (
            <div key={paper.kind} data-kind={paper.kind}>
              <PaperSheet kind={paper.kind} paper={paper} against={reference} />
            </div>
          ))}
        </div>
        <p>Every office wants to see the same name. No two of his papers have it.</p>
      </section>

      <section className={styles.stuck}>
        <div className={styles.counter}>
          <h2 aria-label="Rajesh or Rajash?">
            <span aria-hidden="true">Raj</span>
            <span aria-hidden="true" className={styles.swap}>
              <i>e</i>
              <i>a</i>
            </span>
            <span aria-hidden="true">sh</span>
          </h2>
          <div className={styles.scene}>
            <Counter className={styles.drawing} />
            <ul aria-label="What the counter says">
              <li>Name does not match.</li>
              <li>Get it corrected first.</li>
              <li>Come tomorrow.</li>
            </ul>
          </div>
          <p>She has the right man. She has the wrong letter. The claim can stop here.</p>
        </div>
        <Run />
      </section>

      <section className={styles.holds}>
        <div className="inner">
          <h2>But look under the name.</h2>
          <p className={styles.lead}>Other details on the same papers still join up.</p>
          <table>
            <thead>
              <tr>
                {ORDER.map((kind) => (
                  <th key={kind} scope="col">
                    {PAPER_LABELS[kind]}
                  </th>
                ))}
              </tr>
            </thead>
            {DETAILS.map(([field, title, meaning]) => (
              <tbody key={field}>
                <tr>
                  <th colSpan={4} scope="rowgroup">
                    <strong>{title}</strong> {meaning}
                  </th>
                </tr>
                <tr>
                  {papers.map(({ kind, fields }, index) => {
                    const value = fields[field];
                    const same = (other: number) => Boolean(value) && papers[other]?.fields[field] === value;
                    const strength = (link: number) =>
                      field === "fatherName" ? "weak" : raoResult.chain[link]?.strength;
                    return (
                      <td
                        key={kind}
                        data-empty={!value || undefined}
                        data-before={same(index - 1) ? strength(index - 1) : undefined}
                        data-after={same(index + 1) ? strength(index) : undefined}
                      >
                        {field === "name" ? (
                          <PersonName name={value!} reference={reference} />
                        ) : (
                          (shown(field, value) ?? <span className="visually-hidden">Not on this paper</span>)
                        )}
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            ))}
          </table>
        </div>
      </section>

      <section className={styles.word}>
        <div className="inner">
          <div className={styles.logo}>
            <Logo />
          </div>
          <div>
            <h2>
              Kadi, <span lang="hi">कड़ी</span>, means link.
            </h2>
            <p className={styles.lead}>
              In Hindi, one line along the top joins separate letters into a word. Kadi looks for the line that joins
              separate papers into one person.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.steps}>
        <div className="inner">
          <h2>Then, one office at a time.</h2>
          <ol>
            {raoResult.fixes.map((fix) => (
              <li key={fix.order}>
                <h3>{fix.title}</h3>
                <p>{fix.office}</p>
              </li>
            ))}
          </ol>
          <Link href="/sample" className="button secondary">
            Walk through the Rao family&rsquo;s papers
          </Link>
        </div>
      </section>

      <section className={styles.questions}>
        <div className="inner">
          <h2>Before you start</h2>
          <div>
            {QUESTIONS.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.close}>
        <Run flip />
        <WalkHome className={styles.drawing} />
        <h2>He was one person. Let&rsquo;s help you show it.</h2>
        <Link href="/start" className="button secondary">
          Start with the papers you have
        </Link>
      </section>
    </main>
  );
}
