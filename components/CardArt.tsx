import type { ReactNode } from "react";
import type { Card } from "@/lib/cards";
import { spiral } from "./SpiralSun";

const pol = (r: number, a: number, cx = 100, cy = 100) => {
  const t = ((a - 90) * Math.PI) / 180;
  return `${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`;
};
const rays = (r1: number, r2: number, n: number, cx = 100, cy = 100) =>
  Array.from({ length: n }, (_, i) => `M${pol(r1, (i * 360) / n, cx, cy)}L${pol(i % 2 ? r2 : r2 - (r2 - r1) * 0.35, (i * 360) / n, cx, cy)}`).join("");
const star = (r: number, n: number, inner: number, cx = 100, cy = 100) =>
  "M" + Array.from({ length: n * 2 }, (_, i) => pol(i % 2 ? r * inner : r, (i * 180) / n, cx, cy)).join("L") + "Z";
const turn = (n: number, el: (i: number) => ReactNode) => Array.from({ length: n }, (_, i) => <g key={i} transform={`rotate(${(i * 360) / n} 100 100)`}>{el(i)}</g>);
const P = ({ d, fill }: { d: string; fill?: boolean }) => <path d={d} fill={fill ? "currentColor" : "none"} />;
const cup = "M-24 -26C-22 6 -12 12 0 12C12 12 22 6 24 -26M-24 -26C-12 -19 12 -19 24 -26C12 -33 -12 -33 -24 -26M0 12V32M-14 36C-8 31 8 31 14 36Z";
const crescent = "M118 50A52 52 0 1 0 118 150A40 40 0 1 1 118 50Z";
const leaf = "M0 0C10 -10 10 -24 0 -36C-10 -24 -10 -10 0 0M0 0V-28";

