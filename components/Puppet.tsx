import type { ReactNode } from "react";
import styles from "./Tale.module.css";

/*
 * Jointed figures after South Indian leather puppets (tholu bommalata): dark shapes
 * with small holes that let the lamp through. Each part is drawn hanging from its own joint at 0 0.
 */

type Bend = [upper: number, lower: number];

interface Props {
  who: "him" | "her" | "child" | "clerk";
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  /** Degrees. Forward is positive. */
  lean?: number;
  nod?: number;
  near?: Bend;
  far?: Bend;
  pose?: "stand" | "chair" | "floor" | "behind";
  /** What the far hand holds, drawn with the palm at 0 0. */
  holds?: ReactNode;
}

const UPPER = "M-7 0C-10 16-8 34-5 47C-3 53 4 53 6 47C9 33 10 16 7 0C5-8-5-8-7 0Z";
const LOWER =
  "M-5 0C-7 14-5 27-4 36C-9 43-9 51-5 58C-5 64-3 70 0 75C1 70 1 65 2 60C4 66 7 69 10 70C9 64 7 58 7 53C10 55 13 55 15 53C11 49 8 42 5 36C6 25 7 13 5 0C4-7-4-7-5 0Z";
const LEG = "M-9 0C-11 22-8 46-6 62C-6 68-5 72-5 76C8 74 20 78 31 82C31 86 29 87 25 87L-9 87C-13 76-14 66-13 56C-17 36-17 16-14 0Z";

function Arm({ bend: [upper, lower], who, className }: { bend: Bend; who: Props["who"]; className?: string }) {
  const sari = who === "her" || who === "child";
  return (
    <g transform={`rotate(${-upper})`} className={className}>
      <path d={UPPER} />
      {sari ? (
        <path className={styles.dots} d="M-8 20C-3 23 4 23 9 20" />
      ) : (
        <path d="M-9-2C-15 18-13 34-10 44L10 44C13 32 14 16 9-2Z" />
      )}
      <g transform={`translate(0 47) rotate(${-lower})`}>
        <path d={LOWER} />
        {sari ? (
          <path className={styles.cut} d="M-5 28H5M-5 32H5" />
        ) : (
          <path d="M-7-2C-10 10-9 20-8 27L9 27C10 18 9 8 7-2Z" />
        )}
        <circle className={styles.hole} r="2" />
      </g>
    </g>
  );
}

function Head({ who }: { who: Props["who"] }) {
  const old = who === "him" || who === "clerk";
  return (
    <>
      <path d="M-9 8L-9-12C-17-20-22-31-21-43C-20-64-4-76 13-74C25-72 31-64 32-55L32-49C35-45 39-40 44-34C45-31 40-30 36-30C39-28 40-26 37-24L35-23C38-21 38-18 34-17C35-12 31-8 25-8C20-7 15-9 11-12L12 8Z" />
      {/* A long almond eye, open to the light */}
      <path className={styles.hole} d="M10-46C15-53 24-53 30-47C24-42 16-42 10-46Z" />
      <circle cx="22" cy="-47.5" r="2.7" />
      <path className={styles.cut} d="M11-56C17-61 25-61 30-57" />
      {who === "her" && (
        <>
          <path d="M31-68C20-86-16-88-29-62C-40-38-34 6-46 74C-34 88-16 82-6 54C2 30 6 10 2-4C-6-18-4-34 6-48C13-58 24-64 31-68Z" />
          <path className={styles.dots} d="M27-68C12-62-4-44-6-26C-7-12 0-2-1 12C-4 34-12 56-24 72" />
          <path className={styles.dots} d="M-14-64C-26-46-24-20-26 6C-28 28-32 46-36 62" />
        </>
      )}
      {who === "child" && (
        <>
          <path d="M-16-58C-34-54-36-38-28-22C-22-6-34 8-30 30C-24 40-18 34-19 24C-20 8-10-4-14-24Z" />
          <path className={styles.cut} d="M22-72C8-66 0-54-4-34M-33 22L-19 20M-30-16L-17-20" />
          <circle className={styles.hole} cx="-1" cy="-25" r="3" />
        </>
      )}
      {old && (
        <>
          <path className={styles.cut} d="M27-68C16-64 6-58 3-44C2-38-2-34-10-32" />
          <path className={styles.cut} d="M-4-42C-10-48-14-38-7-33" />
          <path className={styles.cut} d="M38-29C32-33 25-31 19-24M36-27C31-30 26-28 22-23" />
        </>
      )}
      {who === "clerk" && (
        <>
          <path d="M-24-52C-26-84 4-92 28-76L31-60C12-68-6-64-24-52Z" />
          <path className={styles.dots} d="M-20-60C-6-72 12-74 28-67" />
          <circle className={styles.cut} cx="22" cy="-46" r="11" />
          <path className={styles.cut} d="M11-46L-6-42" />
        </>
      )}
    </>
  );
}

