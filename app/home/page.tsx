"use client";

import Link from "next/link";
import { useState } from "react";
import { CardArt } from "@/components/CardArt";
import { Gate, MoonDisc } from "@/components/ui";
import { ARTICLES, KIND_LABEL, PRACTICES, SESSIONS } from "@/lib/content";
import { dateKey, longDate, moonPhase } from "@/lib/date";
import { cardFor, useStore } from "@/lib/store";

const MOODS = [
  ["רגע לנשום", "breath-four"],
  ["לזוז", "morning-flow"],
  ["להירגע לפני שינה", "moon-meditation"],
  ["רק להקשיב", "bowl-reset"],
] as const;

function Dashboard() {
  const s = useStore();
  const [now] = useState(() => new Date());
  const today = dateKey(now);
  const { card, message } = cardFor(s, today);
  const h = now.getHours();
  const hello = h < 5 ? "לילה טוב" : h < 12 ? "בוקר טוב" : h < 18 ? "צהריים טובים" : "ערב טוב";
  const moon = moonPhase(now);
  const last = PRACTICES.find((p) => p.id === s.lastPractice && !s.done[p.id]);
  const next = last ?? PRACTICES.find((p) => !s.done[p.id] && (h < 12 ? p.time !== "ערב" : h < 18 ? p.time === "בכל שעה" : p.time === "ערב")) ?? PRACTICES[0];
  const pct = Math.min(100, Math.round(((s.progress[next.id] ?? 0) / (next.minutes * 60)) * 100));
  const fresh = [...s.articles, ...ARTICLES].slice(0, 3);
  const booking = s.bookings.filter((b) => b.date >= today).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0];
  return (
    <>
      <header className="hello">
        <div><h1>{hello}, {s.user?.name}</h1><p>{longDate(today)}</p></div>
        <p className="moon-now"><MoonDisc phase={moon.phase} />{moon.name}</p>
      </header>

      <section className="today">
        <Link href="/daily-card" className="today-card" aria-label={`הקלף היומי: ${card.name}`}><CardArt card={card} /></Link>
        <div>
          <h2>{message}</h2>
          <p>{card.question}</p>
          <Link className="btn light" href="/daily-card">{s.journal[today] ? "למה שכתבת היום" : "לפירוש ולכתיבה"}</Link>
        </div>
      </section>

      <section aria-labelledby="need">
        <h2 id="need">מה את צריכה עכשיו?</h2>
        <div className="moods">{MOODS.map(([t, id]) => <Link key={id} href={`/practice/${id}`}>{t}<span>{PRACTICES.find((p) => p.id === id)?.minutes} דק׳</span></Link>)}</div>
      </section>

      <div className="two">
        <section>
          <h2>{last ? "להמשיך מאיפה שעצרת" : "תרגול בשבילך היום"}</h2>
          <Link className="wide-tile" href={`/practice/${next.id}`}>
            <img src={`/art/${next.image}.jpg`} alt="" />
            <div><h3>{next.title}</h3><p><bdi>{KIND_LABEL[next.kind]}</bdi>, {next.minutes} דקות</p>{last && <span className="bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="התקדמות"><i style={{ width: `${pct}%` }} /></span>}</div>
          </Link>
        </section>
        <section>
          <h2>חדש בספרייה</h2>
          <ul className="lines">{fresh.map((a) => <li key={a.slug}><Link href={`/library/${a.slug}`}><h3>{a.title}</h3><p><bdi>{a.category}</bdi>, {a.minutes} דקות קריאה</p></Link></li>)}</ul>
        </section>
      </div>

      <section className="soon">
        {booking ? <><h2>השיחה הקרובה שלך</h2><p>{SESSIONS.find((x) => x.id === booking.session)?.title}, {longDate(booking.date)} בשעה {booking.time}</p><Link href="/account">לפרטים ולשינוי</Link></> : <><h2>שיחה אישית עם נויה</h2><p>כשיש שאלה שרוצה יותר מקלף אחד.</p><Link href="/guidance">לבחירת מועד</Link></>}
      </section>
    </>
  );
}

export default function Home() {
  return <Gate><Dashboard /></Gate>;
}
