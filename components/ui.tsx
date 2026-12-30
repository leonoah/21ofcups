"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { CardArt } from "./CardArt";
import { Mark, Wordmark } from "./Logo";
import { SpiralSun } from "./SpiralSun";
import type { Card } from "@/lib/cards";
import { dateKey } from "@/lib/date";
import { strikeBowl } from "@/lib/bowl";
import { update, useReady, useStore } from "@/lib/store";

const MEMBER_NAV = [
  ["/home", "הבית שלי"],
  ["/daily-card", "הקלף היומי"],
  ["/practice", "תרגול"],
  ["/library", "ספרייה"],
  ["/community", "קהילה"],
  ["/guidance", "ליווי אישי"],
] as const;
const PUBLIC_NAV = [
  ["/#worlds", "ארבעת העולמות"],
  ["/#inside", "מה בפנים"],
  ["/guidance", "ליווי אישי"],
  ["/#membership", "המנוי"],
] as const;

const active = (path: string, href: string) => path === href || path.startsWith(href + "/");

export function enterDemo() {
  update((s) => ({ user: s.user ?? { name: "מאיה", email: "demo@example.com", since: dateKey(), active: true } }));
}

export function Header() {
  const path = usePathname();
  const { user } = useStore();
  const [open, setOpen] = useState(false);
  const nav = user ? MEMBER_NAV : PUBLIC_NAV;
  return (
    <header className={`header ${path === "/" ? "on-plum" : ""}`} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <Link href={user ? "/home" : "/"} className="brand" aria-label="21ofcups, לעמוד הבית"><Wordmark title="" /></Link>
      <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? "סגירה" : "תפריט"}</button>
      <nav id="nav" className={open ? "open" : ""} aria-label="ניווט ראשי" onClick={() => setOpen(false)}>
        {nav.map(([href, label]) => <Link key={href} href={href} aria-current={active(path, href) ? "page" : undefined}>{label}</Link>)}
        <span className="nav-end">
          {user ? <Link href="/account" aria-current={active(path, "/account") ? "page" : undefined}>החשבון שלי</Link> : <><Link href="/login">כניסה</Link><Link href="/join" className="btn small">הצטרפות</Link></>}
        </span>
      </nav>
    </header>
  );
}

const TABS = [
  ["/home", "בית", "M4 11L12 4L20 11V20H4ZM10 20V14H14V20"],
  ["/daily-card", "קלף", "M7 3H17V21H7ZM12 8C9.5 10.5 9.5 13.5 12 16C14.5 13.5 14.5 10.5 12 8Z"],
  ["/practice", "תרגול", "M12 6A2 2 0 1 0 12 2A2 2 0 1 0 12 6ZM12 8V14M12 9L5 14M12 9L19 14M4 20C8 14 16 14 20 20Z"],
  ["/library", "ספרייה", "M12 6C9 4 6 4 3 5V19C6 18 9 18 12 20C15 18 18 18 21 19V5C18 4 15 4 12 6ZM12 6V20"],
  ["/community", "קהילה", "M9 15A6 6 0 1 0 9 3A6 6 0 1 0 9 15ZM15 21A6 6 0 1 0 15 9A6 6 0 1 0 15 21Z"],
] as const;

export function TabBar() {
  const path = usePathname();
  const { user } = useStore();
  if (!user || path === "/") return null;
  return (
    <nav className="tabbar" aria-label="ניווט מהיר">
      {TABS.map(([href, label, d]) => (
        <Link key={href} href={href} aria-current={active(path, href) ? "page" : undefined}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={d} /></svg>
          {label}
        </Link>
      ))}
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <Mark className="footer-mark" />
      <div>
        <p className="latin" dir="ltr">A space to reconnect</p>
        <nav aria-label="קישורי תחתית">
          <a href="https://www.instagram.com/21ofcups/" target="_blank" rel="noreferrer">אינסטגרם</a>
          <Link href="/guidance">ליווי אישי</Link>
          <Link href="/shop">החנות</Link>
          <Link href="/studio">ניהול האתר</Link>
        </nav>
      </div>
      <p className="fine">גרסת הדגמה. התכנים, המחירים וחברות הקהילה כאן הם דוגמאות, והנתונים נשמרים בדפדפן הזה בלבד. התוכן באתר אינו תחליף לייעוץ רפואי או נפשי מקצועי.</p>
    </footer>
  );
}

