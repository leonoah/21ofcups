"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { enterDemo } from "@/components/ui";
import { update } from "@/lib/store";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  return (
    <main id="main" className="split">
      <img src="/art/moon.jpg" alt="" />
      <div className="split-body">
        <form onSubmit={(e) => { e.preventDefault(); enterDemo(); if (email) update((s) => ({ user: s.user && { ...s.user, email } })); router.push("/home"); }}>
          <h1>טוב שחזרת</h1>
          <p>בגרסת ההדגמה כל כתובת תפתח את המרחב, בלי סיסמה.</p>
          <label>אימייל<input type="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com" /></label>
          <button className="btn">כניסה</button>
          <p className="fine">עוד לא מנויה? <Link href="/join">הצטרפות</Link></p>
        </form>
      </div>
    </main>
  );
}
