import type { CSSProperties, ReactNode } from "react";
import styles from "./Doodle.module.css";

interface Props {
  viewBox: string;
  /** Pen strokes, in the order a hand would draw them. */
  strokes: string[];
  /** Loose patches of colour under the lines. */
  children?: ReactNode;
  className?: string;
}

/** A ballpoint drawing that draws itself as it scrolls into view. It stands still for people who ask for less motion. */
export function Doodle({ viewBox, strokes, children, className = "" }: Props) {
  return (
    <svg className={`${styles.doodle} ${className}`} viewBox={viewBox} aria-hidden="true">
      <filter id="shaky" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="4" />
        <feDisplacementMap in="SourceGraphic" scale="9" />
      </filter>
      {children}
      <g filter="url(#shaky)">
        {strokes.map((d, index) => (
          <path
            key={index}
            d={d}
            pathLength="1"
            style={
              {
                "--from": `${8 + (index / strokes.length) * 30}%`,
                "--to": `${22 + ((index + 1) / strokes.length) * 30}%`,
              } as CSSProperties
            }
          />
        ))}
      </g>
    </svg>
  );
}

const at = (x: number, y: number, r: number, squash = 1) =>
  `M${x - r} ${y} C${x - r} ${y - r * 1.35 * squash} ${x + r} ${y - r * 1.35 * squash} ${x + r} ${y} S${x - r} ${y + r * 1.4 * squash} ${x - r + 2} ${y - 3}`;

/** The chair he sat in, with his shawl, his glasses, his tea and his slippers. */
export function EmptyChair({ className }: { className?: string }) {
  return (
    <Doodle
      className={className}
      viewBox="0 0 600 500"
      strokes={[
        "M300 0 C304 34 262 40 230 44 C196 49 188 70 192 104 L198 270",
        "M192 78 C240 62 330 62 378 76 L372 266",
        "M194 124 C250 112 320 112 376 122 M196 226 C250 218 320 218 373 224",
        "M182 272 C250 262 330 262 388 266 L438 326 C370 334 290 336 222 334 Z",
        "M224 335 L218 452 M436 328 L444 446 M186 276 L180 398 M386 334 L390 404",
        "M238 68 C230 120 246 176 234 238 C258 252 300 248 326 240 C316 180 330 120 322 66",
        "M236 224 l-3 28 M252 230 l-2 28 M270 232 l0 28 M288 232 l1 28 M306 230 l3 27 M320 228 l4 26",
        `${at(284, 300, 17, 0.7)} ${at(330, 299, 17, 0.7)} M301 298 C306 292 310 292 313 297 M267 297 L252 288 M347 296 L360 285`,
        "M476 330 C500 322 548 322 568 330 C548 340 500 340 476 330 M484 336 L476 450 M560 336 L570 448 M522 338 L523 452",
        "M498 276 L504 324 C516 330 532 330 540 323 L546 275 C530 268 512 268 498 276 C512 284 532 284 546 275",
        "M512 256 C502 240 524 230 512 212 M532 254 C522 238 544 226 532 206",
        "M74 456 C70 430 88 414 104 422 C120 432 116 470 98 478 C84 482 76 472 74 456 M78 446 C90 436 100 436 114 444 M134 462 C130 436 148 420 164 428 C180 438 176 474 158 482 C144 486 136 478 134 462 M138 452 C150 442 160 442 174 450",
        "M20 492 C120 484 230 488 300 500",
      ]}
    >
      <path className={styles.sky} d="M226 60 L334 54 L340 246 L222 256 Z" />
      <path className={styles.marigold} d="M494 282 L550 278 L544 330 L506 334 Z" />
    </Doodle>
  );
}

/** Rays that burst from the one wrong letter. */
export function Rays({ className }: { className?: string }) {
  return (
    <Doodle
      className={className}
      viewBox="0 0 200 200"
      strokes={[
        "M44 116 L8 132 M56 138 L28 166",
        "M76 152 L64 190 M102 154 L104 196",
        "M126 148 L142 186 M144 134 L172 158",
      ]}
    />
  );
}