/** Member-only wrapper. Demo only: it hides UI, it does not protect data. */
export function Gate({ children }: { children: ReactNode }) {
  const ready = useReady();
  const { user } = useStore();
  if (!ready) return <main id="main" className="page loading" aria-busy="true"><SpiralSun className="spin" /></main>;
  if (user?.active) return <main id="main" className="page">{children}</main>;
  return (
    <main id="main" className="gate">
      <SpiralSun className="gate-sun" />
      <h1>{user ? "המנוי שלך מושהה" : "המרחב הזה פתוח למנויות"}</h1>
      <p>{user ? "כל מה ששמרת מחכה לך. אפשר לחדש ולהמשיך מאותה נקודה." : "כדי להציץ פנימה בגרסת ההדגמה, אין צורך בהרשמה או בתשלום."}</p>
      <div className="row center">
        {user ? <button className="btn" onClick={() => update((s) => ({ user: s.user && { ...s.user, active: true } }))}>חידוש המנוי</button> : <><button className="btn" onClick={enterDemo}>כניסה לדמו</button><Link className="btn ghost" href="/join">הצטרפות</Link></>}
      </div>
    </main>
  );
}

export function EnterDemoButton({ className = "btn", children = "כניסה לדמו" }: { className?: string; children?: ReactNode }) {
  const router = useRouter();
  return <button className={className} onClick={() => { enterDemo(); router.push("/home"); }}>{children}</button>;
}

export function FlipCard({ card, open, onOpen }: { card: Card | null; open: boolean; onOpen: () => void }) {
  return (
    <button className={`flip ${open ? "is-open" : ""}`} onClick={onOpen} disabled={!card} aria-label={open && card ? `הקלף של היום: ${card.name}` : "לחשוף את הקלף של היום"}>
      <span className="flip-in">
        <span className="face back"><SpiralSun /></span>
        <span className="face front">{card && open && <CardArt card={card} />}</span>
      </span>
    </button>
  );
}

export function BowlTile({ className = "" }: { className?: string }) {
  const [hits, setHits] = useState<number[]>([]);
  const n = useRef(0);
  const stop = useRef<(() => void) | null>(null);
  useEffect(() => () => stop.current?.(), []);
  return (
    <button className={`bowl-tile ${className}`} aria-label="להקיש על הקערה הטיבטית ולשמוע אותה" onClick={() => {
      stop.current = strikeBowl(168);
      const id = ++n.current;
      setHits((h) => [...h.slice(-3), id]);
    }}>
      <img src="/art/bowl.jpg" alt="" />
      {hits.map((h) => <span key={h} className="wave" />)}
      <span className="tile-label">להקיש ולהקשיב</span>
    </button>
  );
}

export function Heart({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button className="icon-btn" aria-pressed={on} aria-label={label} title={label} onClick={onClick}>
      <svg viewBox="0 0 24 24" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.4"><path d="M12 20C5 15 3 11.500 3 8.500C3 4 9 3 12 8C15 3 21 4 21 8.500C21 11.500 19 15 12 20Z" /></svg>
    </button>
  );
}

export function MoonDisc({ phase }: { phase: number }) {
  // Lit side is on the right while waxing (northern hemisphere).
  const k = Math.cos(phase * 2 * Math.PI) * 20;
  const wax = phase < 0.5;
  const d = `M24 4A20 20 0 0 ${wax ? 1 : 0} 24 44A${Math.abs(k).toFixed(2)} 20 0 0 ${(k > 0) === wax ? 0 : 1} 24 4Z`;
  return <svg className="moon-disc" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" /><path d={d} /></svg>;
}

export function Filter({ label, options, value, onChange }: { label: string; options: readonly string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="filter" role="group" aria-label={label}>
      {["הכול", ...options].map((o) => <button key={o} aria-pressed={value === o} onClick={() => onChange(o)}>{o}</button>)}
    </div>
  );
}
