import Link from "next/link";
import { SpiralSun } from "@/components/SpiralSun";

export default function NotFound() {
  return <main id="main" className="gate"><SpiralSun className="gate-sun" /><h1>העמוד הזה לא כאן</h1><p>אולי הקישור השתנה.</p><Link className="btn" href="/">לעמוד הבית</Link></main>;
}
