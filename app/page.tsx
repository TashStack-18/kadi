import Link from "next/link";
import { PaperSheet } from "@/components/PaperSheet";
import { PersonName } from "@/components/PersonName";
import { Thread } from "@/components/Thread";
import { raoPapers } from "@/lib/sample/rao";
import styles from "./home.module.css";

const reference = raoPapers.find((p) => p.kind === "pan")?.fields.name ?? null;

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
    "You black it out on your own phone or computer, before anything leaves it. Kadi never asks for an OTP, a password or money.",
  ],
  [
    "Will my claim be approved?",
    "We cannot promise that. We point out likely problems, and steps vary by state and institution. If there is a dispute, speak to a lawyer. This is guidance, not legal advice.",
  ],
];

export default function Home() {
  return (
    <main className="wide">
      <div className={styles.hero}>
        <div className={`inner ${styles.heroInner}`}>
          <div>
            <h1>When the names don&rsquo;t match, start here.</h1>
            <p className={styles.lead}>
              After someone dies, one small spelling difference can hold up the family&rsquo;s bank or PF claim. Kadi
              shows you what to fix first, where to go and what to take.
            </p>
            <div className={styles.actions}>
              <Link href="/sample" className="button">
                See an example family
              </Link>
              <Link href="/start" className="button secondary">
                Use our own papers
              </Link>
            </div>
          </div>

          <figure className={styles.table}>
            <div className={styles.papers}>
              {raoPapers.map((paper) => (
                <div key={paper.kind} className={styles[paper.kind]}>
                  <PaperSheet kind={paper.kind} paper={paper} against={reference} />
                </div>
              ))}
              <svg className={`${styles.thread} ${styles.tall}`} viewBox="0 0 100 184" aria-hidden="true">
                <path pathLength="1" d="M78 27.5 C97 28 104 55 97.6 73.5" />
                <path pathLength="1" d="M22 80 C2 80 -4 106 1.8 124.5" />
                <path pathLength="1" className={styles.loose} d="M78 131 C99 131 104 155 97.6 173" />
              </svg>
              <svg className={`${styles.thread} ${styles.square}`} viewBox="0 0 100 82" aria-hidden="true">
                <path pathLength="1" d="M46 20.5 C50.5 22.5 48.5 14 52.5 17" />
                <path pathLength="1" d="M97 23.5 C104 30 99 40 84 41 C66 42 51 40 50.8 53 C50.5 61 51 68 47 68.5" />
                <path pathLength="1" className={styles.loose} d="M46.5 73 C51 76 52 66.5 56.5 67.3" />
              </svg>
            </div>
            <figcaption>
              One man, four spellings. <mark>Yellow</mark> marks what differs from the PAN card. This family is
              fictional.
            </figcaption>
          </figure>
        </div>
      </div>

      <section aria-labelledby="how-heading" className={`inner ${styles.how}`}>
        <h2 id="how-heading">Three steps, one clear answer</h2>
        <ol>
          <li>
            <div className={styles.picture} aria-hidden="true">
              <div className={styles.photo}>
                <i />
                <i />
                <b />
                <i />
              </div>
              <Thread strength="strong" />
            </div>
            <h3>Add photos of the papers</h3>
            <p>Cover any Aadhaar number in black first. You do it on your own screen.</p>
          </li>
          <li>
            <div className={styles.picture} aria-hidden="true">
              <p className={styles.compare}>
                <span>Rajesh</span>
                <span>
                  <PersonName name="Rajash" reference="Rajesh" />
                </span>
              </p>
              <Thread strength="strong" />
            </div>
            <h3>See what differs, and what matches</h3>
            <p>A shared account or PAN number helps show that it is one person.</p>
          </li>
          <li>
            <div className={styles.picture} aria-hidden="true">
              <ul className={styles.checks}>
                <li data-done>1</li>
                <li>2</li>
                <li>3</li>
              </ul>
            </div>
            <h3>Follow the steps in order</h3>
            <p>Which office, what to take, and the rule behind it. Tick each one off.</p>
          </li>
        </ol>
      </section>

      <section aria-labelledby="questions-heading" className={styles.questions}>
        <div className="inner">
          <h2 id="questions-heading">Good to know before you start</h2>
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
    </main>
  );
}
