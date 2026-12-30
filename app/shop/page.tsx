import type { Metadata } from "next";
import Link from "next/link";
import { CardArt } from "@/components/CardArt";
import { CARDS } from "@/lib/cards";

export const metadata: Metadata = { title: "החנות" };

export default function Shop() {
  return (
    <main id="main" className="shop">
      <div className="fan">{[18, 3, 21, 14, 9].map((id) => <CardArt key={id} card={CARDS[id]} />)}</div>
      <h1>חפיסה משלנו, בדרך</h1>
      <p>חפיסת טארוט בעיצוב 21ofcups עם פירושים אישיים, ואיתה יומנים ומארזים. החנות תיפתח בשלב הבא.</p>
      <Link className="btn light" href="/daily-card">בינתיים, הקלף של היום</Link>
    </main>
  );
}
