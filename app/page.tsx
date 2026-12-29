import Link from "next/link";
import { Logo } from "@/components/Logo";
import { PersonName } from "@/components/PersonName";
import { ProofChain } from "@/components/ProofChain";
import { EmptyChair, GoingHome, HisEvening, LongRoad, Office, TheCounter, TheLamp } from "@/components/Tale";
import { language, pageMetadata } from "@/lib/i18n/server";
import { pathIn } from "@/lib/i18n/translate";
import { raoPapers } from "@/lib/sample/rao";
import { raoResult } from "@/lib/sample/rao-result";
import { PAPER_LABELS, type PaperKind } from "@/lib/types";
import styles from "./home.module.css";

export const generateMetadata = () => pageMetadata("/");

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

export default async function Home() {
  const { lang, t } = await language();
  return (
    <main id="main" className={`wide ${styles.tale}`}>
      <section className={styles.hero}>
        <ul className={styles.names} aria-label={t("His name on four papers")}>
          {papers.map(({ kind, fields }) => (
            <li key={kind} data-kind={kind}>
              <b>
                <PersonName name={fields.name!} reference={reference} />
              </b>
              <small>{t(PAPER_LABELS[kind])}</small>
            </li>
          ))}
        </ul>
        <div className={styles.told}>
          <h1>{t("There was a man whose name was written four ways.")}</h1>
          <p>
            {t(
              "After someone dies, one wrong letter can hold up the family’s bank or PF claim. Kadi shows what to fix first, where to go and what to take.",
            )}
          </p>
          <div className={styles.actions}>
            <Link href={pathIn(lang, "/start")} className="button">
              {t("Use our own papers")}
            </Link>
            <Link href={pathIn(lang, "/sample")} className="button secondary">
              {t("See an example family")}
            </Link>
          </div>
        </div>
        <HisEvening />
      </section>

      <section className={styles.act} data-text="right">
        <div className={styles.told}>
          <h2>
            {t("On 4 October, he died.")}
            <br />
            {t("His tea was still warm.")}
          </h2>
          <p>{t("Rajesh Kumar Rao and his family are made up. What happens next is not rare.")}</p>
        </div>
        <EmptyChair />
      </section>

      <section className={styles.act} data-text="sky">
        <div className={styles.told}>
          <h2>{t("She took his papers from office to office.")}</h2>
          <p>{t("Each one wanted to see the same name. No two of his papers had it.")}</p>
        </div>
        <LongRoad />
      </section>

      <section className={styles.act} data-text="left">
        <div className={styles.told}>
          <h2>{t("“This one says Rajash. Not Rajesh.”")}</h2>
          <p>{t("She had the right man. She had the wrong letter. The claim can stop here.")}</p>
        </div>
        <TheCounter />
      </section>

      <section className={styles.act} data-text="low">
        <div className={styles.told}>
          <h2>{t("That night, she looked under the name.")}</h2>
          <p>{t("Other details on the same papers still matched.")}</p>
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
            {lang === "hi" ? (
              "कड़ी का मतलब है जोड़।"
            ) : (
              <>
                Kadi, <span lang="hi">कड़ी</span>, means link.
              </>
            )}
          </h2>
          <p>
            {t(
              "In Hindi, one line along the top joins separate letters into a word. Kadi looks for the line that joins separate papers into one person.",
            )}
          </p>
        </div>
      </section>

      <section className={`inner ${styles.part}`}>
        <h2>{t("Then, one office at a time.")}</h2>
        <ol className={styles.offices}>
          {raoResult.fixes.map((fix, index) => (
            <li key={fix.order}>
              <Office step={index} />
              <h3>{t(fix.title)}</h3>
              <p>{t(fix.office)}</p>
            </li>
          ))}
        </ol>
        <Link href={pathIn(lang, "/sample")} className="button secondary">
          {t("Walk through the Rao family’s papers")}
        </Link>
      </section>

      <section className={`inner ${styles.part} ${styles.questions}`}>
        <h2>{t("Before you start")}</h2>
        <div>
          {QUESTIONS.map(([question, answer]) => (
            <details key={question}>
              <summary>{t(question)}</summary>
              <p>{t(answer)}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.close}>
        <div className={styles.told}>
          <h2>{t("He was one person. Let’s help you show it.")}</h2>
          <Link href={pathIn(lang, "/start")} className="button">
            {t("Start with the papers you have")}
          </Link>
        </div>
        <GoingHome />
      </section>
    </main>
  );
}
