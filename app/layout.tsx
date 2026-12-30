import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/bellefair";
import "@fontsource-variable/assistant";
import "./globals.css";
import { WhatsApp } from "@/components/WhatsApp";
import { Footer, Header, TabBar } from "@/components/ui";

export const metadata: Metadata = {
  title: { default: "21ofcups | מרחב לחזור אלייך", template: "%s | 21ofcups" },
  description: "מרחב רוחני־דיגיטלי לנשים: קלף יומי, תרגול, ידע, ליווי אישי וקהילה במקום אחד.",
  robots: { index: false },
};
export const viewport: Viewport = { themeColor: "#4b1f32" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <body>
        <a className="skip" href="#main">דילוג לתוכן</a>
        <Header />
        {children}
        <Footer />
        <TabBar />
        <WhatsApp />
      </body>
    </html>
  );
}