const SYMBOLS: ReactNode[] = [
  <><P d="M58 156C78 120 96 82 142 40" /><P d="M142 40C104 38 74 62 70 110C72 118 72 124 74 130C112 122 146 92 142 40Z" /><P d="M84 112L74 92M94 98L88 72M106 82L106 56M92 116L114 112M102 100L128 90M114 84L138 68" /><P d={spiral(148, 146, 14, 2)} /></>,
  <><P d="M100 58C84 34 56 40 56 58C56 76 84 82 100 58C116 34 144 40 144 58C144 76 116 82 100 58Z" /><P d="M100 84V168M92 92L108 92M94 84L100 74L106 84" /><P d={star(9, 4, 0.35, 62, 122) + star(9, 4, 0.35, 138, 122)} fill /><P d="M62 142C72 152 84 156 100 156C116 156 128 152 138 142" /></>,
  <><P d="M46 46V160M58 46V160M40 46H64M40 160H64M142 46V160M154 46V160M136 46H160M136 160H160" /><g transform="translate(24 24) scale(.76)"><P d={crescent} fill /></g><P d="M78 160C90 152 110 168 122 160" /></>,
  <>{turn(6, () => <P d="M100 88C76 70 80 38 100 30C120 38 124 70 100 88M100 80V48" />)}<circle cx="100" cy="100" r="9" fill="currentColor" /></>,
  <><P d="M34 150L78 78L98 108L122 62L166 150Z" /><P d="M78 78L74 104L84 98L88 112M122 62L114 96L126 90L134 108" /><circle cx="72" cy="50" r="13" /><P d={rays(18, 26, 12, 72, 50)} /></>,
  <><g transform="rotate(28 100 100)"><circle cx="100" cy="54" r="17" /><P d="M100 71V160M100 142H118V152H100M100 126H112" /></g><g transform="rotate(-28 100 100)"><circle cx="100" cy="54" r="17" /><P d="M100 71V160M100 142H82V152H100M100 126H88" /></g></>,
  <><circle cx="80" cy="98" r="38" /><circle cx="120" cy="98" r="38" /><g transform="translate(100 118)"><P d={leaf} /></g><P d={star(10, 8, 0.4, 100, 40)} fill /><P d="M66 158C84 146 116 146 134 158" /></>,
  <><P d={spiral(66, 132, 26, 2.6)} /><P d={spiral(134, 132, 26, 2.6, Math.PI, -1)} /><P d="M100 134V44M82 64L100 40L118 64M60 98C76 84 124 84 140 98" /></>,
  <><P d={spiral(100, 108, 26, 2.6)} />{turn(12, () => <P d="M92 76C86 62 108 58 100 44" />)}</>,
  <><P d="M100 30V46M84 58C84 42 116 42 116 58M78 58H122L130 74H70ZM74 74V136H126V74M68 136H132V146H68Z" /><P d="M100 128C86 116 94 104 100 92C106 104 114 116 100 128Z" fill /><P d="M54 90L42 86M52 108H38M146 90L158 86M148 108H162" /></>,
  <><circle cx="100" cy="100" r="60" /><circle cx="100" cy="100" r="50" /><circle cx="100" cy="100" r="14" />{turn(8, () => <P d="M100 86V50M96 70C90 62 110 62 104 70" />)}</>,
  <><P d="M100 42V158M78 158H122M46 66C70 56 84 66 100 58C116 50 130 60 154 50" /><P d="M46 66L28 108H64ZM154 50L136 92H172Z" /><P d="M26 108C30 126 62 126 66 108ZM134 92C138 110 170 110 174 92Z" fill /><circle cx="100" cy="38" r="5" /></>,
  <><P d="M44 44C76 38 124 50 156 42M100 46V92" /><g transform="translate(100 92) rotate(180)"><P d="M0 0V-64" /></g><g transform="translate(100 104) rotate(130)"><P d={leaf} /></g><g transform="translate(100 104) rotate(230)"><P d={leaf} /></g><g transform="translate(100 124) rotate(140)"><P d={leaf} /></g><g transform="translate(100 124) rotate(220)"><P d={leaf} /></g><P d="M100 146C88 150 88 170 100 176C112 170 112 150 100 146Z" fill /></>,
  <>{[1, -1].map((s) => <g key={s} transform={`translate(100 100) scale(${s} 1)`}><P d="M4 -8C20 -50 66 -56 64 -30C62 -8 34 2 4 2M4 4C32 6 50 22 42 42C32 58 10 34 4 12" /><P d={spiral(42, -28, 10, 2)} /><P d="M10 -6L32 -14M10 6L30 26M0 -14C4 -30 12 -38 18 -42" /></g>)}<P d="M100 84C95 96 95 120 100 134C105 120 105 96 100 84Z" fill /></>,
  <><g transform="translate(68 66) rotate(28)"><P d={cup} /></g><g transform="translate(130 134)"><P d={cup} /></g><P d="M88 50C120 48 128 74 128 106M92 56C114 56 122 78 122 106" /></>,
  <><ellipse cx="82" cy="66" rx="16" ry="24" transform="rotate(-24 82 66)" /><ellipse cx="100" cy="98" rx="12" ry="22" /><P d="M112 112C130 122 138 142 126 154C112 164 98 146 96 130M118 160C112 168 100 168 94 160" /><P d={spiral(142, 60, 15, 2.2)} /><P d={spiral(56, 136, 15, 2.2)} /></>,
  <><P d="M74 164L80 78H120L126 164ZM74 78V64H84V72H94V64H106V72H116V64H126V78" /><P d="M100 128C92 128 92 112 100 108C108 112 108 128 100 128Z" fill /><P d="M142 28L118 56L132 58L112 84" /><P d="M56 98L48 106M52 122L40 126M146 104L156 110M148 126L160 132M54 164H146" /></>,
  <><P d={star(46, 8, 0.36, 100, 84)} /><circle cx="100" cy="84" r="7" fill="currentColor" /><P d={star(8, 4, 0.35, 46, 50) + star(8, 4, 0.35, 154, 50) + star(8, 4, 0.35, 42, 108) + star(8, 4, 0.35, 158, 108)} fill /><P d="M50 148C66 138 84 158 100 148C116 138 134 158 150 148M62 162C76 154 88 170 100 162C112 154 124 170 138 162" /></>,
  <><g transform="translate(14 -8) scale(.86)"><P d={crescent} fill /></g><ellipse cx="100" cy="148" rx="62" ry="13" /><ellipse cx="100" cy="148" rx="40" ry="8" /><ellipse cx="100" cy="148" rx="18" ry="3.5" /></>,
  <><P d={spiral(100, 100, 30, 3)} /><P d={rays(38, 68, 24)} /></>,
  <>{[1, -1].map((s) => <g key={s} transform={`translate(100 100) scale(${s} 1)`}><P d="M8 -34C30 -60 56 -46 56 -14C56 20 36 46 18 62C22 40 8 14 8 -34Z" /><P d="M14 -24C30 -36 44 -26 44 -10M14 -8C28 -18 42 -8 42 8M16 10C26 2 38 8 36 24M18 28C24 22 32 26 28 40" /></g>)}<P d="M100 36V58M100 36L94 28M100 36L106 28" /></>,
  <>{turn(16, () => <g transform="translate(100 46) rotate(62) scale(.68)"><P d={leaf} /></g>)}<P d={spiral(100, 100, 30, 3)} /></>,
];

