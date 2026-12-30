"use client";

import Link from "next/link";
import { useState } from "react";
import { Filter, Gate, Heart } from "@/components/ui";
import { ARTICLES, CATEGORIES } from "@/lib/content";
import { toggle, update, useStore } from "@/lib/store";

function Library() {
  const s = useStore();
  const [cat, setCat] = useState("הכול");
  const [q, setQ] = useState("");
  const [fav, setFav] = useState(false);
  const items = [...s.articles, ...ARTICLES].filter((a) =>
    (cat === "הכול" || a.category === cat) && (!fav || s.favArticles.includes(a.slug)) &&
    (!q.trim() || [a.title, a.lead, a.category, ...a.body].join(" ").toLowerCase().includes(q.trim().toLowerCase())));
  return (
    <>
      <header className="page-head"><h1>ספריית הידע</h1><p>לקרוא קצת, לכתוב קצת, לחזור מתי שרוצים.</p></header>
      <div className="filters">
        <div className="row"><input className="search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="חיפוש בספרייה" aria-label="חיפוש בספרייה" /><label className="check"><input type="checkbox" checked={fav} onChange={(e) => setFav(e.target.checked)} />רק מה ששמרתי</label></div>
        <Filter label="קטגוריה" options={CATEGORIES} value={cat} onChange={setCat} />
      </div>
      {items.length ? (
        <ul className="articles">
          {items.map((a) => (
            <li key={a.slug}>
              <Link href={`/library/${a.slug}`}><img src={`/art/${a.image}.jpg`} alt="" loading="lazy" /><div><p className="muted"><bdi>{a.category}</bdi>, {a.minutes} דקות</p><h2>{a.title}</h2><p>{a.lead}</p></div></Link>
              <Heart on={s.favArticles.includes(a.slug)} label={s.favArticles.includes(a.slug) ? `הסרה מהשמורים: ${a.title}` : `שמירה: ${a.title}`} onClick={() => update((x) => ({ favArticles: toggle(x.favArticles, a.slug) }))} />
            </li>
          ))}
        </ul>
      ) : <p className="empty">{fav && !s.favArticles.length ? "עוד לא שמרת תכנים. הלב שליד כל מאמר שומר אותו לכאן." : "לא מצאנו משהו כזה. אפשר לנסות מילה אחרת או קטגוריה אחרת."}</p>}
    </>
  );
}

export default function Page() {
  return <Gate><Library /></Gate>;
}