const Torso = ({ who }: { who: Props["who"] }) =>
  who === "her" || who === "child" ? (
    <>
      <path d="M-16 6C-21-24-20-62-14-84C-6-95 10-95 16-84C23-68 22-54 17-42C13-24 16-10 18 6Z" />
      <path className={styles.dots} d="M14-80C4-58-8-32-14-4" />
      <path className={styles.cut} d="M-10-86C-2-78 6-78 13-86" />
    </>
  ) : (
    <>
      <path d="M-18 10C-22-26-21-64-16-84C-8-96 12-96 18-84C25-62 23-26 20 10Z" />
      <path className={styles.dots} d="M10-84C13-62 14-36 12 4" />
      <path className={styles.cut} d="M-10-88C-2-80 8-80 15-88" />
    </>
  );

function Lower({ who, pose }: { who: Props["who"]; pose: Props["pose"] }) {
  if (pose === "behind") return null;
  if (pose === "floor")
    return (
      <>
        <path d="M-17-6C-40 4-54 30-50 48L92 48C98 40 88 30 72 25C52 20 32 8 18-6Z" />
        <path className={styles.dots} d="M-44 41C0 39 48 40 88 42" />
        <path className={styles.leaves} d="M-14 8C-26 16-34 24-38 33M4 6C2 16-6 26-8 34M20 10C28 20 38 28 44 34" />
      </>
    );
  if (pose === "chair")
    return (
      <>
        <g transform="translate(66 -2) rotate(4)">
          <path d={LEG} />
        </g>
        <path d="M-22 6C-24-14 10-20 40-18C62-18 82-14 86 0C88 24 84 40 82 52C74 56 62 56 54 52C56 38 54 26 50 20C24 22-14 22-22 6Z" />
        <path className={styles.dots} d="M56 46C64 49 74 49 81 46" />
        <path className={styles.leaves} d="M6 6C26 2 48 0 66 4C72 14 72 26 70 38" />
        <g transform="translate(74 -2) rotate(-7)">
          <path d="M-6 50C-6 60-6 70-5 76C8 74 20 78 31 82C31 86 29 87 25 87L-10 87C-14 76-14 62-14 50Z" />
        </g>
      </>
    );
  if (who === "her" || who === "child")
    return (
      <>
        <path d="M12 142C28 142 46 148 60 155L10 156Z" />
        <path d="M-36 140C-22 142-8 148 2 155L-40 156Z" />
        <path d="M-17-4C-26 40-44 98-54 146C-24 156 26 156 52 147C42 98 28 42 18-4Z" />
        <path className={styles.dots} d="M-50 137C-22 146 24 146 48 138" />
        <path className={styles.cut} d="M-48 128C-22 136 22 136 45 129" />
        <path className={styles.leaves} d="M-10 12C-16 48-28 88-37 116M2 14C0 50-4 88-8 120M12 14C18 50 26 86 33 116" />
      </>
    );
  return (
    <>
      <g transform="translate(-6 68) rotate(9)">
        <path d={LEG} />
      </g>
      <g transform="translate(10 68) rotate(-9)">
        <path d={LEG} />
      </g>
      <path d="M-18-4C-24 30-29 60-31 88C-12 95 16 95 33 88C31 60 28 30 20-4Z" />
      <path className={styles.dots} d="M-27 80C-10 86 14 86 29 80" />
      <path className={styles.leaves} d="M-10 14C-13 34-16 52-18 68M14 14C17 34 20 52 21 68" />
    </>
  );
}

export function Puppet({
  who, x, y, scale = 1, flip = false, lean = 0, nod = 0, near = [8, 12], far = [18, 20], pose = "stand", holds,
}: Props) {
  const [upper, both] = [far[0], far[0] + far[1]].map((degrees) => (degrees * Math.PI) / 180);
  const palm = [8 + 47 * Math.sin(upper) + 56 * Math.sin(both), -80 + 47 * Math.cos(upper) + 56 * Math.cos(both)];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`} className={styles.puppet}>
      <Lower who={who} pose={pose} />
      <g transform={`rotate(${lean})`}>
        <g transform="translate(8 -80)">
          <Arm bend={far} who={who} />
        </g>
        {holds && <g transform={`translate(${palm.map(Math.round).join(" ")})`}>{holds}</g>}
        <Torso who={who} />
        <g transform={`translate(2 -90) rotate(${nod})`}>
          <g className={styles.nod}>
            <Head who={who} />
          </g>
        </g>
        <g transform="translate(-1 -78)">
          <Arm bend={near} who={who} className={styles.near} />
        </g>
      </g>
    </g>
  );
}
