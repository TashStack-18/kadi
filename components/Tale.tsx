import type { ReactNode } from "react";
import { Puppet } from "./Puppet";
import styles from "./Tale.module.css";

/**
 * One lit stage. The middle 520 units always show, so a phone can crop the sides.
 * A `joined` scene has room for words on its left, and its ground and thread
 * meet its neighbours at the edges (y = 497 and 478), so the story is one world.
 */
function Scene({ children, joined = false }: { children: ReactNode; joined?: boolean }) {
  return (
    <svg className={styles.scene} viewBox={joined ? "-200 0 1500 560" : "0 0 1200 560"} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <radialGradient id="lamplight" cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="var(--flame-soft)" />
        <stop offset="0.45" stopColor="var(--glow)" />
        <stop offset="1" stopColor="var(--glow)" stopOpacity="0" />
      </radialGradient>
      {/* Lamplight stops at the ground, so it never shows as an edge below. */}
      <clipPath id="above">
        <path d="M-600-600H1800V500H-600Z" />
      </clipPath>
      {children}
      <path
        d={
          joined
            ? "M-201 497C100 492 300 500 560 496C860 492 1080 500 1301 497V570H-201Z"
            : "M-400 500C-100 494 200 499 520 496C820 493 1200 501 1600 495L1600 512C1200 548 800 536 560 542C300 548 0 530-400 514Z"
        }
      />
    </svg>
  );
}

