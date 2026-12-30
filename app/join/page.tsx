"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PRICE } from "@/lib/content";
import { dateKey } from "@/lib/date";
import { update } from "@/lib/store";

export default function Join() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  return (
    <main id="main" className="split">
      <img src="/art/flower.jpg" alt="" />
      <div className="split-body">
        {step === 1 ? (
          <form onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
            <h1>נעים להכיר</h1>
            <p>שני פרטים קטנים, והמרחב שלך מוכן.</p>
            <label>איך לקרוא לך?<input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" maxLength={30} /></label>
            <label>אימייל<input required type="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></label>
            <button className="btn">המשך</button>
            <p className="fine">כבר מנויה? <Link href="/login">כניסה</Link></p>
          </form>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); update(() => ({ user: { name: name.trim() || "אורחת", email, since: dateKey(), active: true } })); router.push("/home"); }}>
            <h1>המנוי שלך, {name}</h1>
            <dl className="summary">
              <div><dt>מנוי חודשי, גישה מלאה</dt><dd dir="ltr">₪{PRICE}</dd></div>
              <div><dt>חיוב היום</dt><dd dir="ltr">₪0</dd></div>
            </dl>
            <p className="notice">זו גרסת הדגמה, ולכן אין כאן תשלום ולא נבקש פרטי אשראי. באתר האמיתי יופיע כאן מסך הסליקה.</p>
            <div className="row"><button className="btn">פתיחת המרחב שלי</button><button type="button" className="btn ghost" onClick={() => setStep(1)}>חזרה</button></div>
          </form>
        )}
      </div>
    </main>
  );
}