const woman = (x: number, y: number, mouth = "M-4 14 C2 11 6 11 11 14") =>
  [
    "M-24 0 C-26 -34 26 -36 26 -2 C26 32 -22 34 -24 0",
    "M-25 -6 C-14 -20 10 -24 25 -8 M-22 -14 C-48 -30 -56 2 -28 6",
    "M-9 -1 l1 4 M10 -2 l1 4",
    mouth,
    "M-12 26 C-30 70 -40 118 -48 160 C-20 170 22 170 48 158 C40 112 28 66 13 26",
    "M-14 30 C6 58 26 96 34 164 M-10 28 C-34 60 -52 96 -70 110",
    "M-18 166 L-22 212 L-42 216 M18 166 L26 210 L46 212",
  ].map((d) => shift(d, x, y));

/** Moves a drawing without a transform, so every stroke keeps one pen width. */
function shift(d: string, x: number, y: number): string {
  let command = "";
  return d.replace(/[A-Za-z][^A-Za-z]*/g, (part) => {
    command = part[0];
    if (command === command.toLowerCase()) return part;
    let index = 0;
    return part.replace(/-?\d+(\.\d+)?/g, (n) => String(Number(n) + (index++ % 2 ? y : x)));
  });
}

const tangle = Array.from({ length: 260 }, (_, i) => {
  const t = i / 259;
  const reach = Math.sin(Math.PI * t) ** 0.35;
  const x = 300 + reach * (150 * Math.sin(t * 61) + 70 * Math.sin(t * 143 + 1) + 30 * Math.sin(t * 29));
  const y = 10 + 250 * t + reach * (78 * Math.cos(t * 53) + 40 * Math.sin(t * 117));
  return `${i ? "L" : "M"}${x.toFixed(0)} ${Math.max(0, y).toFixed(0)}`;
}).join(" ");

/** The line knots itself above her head at the counter. */
export function Counter({ className }: { className?: string }) {
  return (
    <Doodle
      className={className}
      viewBox="0 0 600 580"
      strokes={[
        tangle,
        ...woman(196, 330),
        "M212 366 C240 392 262 402 292 398",
        "M284 356 L338 350 L344 402 L290 408 Z M296 370 L330 366 M298 382 L326 379",
        "M330 440 C400 432 500 432 580 436 L582 560 M330 440 L334 562",
        "M372 434 L370 268 C430 258 510 258 560 266 L562 434",
        "M438 330 C436 294 494 292 496 330 C496 366 440 366 438 330 M456 326 l1 4 M476 325 l1 4 M456 346 C464 342 470 342 478 346",
        "M448 362 C424 372 412 396 408 434 M488 360 C512 372 522 398 526 434",
        "M10 566 C140 556 260 560 300 580",
      ]}
    >
      <path className={styles.white} d="M282 354 L344 346 L350 400 L288 410 Z" />
      <path className={styles.marigold} d="M336 446 L588 438 L584 566 L340 560 Z" />
      <path className={styles.sky} d="M366 262 L568 256 L562 430 L374 438 Z" />
    </Doodle>
  );
}

/** She walks home holding the line, with the papers tied together. */
export function WalkHome({ className }: { className?: string }) {
  return (
    <Doodle
      className={className}
      viewBox="0 0 600 420"
      strokes={[
        "M300 0 C296 60 120 40 110 120 C104 190 200 200 238 176 C256 164 260 190 268 208",
        ...woman(330, 150, "M-5 12 C1 15 7 15 12 11"),
        "M318 186 C296 204 280 210 268 208",
        "M344 188 C368 210 384 214 402 206",
        "M384 160 L452 152 L460 220 L392 230 Z M396 172 L442 166 M397 182 L430 178",
        "M390 154 L386 142 L458 136 L464 208 M396 140 L394 128 L468 124 L474 196",
        "M378 204 C410 196 440 194 468 192",
        "M40 372 C180 360 420 364 570 370",
      ]}
    >
      <path className={styles.marigold} d="M382 144 L468 122 L476 196 L392 234 Z" />
    </Doodle>
  );
}

/** Carries the line from one part of the story to the next. */
export function Run({ flip = false }: { flip?: boolean }) {
  const d = flip
    ? "M300 0 C300 60 470 20 480 80 C486 130 400 130 410 80 C420 30 300 90 300 170"
    : "M300 0 C300 50 120 30 116 90 C114 140 206 134 196 86 C188 40 300 100 300 170";
  return <Doodle className={styles.run} viewBox="0 0 600 170" strokes={[d]} />;
}
