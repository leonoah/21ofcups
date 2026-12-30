"use client";

import { useState } from "react";
import { Filter, Gate, Heart } from "@/components/ui";
import { POSTS, TOPICS } from "@/lib/content";
import { toggle, update, useStore } from "@/lib/store";

function Community() {
  const s = useStore();
  const [topic, setTopic] = useState("הכול");
  const [writing, setWriting] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [reply, setReply] = useState("");
  const [draft, setDraft] = useState({ topic: TOPICS[3] as string, title: "", text: "" });
  const posts = [...s.posts, ...POSTS].filter((p) => !s.hidden.includes(p.id) && (topic === "הכול" || p.topic === topic));
  const me = s.user?.name ?? "";
  return (
    <>
      <header className="page-head with-action"><div><h1>הקהילה</h1><p>לשאול, לשתף, או רק לקרוא.</p></div><button className="btn" aria-expanded={writing} onClick={() => setWriting(!writing)}>{writing ? "סגירה" : "פתיחת דיון"}</button></header>
      {writing && (
        <form className="panel" onSubmit={(e) => { e.preventDefault(); update((x) => ({ posts: [{ id: `u${Date.now()}`, author: me, when: "עכשיו", likes: 0, replies: [], mine: true, ...draft }, ...x.posts] })); setDraft({ ...draft, title: "", text: "" }); setWriting(false); setTopic("הכול"); }}>
          <label>נושא<select value={draft.topic} onChange={(e) => setDraft({ ...draft, topic: e.target.value })}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select></label>
          <label>כותרת<input required maxLength={90} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} /></label>
          <label>מה על ליבך?<textarea required rows={4} value={draft.text} onChange={(e) => setDraft({ ...draft, text: e.target.value })} /></label>
          <button className="btn">פרסום בקהילה</button>
        </form>
      )}
      <div className="filters"><Filter label="נושא" options={TOPICS} value={topic} onChange={setTopic} /></div>
      <div className="community">
        <ul className="posts">
          {posts.map((p) => {
            const replies = [...p.replies, ...(s.replies[p.id] ?? [])];
            const liked = s.likes.includes(p.id);
            const reported = s.reported.includes(p.id);
            const open = openId === p.id;
            return (
              <li key={p.id}>
                <p className="muted"><bdi>{p.author}</bdi>, {p.when}, <bdi>{p.topic}</bdi></p>
                <h2>{p.title}</h2>
                <p className="post-text">{p.text}</p>
                <div className="post-actions">
                  <Heart on={liked} label={liked ? "ביטול אהבתי" : "אהבתי"} onClick={() => update((x) => ({ likes: toggle(x.likes, p.id) }))} /><span>{p.likes + (liked ? 1 : 0)}</span>
                  <button className="link" aria-expanded={open} onClick={() => { setOpenId(open ? null : p.id); setReply(""); }}>{replies.length === 0 ? "להגיב ראשונה" : replies.length === 1 ? "תגובה אחת" : `${replies.length} תגובות`}</button>
                  {p.mine ? <button className="link quiet" onClick={() => update((x) => ({ posts: x.posts.filter((y) => y.id !== p.id) }))}>מחיקה</button> : <button className="link quiet" disabled={reported} onClick={() => update((x) => ({ reported: [...x.reported, p.id] }))}>{reported ? "דווח, תודה" : "דיווח"}</button>}
                </div>
                {open && (
                  <div className="replies">
                    {replies.map((r, i) => <p key={i}><b>{r.author}</b> {r.text}</p>)}
                    <form onSubmit={(e) => { e.preventDefault(); if (!reply.trim()) return; update((x) => ({ replies: { ...x.replies, [p.id]: [...(x.replies[p.id] ?? []), { author: me, text: reply.trim() }] } })); setReply(""); }}><input value={reply} onChange={(e) => setReply(e.target.value)} placeholder="תגובה" aria-label="תגובה" /><button className="btn small">שליחה</button></form>
                  </div>
                )}
              </li>
            );
          })}
          {!posts.length && <li className="empty">עוד אין כאן דיונים. אפשר לפתוח את הראשון.</li>}
        </ul>
        <aside className="rules">
          <h2>איך אנחנו מדברות כאן</h2>
          <ul><li>מה שנאמר כאן, נשאר כאן.</li><li>משתפות מניסיון, לא נותנות פסקי דין.</li><li>לא מוכרות ולא מפרסמות.</li></ul>
          <p>הקהילה היא מרחב של תמיכה ושיתוף, ואינה תחליף לייעוץ רפואי או נפשי מקצועי.</p>
        </aside>
      </div>
    </>
  );
}

export default function Page() {
  return <Gate><Community /></Gate>;
}
