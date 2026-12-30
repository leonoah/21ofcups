"use client";

import Link from "next/link";
import { useState } from "react";
import { CardArt } from "@/components/CardArt";
import { CARDS } from "@/lib/cards";
import { CATEGORIES, POSTS, SESSIONS } from "@/lib/content";
import { addDays, dateKey, defaultCardId, longDate, shortDate, weekday } from "@/lib/date";
import { cardFor, update, useReady, useStore } from "@/lib/store";

const TABS = ["קלפים", "תכנים", "פגישות", "קהילה"] as const;
const IMAGES = [["moon", "ירח"], ["ripples", "מים"], ["lantern", "עששית"], ["flower", "פרח"], ["grass", "עשב"], ["bowl", "קערה"], ["plum", "מים בסגול"]];

function CardsTab() {
  const s = useStore();
  const [days] = useState(() => Array.from({ length: 14 }, (_, i) => dateKey(addDays(new Date(), i))));
  const [day, setDay] = useState(days[0]);
  const { card, message } = cardFor(s, day);
  const set = (id: number, msg: string) => update((x) => ({ schedule: { ...x.schedule, [day]: { card: id, message: msg } } }));
  return (
    <div className="studio-cards">
      <ul className="sched" aria-label="שבועיים קדימה">{days.map((d) => <li key={d}><button aria-pressed={d === day} onClick={() => setDay(d)}><span>{weekday(d)} {shortDate(d)}</span><b>{cardFor(s, d).card.name}</b>{s.schedule[d] && <i>נקבע ידנית</i>}</button></li>)}</ul>
      <div className="panel">
        <h2>{longDate(day)}</h2>
        <div className="edit-card"><CardArt card={card} plain /><div>
          <label>הקלף<select value={card.id} onChange={(e) => set(+e.target.value, "")}>{CARDS.map((c) => <option key={c.id} value={c.id}>{c.roman} {c.name}</option>)}</select></label>
          <label>המסר היומי<textarea rows={4} value={s.schedule[day]?.message ?? ""} placeholder={message} onChange={(e) => set(card.id, e.target.value)} /></label>
          <p className="muted">נשמר אוטומטית, ומופיע למנויות ביום שנבחר. בלי בחירה, הקלף מתחלף לבד.</p>
          {s.schedule[day] && <button className="link" onClick={() => update((x) => { const schedule = { ...x.schedule }; delete schedule[day]; return { schedule }; })}>חזרה לקלף האוטומטי ({CARDS[defaultCardId(day)].name})</button>}
        </div></div>
      </div>
    </div>
  );
}

function ContentTab() {
  const s = useStore();
  const blank = { title: "", category: CATEGORIES[0], image: "moon", lead: "", body: "" };
  const [d, setD] = useState(blank);
  const [ok, setOk] = useState("");
  return (
    <div className="two">
      <form className="panel" onSubmit={(e) => { e.preventDefault(); const slug = `n${Date.now()}`; const body = d.body.split(/\n+/).filter((x) => x.trim()); update((x) => ({ articles: [{ slug, title: d.title, category: d.category, image: d.image, lead: d.lead, body, minutes: Math.max(2, Math.round(d.body.split(/\s+/).length / 180)), custom: true }, ...x.articles] })); setD(blank); setOk(slug); }}>
        <h2>מאמר חדש</h2>
        <label>כותרת<input required value={d.title} onChange={(e) => setD({ ...d, title: e.target.value })} /></label>
        <div className="row"><label>קטגוריה<select value={d.category} onChange={(e) => setD({ ...d, category: e.target.value })}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></label><label>תמונה<select value={d.image} onChange={(e) => setD({ ...d, image: e.target.value })}>{IMAGES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label></div>
        <label>משפט פתיחה<input required value={d.lead} onChange={(e) => setD({ ...d, lead: e.target.value })} /></label>
        <label>תוכן<textarea required rows={8} value={d.body} onChange={(e) => setD({ ...d, body: e.target.value })} /></label>
        <div className="row"><button className="btn">פרסום בספרייה</button><span role="status">{ok && <>פורסם. <Link href={`/library/${ok}`}>לצפייה</Link></>}</span></div>
      </form>
      <section><h2>מה שפרסמת</h2>{s.articles.length ? <ul className="lines">{s.articles.map((a) => <li key={a.slug} className="line-row"><div><h3>{a.title}</h3><p>{a.category}</p></div><button className="link" onClick={() => update((x) => ({ articles: x.articles.filter((y) => y.slug !== a.slug) }))}>מחיקה</button></li>)}</ul> : <p>מאמרים חדשים יופיעו כאן, ובראש הספרייה של המנויות. העלאת סרטונים וקובצי PDF תתווסף עם חיבור האחסון.</p>}</section>
    </div>
  );
}

function BookingsTab() {
  const s = useStore();
  const list = [...s.bookings].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  if (!list.length) return <p className="empty">אין פגישות. אפשר <Link href="/guidance">לקבוע אחת לדוגמה</Link> ולראות אותה כאן.</p>;
  return <ul className="lines">{list.map((b) => <li key={b.id}><h3>{longDate(b.date)}, {b.time}</h3><p>{SESSIONS.find((x) => x.id === b.session)?.title}, {s.user?.name ?? "אורחת"}</p>{b.note && <p className="post-text">{b.note}</p>}</li>)}</ul>;
}

function CommunityTab() {
  const s = useStore();
  const list = [...s.posts, ...POSTS].filter((p) => s.reported.includes(p.id) || s.hidden.includes(p.id));
  if (!list.length) return <p className="empty">אין דיווחים. פוסט שמנויה מדווחת עליו <Link href="/community">בקהילה</Link> יחכה כאן להחלטה שלך.</p>;
  return <ul className="lines">{list.map((p) => { const hidden = s.hidden.includes(p.id); return <li key={p.id} className="line-row"><div><h3>{p.title}</h3><p>{p.author}{hidden && ", מוסתר מהקהילה"}</p><p className="post-text">{p.text}</p></div><div className="row"><button className="link" onClick={() => update((x) => ({ hidden: hidden ? x.hidden.filter((y) => y !== p.id) : [...x.hidden, p.id] }))}>{hidden ? "להחזיר לקהילה" : "להסתיר"}</button>{!hidden && <button className="link quiet" onClick={() => update((x) => ({ reported: x.reported.filter((y) => y !== p.id) }))}>לסגור את הדיווח</button>}</div></li>; })}</ul>;
}

export default function Studio() {
  const ready = useReady();
  const [tab, setTab] = useState<(typeof TABS)[number]>("קלפים");
  return (
    <main id="main" className="page">
      <header className="page-head"><h1>ניהול האתר</h1><p>המסך של נויה: לתזמן קלפים, לפרסם תכנים ולעקוב אחרי הפגישות, בלי מפתח. בדמו הוא פתוח לכולם.</p></header>
      <div className="filter tabs" role="group" aria-label="אזורי ניהול">{TABS.map((t) => <button key={t} aria-pressed={t === tab} onClick={() => setTab(t)}>{t}</button>)}</div>
      {ready && (tab === "קלפים" ? <CardsTab /> : tab === "תכנים" ? <ContentTab /> : tab === "פגישות" ? <BookingsTab /> : <CommunityTab />)}
    </main>
  );
}
