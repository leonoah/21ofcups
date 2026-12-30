"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CARDS } from "@/lib/cards";
import { ARTICLES, PRACTICES, PRICE, SESSIONS } from "@/lib/content";
import { longDate, shortDate } from "@/lib/date";
import { reset, update, useStore } from "@/lib/store";
import { Gate } from "@/components/ui";

function Account() {
  const s = useStore();
  const router = useRouter();
  const [confirm, setConfirm] = useState(false);
  const user = s.user!;
  const journal = Object.entries(s.journal).sort(([a], [b]) => b.localeCompare(a));
  const done = PRACTICES.filter((p) => s.done[p.id]);
  const saved = [...s.articles, ...ARTICLES].filter((a) => s.favArticles.includes(a.slug));
  return (
    <>
      <header className="page-head"><h1>החשבון שלי</h1></header>
      <div className="two">
        <section className="panel">
          <h2>פרטים</h2>
          <label>שם<input value={user.name} maxLength={30} onChange={(e) => update(() => ({ user: { ...user, name: e.target.value } }))} /></label>
          <label>אימייל<input dir="ltr" type="email" value={user.email} onChange={(e) => update(() => ({ user: { ...user, email: e.target.value } }))} /></label>
        </section>
        <section className="panel">
          <h2>המנוי</h2>
          <p>מנוי חודשי פעיל, <span dir="ltr">₪{PRICE}</span> לחודש.</p>
          <p className="muted">חברה מאז {longDate(user.since)}</p>
          {confirm ? <><p>לעצור את המנוי? מה ששמרת יחכה לך כאן.</p><div className="row"><button className="btn" onClick={() => update(() => ({ user: { ...user, active: false } }))}>כן, לעצור</button><button className="btn ghost" onClick={() => setConfirm(false)}>להישאר</button></div></> : <button className="btn ghost" onClick={() => setConfirm(true)}>השהיית המנוי</button>}
        </section>
      </div>
      <section><h2>הפגישות שלי</h2>
        {s.bookings.length ? <ul className="lines">{s.bookings.map((b) => <li key={b.id} className="line-row"><div><h3>{SESSIONS.find((x) => x.id === b.session)?.title}</h3><p>{longDate(b.date)} בשעה {b.time}</p></div><button className="link" onClick={() => update((x) => ({ bookings: x.bookings.filter((y) => y.id !== b.id) }))}>ביטול הפגישה</button></li>)}</ul> : <p>אין פגישות קרובות. <Link href="/guidance">לבחירת מועד</Link></p>}
      </section>
      <section><h2>היומן שלי</h2>
        {journal.length ? <ul className="lines">{journal.map(([d, j]) => <li key={d}><h3>{CARDS[j.card].name}, {shortDate(d)}</h3><p className="post-text">{j.text}</p></li>)}</ul> : <p>הרשומות מהקלף היומי יישמרו כאן. <Link href="/daily-card">לקלף של היום</Link></p>}
      </section>
      <div className="two">
        <section><h2>תרגולים שהשלמתי</h2>{done.length ? <ul className="lines">{done.map((p) => <li key={p.id}><Link href={`/practice/${p.id}`}><h3>{p.title}</h3><p>{shortDate(s.done[p.id])}</p></Link></li>)}</ul> : <p>עוד לא סימנת תרגול. <Link href="/practice/bowl-reset">שלוש דקות להתחלה</Link></p>}</section>
        <section><h2>תכנים ששמרתי</h2>{saved.length ? <ul className="lines">{saved.map((a) => <li key={a.slug}><Link href={`/library/${a.slug}`}><h3>{a.title}</h3><p>{a.category}</p></Link></li>)}</ul> : <p>מה שתסמני בלב יחכה כאן. <Link href="/library">לספרייה</Link></p>}</section>
      </div>
      <div className="row"><button className="btn ghost" onClick={() => { reset(); router.push("/"); }}>יציאה ואיפוס הדמו</button></div>
    </>
  );
}

export default function Page() {
  return <Gate><Account /></Gate>;
}
