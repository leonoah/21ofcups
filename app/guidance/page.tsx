"use client";

import Link from "next/link";
import { useState } from "react";
import { SESSIONS, SLOTS } from "@/lib/content";
import { addDays, dateKey, longDate, shortDate, weekday } from "@/lib/date";
import { update, useReady, useStore } from "@/lib/store";

function days(): string[] {
  const out: string[] = [];
  for (let i = 1; out.length < 8; i++) {
    const d = addDays(new Date(), i);
    if (d.getDay() < 5) out.push(dateKey(d)); // Sunday to Thursday
  }
  return out;
}
/** Stand-in for a real calendar: a stable, made-up availability pattern. */
const free = (d: string, i: number) => (Number(d.slice(-2)) * 7 + i * 3) % 5 > 1;

function Booker() {
  const s = useStore();
  const [list] = useState(days);
  const [session, setSession] = useState("full");
  const [date, setDate] = useState(list[0]);
  const [time, setTime] = useState("");
  const [note, setNote] = useState("");
  const [ok, setOk] = useState(false);
  const chosen = SESSIONS.find((x) => x.id === session)!;
  const taken = (d: string, t: string) => s.bookings.some((b) => b.date === d && b.time === t);
  if (ok) return (
    <div className="panel confirm" role="status">
      <h2>נקבע. נתראה ב{longDate(date)}</h2>
      <p>{chosen.title}, {chosen.minutes} דקות, בשעה {time}.</p>
      <p>לקראת השיחה כדאי למצוא פינה שקטה, להכין מחברת ולחשוב על שאלה פתוחה אחת. באתר האמיתי יישלחו לכאן גם אישור במייל וקישור לזום.</p>
      <div className="row">{s.user && <Link className="btn" href="/account">לפגישות שלי</Link>}<button className="btn ghost" onClick={() => { setOk(false); setTime(""); setNote(""); }}>קביעת שיחה נוספת</button></div>
    </div>
  );
  return (
    <form className="booker" onSubmit={(e) => { e.preventDefault(); if (!time) return; update((x) => ({ bookings: [...x.bookings, { id: `b${Date.now()}`, session, date, time, note }] })); setOk(true); }}>
      <fieldset className="sessions"><legend>איזו שיחה?</legend>
        {SESSIONS.map((x) => <label key={x.id}><input type="radio" name="session" checked={session === x.id} onChange={() => setSession(x.id)} /><h3>{x.title}</h3><p>{x.text}</p><p className="muted">{x.minutes} דקות, <span dir="ltr">₪{x.price}</span></p></label>)}
      </fieldset>
      <fieldset><legend>מתי נוח לך?</legend>
        <div className="days">{list.map((d) => <button type="button" key={d} aria-pressed={d === date} onClick={() => { setDate(d); setTime(""); }}><span>{weekday(d)}</span>{shortDate(d)}</button>)}</div>
        <div className="slots">{SLOTS.map((t, i) => { const off = !free(date, i) || taken(date, t); return <button type="button" key={t} disabled={off} aria-pressed={t === time} onClick={() => setTime(t)}>{t}</button>; })}</div>
      </fieldset>
      <label>משהו שחשוב לך שנדע? (לא חובה)<textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} /></label>
      <div className="row"><button className="btn" disabled={!time}>{time ? `קביעה ל${shortDate(date)} בשעה ${time}` : "לבחור שעה כדי להמשיך"}</button></div>
      <p className="fine">ביטול או שינוי ללא עלות עד 24 שעות לפני השיחה. המחירים והזמינות הם דוגמה.</p>
    </form>
  );
}

export default function Page() {
  const ready = useReady();
  return (
    <main id="main" className="page guidance">
      <header className="guide-head">
        <img src="/art/lantern.jpg" alt="" />
        <div><h1>ליווי אישי בקלפים</h1><p className="lead">שיחת זום אחת על אחת עם נויה, שקוראת בטארוט כחמש שנים ועובדת עם קערות טיבטיות.</p><p>הקלפים לא מחליטים במקומך. הם עוזרים לראות את התמונה, לשאול את השאלה הנכונה ולצאת עם כלי אחד או שניים שאפשר להכניס כבר מחר ליום־יום.</p></div>
      </header>
      {ready && <Booker />}
    </main>
  );
}