const TONES = [
  { bg: "#4b1f32", ink: "#f4e7e0", oval: "#33131f" },
  { bg: "#e9dccb", ink: "#3f2617", oval: "#868653" },
  { bg: "#4a3019", ink: "#f0dcc0", oval: "#38230f" },
  { bg: "#50522f", ink: "#f4ecd4", oval: "#3a3c20" },
  { bg: "#e8d5cd", ink: "#4b1f32", oval: "#c7a29c" },
];

export function CardArt({ card, className, plain = false }: { card: Card; className?: string; plain?: boolean }) {
  const t = TONES[(card.id * 3) % TONES.length];
  const uid = `c${card.id}`;
  return (
    <svg className={className} viewBox="0 0 300 500" role="img" aria-label={`קלף ${card.name}`} style={{ color: t.ink }}>
      <defs>
        <pattern id={`${uid}l`} width="30" height="42" patternUnits="userSpaceOnUse">
          <path d="M15 0L30 21L15 42L0 21Z" fill="none" stroke={t.ink} strokeWidth=".6" opacity=".3" />
          <circle cx="15" cy="21" r="1.2" fill={t.ink} opacity=".35" />
        </pattern>
        <filter id={`${uid}w`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed={card.id + 3} />
          <feDisplacementMap in="SourceGraphic" scale="4.5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <rect width="300" height="500" fill={t.bg} />
      <g fill="none" stroke={t.ink}>
        <rect x="12" y="12" width="276" height="476" strokeWidth="1.6" />
        <rect x="17" y="17" width="266" height="466" strokeWidth=".7" />
      </g>
      <text x="150" y="55" textAnchor="middle" fill={t.ink} fontSize="24" fontFamily="Bellefair, serif">{card.roman}</text>
      <ellipse cx="150" cy="236" rx="116" ry="154" fill={t.oval} />
      <ellipse cx="150" cy="236" rx="116" ry="154" fill={`url(#${uid}l)`} stroke={t.ink} strokeWidth="1.2" />
      <g transform="translate(40 126) scale(1.1)" strokeWidth="2.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" fill="none" color={t.oval === "#868653" ? "#fbf3e2" : t.oval === "#c7a29c" ? "#43182b" : t.ink} filter={plain ? undefined : `url(#${uid}w)`}>
        {SYMBOLS[card.id]}
      </g>
      <text x="150" y="436" textAnchor="middle" fill={t.ink} fontSize="31" fontFamily="Bellefair, serif">{card.name}</text>
      <text x="150" y="462" textAnchor="middle" fill={t.ink} fontSize="14" fontFamily="Bellefair, serif" direction="ltr" opacity=".85">{card.latin}</text>
    </svg>
  );
}
