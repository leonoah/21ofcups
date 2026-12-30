import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = { title: { default: "ספריית הידע | 21ofcups", template: "%s | 21ofcups" } };

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
