"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode, type TouchEvent } from "react";
import { useT } from "./Language";
import styles from "./Story.module.css";

interface Props {
  /** Stays above the scenes on a phone. On a wide screen it belongs to the first scene. */
  above: ReactNode;
  chapters: { name: string; words: ReactNode; picture: ReactNode }[];
  /** Where the story hands over to the rest of the page. */
  next: { href: string; label: string };
}

/** Long enough to read each scene slowly. The first one says the most. */
const stay = (index: number) => (index === 0 ? 8000 : 6500);

/**
 * The story tells itself once per visit, each scene melting into the next in the same place.
 * It waits until the picture is on screen, and stops as soon as someone takes over.
 * Without scripts it is a plain row of scenes to swipe.
 */
export function Story({ above, chapters, next }: Props) {
  const t = useT();
  const world = useRef<HTMLDivElement>(null);
  const touch = useRef({ x: 0, y: 0 });
  const [here, setHere] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [seen, setSeen] = useState(false);
  const [onLink, setOnLink] = useState(false);
  const end = chapters.length - 1;

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const watch = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.6 });
    watch.observe(world.current!.querySelector("svg")!);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !seen || onLink) return;
    if (here === end) return setPlaying(false);
    const timer = setTimeout(() => setHere(here + 1), stay(here));
    return () => clearTimeout(timer);
  }, [playing, seen, onLink, here, end]);

  const go = (index: number) => {
    setPlaying(false);
    setHere(Math.min(Math.max(index, 0), end));
  };

  const play = () => {
    if (here === end) setHere(0);
    setPlaying(true);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    go(here + step);
  };

  const onTouchStart = ({ touches }: TouchEvent) => {
    const finger = touches[0];
    touch.current = { x: finger.clientX, y: finger.clientY };
  };

  const onTouchEnd = ({ changedTouches }: TouchEvent) => {
    const finger = changedTouches[0];
    const across = finger.clientX - touch.current.x;
    const down = finger.clientY - touch.current.y;
    if (Math.abs(across) > 50 && Math.abs(across) > 2 * Math.abs(down)) go(here - Math.sign(across));
  };

  return (
    <section className={styles.story} aria-label={t("The story of one name")} onKeyDown={onKeyDown}>
      <div className={styles.above} data-away={here > 0 || undefined}>
        {above}
      </div>
      <div
        ref={world}
        className={styles.world}
        data-story
        role="group"
        aria-label={t("Five scenes")}
        aria-live={playing ? "off" : "polite"}
        onFocus={() => setPlaying(false)}
        onPointerOver={(event) => setOnLink(!!(event.target as Element).closest("a"))}
        onPointerLeave={() => setOnLink(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {chapters.map(({ name, words, picture }, index) => (
          <div key={name} className={styles.scene} data-here={index === here || undefined}>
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
          {playing ? (
            <button type="button" className="button light" onClick={() => setPlaying(false)}>
              {t("Pause")}
            </button>
          ) : (
            <button type="button" className="button light" onClick={play}>
              {here === end ? t("Play again") : t("Play the story")}
            </button>
          )}
          {here === end && (
            <a href={next.href} className="button gold">
              {next.label}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
