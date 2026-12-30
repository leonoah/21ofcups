"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Gate } from "./ui";
import { strikeBowl } from "@/lib/bowl";
import { KIND_LABEL, type Practice } from "@/lib/content";
import { dateKey } from "@/lib/date";
import { update, useStore } from "@/lib/store";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const BREATH = ["לשאוף", "להחזיק", "לנשוף", "להחזיק"];

function Inner({ practice: p }: { practice: Practice }) {
  const s = useStore();
  const total = p.minutes * 60;
  const [t, setT] = useState(() => { const at = s.progress[p.id] ?? 0; return at < total ? at : 0; });
  const [playing, setPlaying] = useState(false);
  const pos = useRef(t);
  const stop = useRef<(() => void) | null>(null);
  const hasSound = p.kind === "sound" || p.kind === "meditation";
  const done = !!s.done[p.id];

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    let nextStrike = 0;
    let strikes = 0;
    let saved = pos.current;
    const save = () => update((x) => ({ progress: { ...x.progress, [p.id]: Math.floor(pos.current) }, lastPractice: p.id }));
    const tick = () => {
      const now = performance.now();
      pos.current = Math.min(total, pos.current + (now - last) / 1000);
      last = now;
      setT(pos.current);
      if (hasSound && now >= nextStrike) {
        stop.current = strikeBowl([168, 126, 189][strikes++ % 3], 0.45);
        nextStrike = now + 11000;
      }
      if (pos.current - saved >= 5) { saved = pos.current; save(); }
      if (pos.current >= total) {
        update((x) => ({ done: { ...x.done, [p.id]: dateKey() } }));
        setPlaying(false);
      }
    };
    tick();
    const id = setInterval(tick, 250);
    return () => { clearInterval(id); save(); stop.current?.(); };
  }, [playing, p.id, total, hasSound]);

  const seek = (v: number) => { pos.current = v; setT(v); if (!playing) update((x) => ({ progress: { ...x.progress, [p.id]: Math.floor(v) }, lastPractice: p.id })); };
  const step = Math.min(p.steps.length - 1, Math.floor((t / total) * p.steps.length));
  return (
    <>
      <p><Link href="/practice">כל התרגולים</Link></p>
      <div className="player">
        <div className={`screen ${playing ? "playing" : ""}`}>
          <img src={`/art/${p.image}.jpg`} alt="" />
          {p.kind === "breath" ? <div className="breath"><span>{playing ? BREATH[Math.floor(t / 4) % 4] : "מוכנה?"}</span></div> : <button className="play" onClick={() => setPlaying(!playing)}>{playing ? "השהיה" : t > 0 ? "המשך" : "התחלה"}</button>}
          <p className="screen-note">{hasSound ? "צליל להדגמה. כאן ינוגן התרגול המוקלט." : "כאן ינוגן הסרטון המוקלט."}</p>
        </div>
        <div className="controls">
          <button className="btn small" onClick={() => setPlaying(!playing)}>{playing ? "השהיה" : "ניגון"}</button>
          <input type="range" dir="ltr" min={0} max={total} value={Math.floor(t)} onChange={(e) => seek(+e.target.value)} aria-label="מיקום בתרגול" aria-valuetext={clock(t)} />
          <span dir="ltr" className="time">{clock(t)} / {clock(total)}</span>
        </div>
      </div>
      <div className="two practice-info">
        <section>
          <h1>{p.title}</h1>
          <p className="muted"><bdi>{KIND_LABEL[p.kind]}</bdi>, {p.minutes} דקות, {p.level}, {p.time}</p>
          <p>{p.description}</p>
          <button className={`btn ${done ? "ghost" : ""}`} aria-pressed={done} onClick={() => update((x) => { const d = { ...x.done }; if (done) delete d[p.id]; else d[p.id] = dateKey(); return { done: d }; })}>{done ? "הושלם. לבטל סימון" : "סימון כהושלם"}</button>
        </section>
        <section><h2>מהלך התרגול</h2><ol className="steps">{p.steps.map((x, i) => <li key={x} aria-current={t > 0 && i === step ? "step" : undefined}>{x}</li>)}</ol></section>
      </div>
    </>
  );
}

export function Player({ practice }: { practice: Practice }) {
  return <Gate><Inner practice={practice} /></Gate>;
}
