"use client";

import Link from "next/link";
import { Gate, Heart } from "./ui";
import { ARTICLES } from "@/lib/content";
import { toggle, update, useStore } from "@/lib/store";

function Inner({ slug }: { slug: string }) {
  const s = useStore();
  const a = [...s.articles, ...ARTICLES].find((x) => x.slug === slug);
  if (!a) return <div className="empty"><h1>המאמר לא נמצא</h1><p>ייתכן שהוא נמחק. <Link href="/library">חזרה לספרייה</Link></p></div>;
  const on = s.favArticles.includes(slug);
  return (
    <article className="article">
      <p className="no-print"><Link href="/library">הספרייה</Link></p>
      <header><img src={`/art/${a.image}.jpg`} alt="" /><div><p className="muted"><bdi>{a.category}</bdi>, {a.minutes} דקות קריאה</p><div className="title-row"><h1>{a.title}</h1><Heart on={on} label={on ? "הסרה מהשמורים" : "שמירה"} onClick={() => update((x) => ({ favArticles: toggle(x.favArticles, slug) }))} /></div><p className="lead">{a.lead}</p></div></header>
      <div className="prose">{a.body.map((p, i) => <p key={i}>{p}</p>)}</div>
      {a.exercise && <section className="sheet"><h2>דף תרגול</h2><ol>{a.exercise.map((e) => <li key={e}>{e}<span className="write" /></li>)}</ol><button className="btn no-print" onClick={() => window.print()}>הדפסה או שמירה כ־PDF</button></section>}
    </article>
  );
}

export function ArticleView({ slug }: { slug: string }) {
  return <Gate><Inner slug={slug} /></Gate>;
}
