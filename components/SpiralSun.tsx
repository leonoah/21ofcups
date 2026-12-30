type Pt = [number, number];

const f = (n: number) => n.toFixed(1);

function smooth(pts: Pt[]): string {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x, y] = pts[i];
    const [nx, ny] = pts[i + 1];
    d += `Q${f(x)} ${f(y)} ${f((x + nx) / 2)} ${f((y + ny) / 2)}`;
  }
  return d;
}

export function spiral(cx: number, cy: number, r: number, turns: number, start = 0, dir = 1, wobble = 0.05): string {
  const n = Math.ceil(turns * 16);
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const a = start + dir * t * turns * Math.PI * 2;
    const rr = r * (0.04 + 0.96 * t) * (1 + wobble * Math.sin(i * 1.7) * Math.cos(i * 0.61));
    pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
  }
  return smooth(pts);
}

/** Eight arms, each rising from the ring and curling into itself. */
function arm(i: number, count: number): string {
  const base = (i / count) * Math.PI * 2;
  const step = (Math.PI * 2) / count;
  const reach = 76 + 4 * Math.sin(i * 2.3);
  const size = 15 + 2 * Math.cos(i * 1.9);
  const at = (a: number, r: number): Pt => [100 + r * Math.cos(a), 100 + r * Math.sin(a)];
  const [cx, cy] = at(base + step * 0.5, reach);
  const pts: Pt[] = [at(base - step * 0.42, 63), at(base - step * 0.26, 56), at(base - step * 0.08, 57), at(base + step * 0.06, 64)];
  for (let k = 0; k <= 22; k++) {
    const t = k / 22;
    const a = base + Math.PI + 0.35 + t * Math.PI * 3.1;
    const r = size * (1 - 0.82 * t);
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return smooth(pts);
}

const PATHS = [spiral(100, 100, 47, 4, 0.6), ...Array.from({ length: 8 }, (_, i) => arm(i, 8))];

export function SpiralSun({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
