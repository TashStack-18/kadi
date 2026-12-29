"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useT } from "./Language";
import styles from "./Story.module.css";

interface Props {
  /** Stays above the scenes on a phone. On a wide screen it belongs to the first scene. */
  above: ReactNode;
  chapters: { name: string; words: ReactNode; picture: ReactNode }[];
  /** Where the story hands over to the rest of the page. */
  next: { href: string; label: string };
}

/**
 * One long world on one screen. It moves sideways only when someone asks it to:
 * by a named chapter, Next, a swipe or the arrow keys. Normal scrolling is never taken over.
 */
export function Story({ above, chapters, next }: Props) {
  const t = useT();
  const world = useRef<HTMLDivElement>(null);
  const [here, setHere] = useState(0);
  const last = here === chapters.length - 1;

  const go = (index: number) => {
    const { current } = world;
    if (!current || index < 0 || index >= chapters.length) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    current.scrollTo({ left: index * current.clientWidth, behavior: still ? "instant" : "smooth" });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    go(here + step);
  };

  return (
    <section className={styles.story} aria-label={t("The story of one name")} onKeyDown={onKeyDown}>
      <div className={styles.above} data-away={here > 0 || undefined}>
        {above}
      </div>
      <div
        ref={world}
        className={styles.world}
        role="group"
        aria-label={t("Five scenes, side by side")}
        tabIndex={0}
        onScroll={({ currentTarget: at }) => setHere(Math.round(at.scrollLeft / at.clientWidth))}
      >
        {chapters.map(({ name, words, picture }) => (
          <div key={name} className={styles.scene}>
            <div className={styles.words}>{words}</div>
            {picture}
          </div>
        ))}
      </div>
      <div className={styles.ground}>
        <ol className={styles.knots}>
          {chapters.map(({ name }, index) => (
            <li key={name}>
              <button type="button" aria-current={index === here ? "step" : undefined} onClick={() => go(index)}>
                <span>{name}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className={styles.turn}>
          <button type="button" className="button light" disabled={here === 0} onClick={() => go(here - 1)}>
            {t("Back")}
          </button>
          {last ? (
            <a href={next.href} className="button gold">
              {next.label}
            </a>
          ) : (
            <button type="button" className="button gold" onClick={() => go(here + 1)}>
              {t("Next")}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
