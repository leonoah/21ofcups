"use client";

import Link from "next/link";
import { useState } from "react";
import { Filter, Gate } from "@/components/ui";
import { KIND_LABEL, PRACTICES } from "@/lib/content";
import { useStore } from "@/lib/store";

const LENGTHS = ["עד 10 דקות", "10 עד 20", "מעל 20"];

function List() {
  const { done } = useStore();
  const [kind, setKind] = useState("הכול");
  const [len, setLen] = useState("הכול");
  const [level, setLevel] = useState("הכול");
  const items = PRACTICES.filter((p) =>
    (kind === "הכול" || KIND_LABEL[p.kind] === kind) &&
    (level === "הכול" || p.level === level) &&
    (len === "הכול" || (len === LENGTHS[0] ? p.minutes <= 10 : len === LENGTHS[1] ? p.minutes > 10 && p.minutes <= 20 : p.minutes > 20)));
  return (
    <>
      <header className="page-head"><h1>תרגול ותנועה</h1><p>כמה זמן יש לך, ומה הגוף מבקש?</p></header>
      <div className="filters">
        <Filter label="סוג תרגול" options={Object.values(KIND_LABEL)} value={kind} onChange={setKind} />
        <Filter label="משך" options={LENGTHS} value={len} onChange={setLen} />
        <Filter label="רמה" options={["מתחילות", "כל הרמות", "מתקדמות"]} value={level} onChange={setLevel} />
      </div>
      {items.length ? (
        <ul className="grid">
          {items.map((p) => (
            <li key={p.id}><Link href={`/practice/${p.id}`} className="media">
              <span className="thumb"><img src={`/art/${p.image}.jpg`} alt="" loading="lazy" /><b>{p.minutes} דק׳</b></span>
              <h2>{p.title}</h2>
              <p><bdi>{KIND_LABEL[p.kind]}</bdi>, {p.level}{done[p.id] && <span className="done">הושלם</span>}</p>
            </Link></li>
          ))}
        </ul>
      ) : <p className="empty">אין תרגול שמתאים לשילוב הזה. <button className="link" onClick={() => { setKind("הכול"); setLen("הכול"); setLevel("הכול"); }}>להציג את כולם</button></p>}
    </>
  );
}

export default function Page() {
  return <Gate><List /></Gate>;
}