const Paper = ({ x, y, turn = 0, size = 1 }: { x: number; y: number; turn?: number; size?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
    <path className={styles.paper} d="M-26-34L20-36L28-26L27 35L-25 34Z" />
    <path className={styles.words} d="M-16-20H10M-16-7H17M-16 5H13M-16 17H4" />
  </g>
);

const Bundle = () => (
  <>
    <Paper x={10} y={-22} turn={82} size={0.95} />
    <Paper x={8} y={-10} turn={92} size={1.02} />
    <Paper x={11} y={0} turn={87} />
    <path className={styles.thread} d="M8-50C6-34 6-14 9 24M-26-16C-6-12 20-13 44-17M8-14L2-6M9-14L16-7" />
  </>
);

/** A cane chair seen from the side, in the same space as a seated puppet. */
const Chair = () => (
  <>
    <path d="M-62-128C-52-140-38-132-36-120C-30-84-28-40-24 14L60 16C66 16 68 28 60 30L-22 30L-28 88L-40 88L-36 20C-46-30-48-80-56-114C-60-116-64-122-62-128Z" />
    <path d="M44 24L56 24L52 88L41 88Z" />
    <path d="M-40-34C-10-42 24-42 50-36C60-34 60-24 50-25C20-30-10-30-36-24Z" />
    <path d="M40-30L49-30L52 18L42 18Z" />
    <path className={styles.dots} d="M-45-118C-39-80-37-44-33-6" />
    <path className={styles.leaves} d="M-16 23H50" />
  </>
);

const Table = () => (
  <>
    <path d="M-44 0C-20-6 20-6 44 0C46 8 40 10 34 9L-34 9C-40 10-46 8-44 0Z" />
    <path d="M-6 6L6 6C4 40 6 60 10 74C22 78 30 84 34 92L-34 92C-30 84-22 78-10 74C-6 60-4 40-6 6Z" />
    <path className={styles.dots} d="M-30 5H32" />
    <path d="M-16-32L14-32C14-18 10-8 4-4L-6-4C-12-8-16-18-16-32ZM13-28C26-30 26-12 8-12L10-16C20-16 20-25 13-24Z" />
    <path className={styles.leaves} d="M-9-24H8" />
    <path className={`${styles.steam}`} d="M-6-42C-14-54 4-62-4-76M6-42C-2-54 14-64 6-80" />
  </>
);

/** The room where he sat: an arched window, far away and pale. */
const Room = () => (
  <>
    <path className={styles.far} d="M420 498V210C420 120 500 80 590 44C680 80 760 120 760 210V498Z" />
    <path className={styles.pane} d="M452 498V222C452 146 520 114 590 84C660 114 728 146 728 222V498Z" />
    <path className={styles.grille} d="M590 84V498M452 236H728M452 366H728M520 124V498M660 124V498" />
    <path className={styles.lace} d="M436 490V212C436 134 510 98 590 64C670 98 744 134 744 212V490" />
  </>
);

export const HisEvening = () => (
  <Scene joined>
    <Room />
    <g transform="translate(560 388) scale(1.25)">
      <Chair />
    </g>
    <Puppet who="him" x={560} y={388} scale={1.25} pose="chair" lean={-5} nod={4} near={[34, 62]} far={[48, 60]} />
    <g transform="translate(745 384) scale(1.25)">
      <Table />
    </g>
    <path d="M902 452H936V460H930V484H936V492H902V484H908V460H902Z" />
    <path className={styles.thread} d="M910 465H928M910 472H928M910 479H928C1040 500 1160 478 1301 478" />
  </Scene>
);

/** The same room. He fades from the chair as it scrolls into view, and the chair stays. */
export const EmptyChair = () => (
  <Scene joined>
    <Room />
    <path className={styles.thread} d="M-201 478C60 478 240 490 420 484C640 476 900 494 1040 486C1140 480 1220 478 1301 478" />
    <g transform="translate(560 388) scale(1.25)">
      <Chair />
    </g>
    <g className={styles.leaving}>
      <Puppet who="him" x={560} y={388} scale={1.25} pose="chair" lean={-5} nod={4} near={[34, 62]} far={[48, 60]} />
    </g>
    <path d="M478 232C500 218 520 226 530 236C534 290 536 330 548 372C530 384 506 382 494 370C492 320 486 280 478 232Z" />
    <path className={styles.dots} d="M488 240C500 232 514 234 522 242M500 362C514 370 530 370 540 364" />
    <path className={styles.leaves} d="M504 250C508 290 512 320 516 350" />
    <path d="M606 494C606 484 622 484 634 488C648 490 654 494 654 498L606 498ZM662 494C662 484 678 484 690 488C704 490 710 494 710 498L662 498Z" />
    <Puppet who="her" x={404} y={326} scale={1.12} nod={16} lean={4} near={[14, 26]} far={[34, 50]} />
    <g transform="translate(745 384) scale(1.25)">
      <Table />
    </g>
  </Scene>
);

const Bank = () => (
  <path d="M0 0L90-52L180 0V12H168V108H184V124H-4V108H12V12H0ZM30 14V106H48V14ZM66 14V106H84V14ZM100 14V106H118V14ZM136 14V106H154V14Z" fillRule="evenodd" />
);
const Block = () => (
  <path d="M0-40H150V124H0ZM18-22V6H46V-22ZM61-22V6H89V-22ZM104-22V6H132V-22ZM18 24V52H46V24ZM61 24V52H89V24ZM104 24V52H132V24ZM58 72V124H92V72Z" fillRule="evenodd" />
);
const Registry = () => (
  <path d="M0 10H52C54-22 70-34 84-44V-62H90V-44C104-34 120-22 122 10H174V124H0ZM20 40V84H50V56C50 48 44 42 35 34C26 42 20 48 20 56ZM68 124H106V62C106 50 98 42 87 34C76 42 68 50 68 62ZM124 40V84H154V56C154 48 148 42 139 34C130 42 124 48 124 56Z" fillRule="evenodd" />
);

/** A small picture of one office, for the steps. */
export function Office({ step }: { step: number }) {
  const Building = [Registry, Block, Bank][step];
  return (
    <svg className={styles.office} viewBox="-10 -66 200 192" aria-hidden="true">
      {Building ? <Building /> : <g className={styles.scene} transform="translate(70 62) scale(1.7)"><Bundle /></g>}
    </svg>
  );
}

export const LongRoad = () => (
  <Scene joined>
    <g className={styles.horizon}>
      <path className={styles.far} d="M-150 500C-90 420 0 350 120 372C280 300 430 290 590 350C760 270 940 280 1080 344C1160 330 1230 420 1270 500Z" />
    </g>
    <g className={styles.town}>
      <g transform="translate(120 376)"><Registry /></g>
      <g transform="translate(690 376)"><Block /></g>
      <g transform="translate(930 376)"><Bank /></g>
    </g>
    <path className={styles.pole} d="M330 498V244M306 262H354M640 498V244M616 262H664M900 498V244M876 262H924" />
    <path className={styles.thread} d="M-201 478C0 478 200 420 330 262C430 300 540 300 640 262C730 296 810 296 900 262C1000 420 1140 478 1301 478" />
    <g className={styles.drift}>
      <Paper x={770} y={176} turn={-24} size={0.9} />
      <Paper x={860} y={96} turn={38} size={0.8} />
      <Paper x={985} y={186} turn={16} size={0.7} />
    </g>
    <g className={styles.walk}>
      <Puppet who="child" x={476} y={396} scale={0.66} near={[-20, 10]} far={[70, 20]} />
      <Puppet who="her" x={592} y={326} scale={1.12} lean={7} nod={6} near={[34, 62]} far={[26, 66]} holds={<Bundle />} />
    </g>
  </Scene>
);

export const TheCounter = () => (
  <Scene joined>
    {/* The thread stops short of the counter. */}
    <path className={styles.thread} d="M-201 478C0 478 160 486 250 470C300 460 322 436 306 424C292 414 276 430 290 444" />
    <path className={styles.far} d="M560 500V40H1600V500Z" />
    <path className={styles.shelf} d="M590 122H1600M590 214H1600M590 306H1600" />
    <path className={styles.mid} d="M620 120V66H650V120ZM656 120V58H676V120ZM682 120V72H722V120ZM884 120V60H910V120ZM918 120V70H960V120ZM966 120V56H984V120ZM1010 120V74H1060V120ZM940 212V150H966V212ZM972 212V160H1010V212ZM1016 212V146H1036V212ZM612 212V156H632V212ZM638 212V164H664V212ZM1080 212V152H1110V212Z" />
    <Puppet
      who="clerk" x={800} y={360} scale={1.75} flip pose="behind" lean={14} nod={13} near={[34, 58]} far={[58, 44]}
    />
    <path d="M610 316L1600 316V336H1584V500H630V336H610Z" />
    <path className={styles.dots} d="M622 326H1600" />
    <path className={styles.leaves} d="M660 362H850V470H660ZM890 362H1080V470H890Z" />
    <Puppet
      who="her" x={420} y={352} scale={0.94} nod={-14} near={[52, 34]} far={[88, 30]}
      holds={<Paper x={14} y={-22} turn={8} size={0.9} />}
    />
    <Puppet who="child" x={534} y={412} scale={0.56} nod={-10} near={[8, 10]} far={[20, 14]} />
  </Scene>
);

/** One thread runs from her hand through every paper. */
export const TheLamp = () => (
  <Scene joined>
    <circle className={styles.glow} clipPath="url(#above)" cx="640" cy="322" r="258" />
    {/* She has picked the thread up again. */}
    <path className={styles.thread} d="M-201 478C60 478 220 492 420 486" />
    <path className={styles.thread} d="M540 392C470 350 380 300 412 196C452 120 540 96 596 104C680 84 720 96 762 128C806 150 838 190 858 222C930 300 1240 170 1600 140" />
    <g>
      <Paper x={412} y={200} turn={-14} size={1.15} />
      <Paper x={556} y={110} turn={-5} size={1.15} />
      <Paper x={724} y={108} turn={6} size={1.15} />
      <Paper x={834} y={196} turn={15} size={1.15} />
    </g>
    <path className={styles.thread} d="M392 226C396 208 404 190 418 178M534 122C550 108 564 102 580 100M700 98C716 98 734 106 748 116M816 172C832 184 846 204 854 222" />
    <Puppet who="her" x={480} y={436} scale={1.3} pose="floor" lean={5} nod={-6} near={[24, 58]} far={[52, 56]} />
  </Scene>
);

export const GoingHome = () => (
  <Scene>
    <circle className={styles.glow} clipPath="url(#above)" cx="904" cy="400" r="420" />
    <path className={styles.far} d="M-400 500V420C-160 352 60 356 260 408C480 336 700 346 860 400C1080 340 1360 352 1600 410V500Z" />
    <path className={styles.mid} d="M196 500C214 420 206 360 190 318C120 330 60 300 74 254C40 214 84 160 134 172C150 116 236 104 268 146C330 128 374 184 346 226C372 276 316 318 254 312C240 360 240 430 262 500Z" />
    <path className={styles.root} d="M108 316V430M142 320V470M296 316V450M326 300V410" />
    <path className={styles.leaves} d="M100 230C130 200 170 196 200 214M210 160C240 150 262 160 274 184M130 276C170 262 220 270 250 286M284 226C306 214 330 220 338 240M172 236C200 226 230 232 246 246" />
    <path d="M764 500V326H730C748 296 768 262 782 236H1030C1044 262 1064 296 1082 326H1048V500Z" />
    <path className={styles.dots} d="M752 312H1060M764 292H1048M775 272H1037M786 252H1026" />
    <path className={styles.window} d="M868 500V400C868 372 886 358 906 346C926 358 944 372 944 400V500ZM796 356H838V414H796ZM972 356H1014V414H972Z" />
    <path d="M815 356H819V414H815ZM796 383H838V387H796ZM991 356H995V414H991ZM972 383H1014V387H972Z" />
    <path className={styles.leaves} d="M850 494V400C850 366 876 346 906 332C936 346 962 366 962 400V494" />
    <g className={styles.walk}>
      <path className={styles.thread} d="M-400 300C-100 440 160 470 330 410C420 380 520 460 676 356" />
      <Puppet who="child" x={446} y={396} scale={0.66} near={[-14, 8]} far={[66, 20]} />
      <Puppet who="her" x={562} y={326} scale={1.12} lean={2} near={[30, 60]} far={[22, 66]} holds={<Bundle />} />
    </g>
  </Scene>
);

/** Beside the question: she looks from one paper to the other. */
export const TwoPapers = () => (
  <svg className={styles.scene} viewBox="380 200 460 312" aria-hidden="true">
    <Paper x={752} y={418} turn={-7} size={1.3} />
    <Puppet
      who="her" x={480} y={436} scale={1.3} pose="floor" lean={5} nod={6} near={[24, 58]} far={[52, 56]}
      holds={<Paper x={16} y={-18} turn={7} />}
    />
    <path d="M384 498C500 494 700 500 836 496C740 512 480 512 384 498Z" />
  </svg>
);
