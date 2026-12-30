import Link from "next/link";
import { HeroCard } from "@/components/HeroCard";
import { Wordmark } from "@/components/Logo";
import { SpiralSun } from "@/components/SpiralSun";
import { BowlTile, EnterDemoButton } from "@/components/ui";
import { PRICE } from "@/lib/content";

const INSIDE = [
  ["הקלף היומי", "קלף אחד לכל יום, עם פירוש אישי ושאלה לכתיבה.", "/daily-card"],
  ["ספריית התרגול", "יוגה, נשימה, מדיטציה וצלילי קערות. משלוש דקות ועד שיעור מלא.", "/practice"],
  ["ספריית הידע", "טארוט, ירח, נומרולוגיה, צ'אקרות וכתיבה, עם תרגילים להדפסה.", "/library"],
  ["הקהילה", "מרחב סגור לשאול, לשתף ולהתייעץ עם נשים נוספות.", "/community"],
  ["ליווי אישי", "קריאה בקלפים בשיחת זום, במועד שנוח לך.", "/guidance"],
];

export default function Landing() {
  return (
    <main id="main" className="landing">
      <section className="hero">
        <img className="hero-bg" src="/art/plum.jpg" alt="" fetchPriority="high" />
        <h1 className="hero-mark"><Wordmark /></h1>
        <div className="hero-body">
          <div className="hero-copy">
            <p className="hero-line">מרחב אחד<br />לחזור אלייך, כל יום</p>
            <p>קלף בבוקר, תרגול קצר, מחשבה לכתוב עליה ונשים לדבר איתן. בקצב שלך ובדרך שלך.</p>
            <div className="row"><Link className="btn light" href="/join">הצטרפות למרחב</Link><EnterDemoButton className="btn ghost-light">הצצה פנימה</EnterDemoButton></div>
          </div>
          <HeroCard />
        </div>
      </section>

      <section id="worlds" className="mosaic" aria-label="ארבעת העולמות">
        <div className="tile paper intro"><h2>ארבעה עולמות,<br />חוויה אחת</h2><p>לא עוד ספריית סרטונים. מקום שחוזרים אליו, כי בכל יום צריך משהו אחר.</p></div>
        <Link href="/practice" className="tile photo"><img src="/art/grass.jpg" alt="" loading="lazy" /><div><h3>גוף</h3><p>תנועה, יוגה, נשימה והרפיה.</p></div></Link>
        <Link href="/library" className="tile photo dark-text"><img src="/art/moon.jpg" alt="" loading="lazy" /><div><h3>נפש ותודעה</h3><p>למידה, מודעות וכתיבה אינטואיטיבית.</p></div></Link>
        <div className="tile brown"><SpiralSun className="tile-sun" /></div>
        <Link href="/daily-card" className="tile photo"><img src="/art/lantern.jpg" alt="" loading="lazy" /><div><h3>רוח</h3><p>טארוט, אנרגיה, אינטואיציה והשראה.</p></div></Link>
        <Link href="/community" className="tile photo"><img src="/art/ripples.jpg" alt="" loading="lazy" /><div><h3>קהילה</h3><p>שייכות, שיתוף ותמיכה.</p></div></Link>
      </section>

      <section id="inside" className="inside">
        <h2>מה מחכה בפנים</h2>
        <ul>{INSIDE.map(([t, d, href]) => <li key={href}><Link href={href}><h3>{t}</h3><p>{d}</p></Link></li>)}</ul>
      </section>

      <section className="sound">
        <BowlTile />
        <div>
          <h2>רגע של צליל</h2>
          <p>קערה טיבטית ממשיכה לצלצל הרבה אחרי ההקשה. אפשר להקיש עליה עכשיו, לעצום עיניים ולהישאר עד שהצליל נעלם.</p>
          <p>בספרייה מחכים תרגולי Sound Healing שלמים, ובליווי האישי אפשר לשלב קלפים וקערות באותה שיחה.</p>
          <Link className="btn" href="/guidance">ליווי אישי עם נויה</Link>
        </div>
      </section>

      <section id="membership" className="membership">
        <img src="/art/flower.jpg" alt="" loading="lazy" />
        <div className="offer">
          <h2>מנוי אחד, הכול פתוח</h2>
          <p className="price"><span dir="ltr">₪{PRICE}</span> לחודש</p>
          <p>הקלף היומי, כל התרגולים, ספריית הידע והקהילה. שיחות אישיות נקבעות בנפרד. אפשר לעצור בכל חודש.</p>
          <Link className="btn" href="/join">הצטרפות למרחב</Link>
          <p className="fine">מחיר לדוגמה, לצורך ההדגמה בלבד.</p>
        </div>
      </section>
    </main>
  );
}
