"use client";

import { useState } from "react";
import { CardArt } from "@/components/CardArt";
import { FlipCard, Gate, Heart } from "@/components/ui";
import { CARDS } from "@/lib/cards";
import { addDays, dateKey, longDate, shortDate, weekday } from "@/lib/date";
import { cardFor, toggle, update, useStore } from "@/lib/store";

function Daily() {
  const s = useStore();
  const [today] = useState(() => dateKey());
  const [day, setDay] = useState(today);
  const [opened, setOpened] = useState(() => !!s.journal[today]);
  const [saved, setSaved] = useState(false);
  const { card, message } = cardFor(s, day);
  const [text, setText] = useState(s.journal[day]?.text ?? "");
  const open = opened || day !== today;
  const days = Array.from({ length: 7 }, (_, i) => dateKey(addDays(new Date(), -i)));
  const pick = (d: string) => { setDay(d); setText(s.journal[d]?.text ?? ""); setSaved(false); };
  return (
    <>
      <section className={`daily ${open ? "open" : ""}`}>
        <FlipCard key={day} card={card} open={open} onOpen={() => setOpened(true)} />
        <div className="daily-text" aria-live="polite">
          <p className="muted">{longDate(day)}</p>
          {open ? (
            <>
              <div className="title-row"><h1>{card.name}</h1><Heart on={s.favCards.includes(card.id)} label={s.favCards.includes(card.id) ? "הסרה מהקלפים האהובים" : "שמירה לקלפים האהובים"} onClick={() => update((x) => ({ favCards: toggle(x.favCards, card.id) }))} /></div>
              <p className="muted">{card.keywords.join(", ")}</p>
              <p className="message">{message}</p>
              <p>{card.meaning}</p>
            </>
          ) : (
            <><h1>הקלף של היום</h1><p>נשימה אחת, ואז להפוך.</p><button className="btn" onClick={() => setOpened(true)}>לחשוף את הקלף</button></>
          )}
        </div>
      </section>

      {open && (
        <form className="journal" onSubmit={(e) => { e.preventDefault(); update((x) => { const journal = { ...x.journal }; if (text.trim()) journal[day] = { card: card.id, text }; else delete journal[day]; return { journal }; }); setSaved(true); }}>
          <label htmlFor="j"><h2>{card.question}</h2></label>
          <textarea id="j" rows={6} value={text} onChange={(e) => { setText(e.target.value); setSaved(false); }} placeholder="לכתוב בלי לערוך" />
          <div className="row"><button className="btn">שמירה ביומן</button><span role="status">{saved ? "נשמר. רק את רואה את זה." : ""}</span></div>
        </form>
      )}

      <section>
        <h2>השבוע שלך בקלפים</h2>
        <div className="week">
          {days.map((d) => {
            const hidden = d === today && !opened;
            return (
              <button key={d} aria-pressed={d === day} onClick={() => pick(d)} aria-label={hidden ? "היום, הקלף עוד סגור" : `${longDate(d)}: ${cardFor(s, d).card.name}`}>
                {hidden ? <span className="mini-back" /> : <CardArt card={cardFor(s, d).card} plain />}
                <span>{d === today ? "היום" : `${weekday(d)} ${shortDate(d)}`}{s.journal[d] && <i title="יש רשומה ביומן" />}</span>
              </button>
            );
          })}
        </div>
      </section>

      {s.favCards.length > 0 && <section><h2>הקלפים האהובים שלי</h2><div className="week">{s.favCards.map((id) => <div key={id}><CardArt card={CARDS[id]} plain /></div>)}</div></section>}
    </>
  );
}

export default function Page() {
  return <Gate><Daily /></Gate>;
}
