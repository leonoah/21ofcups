"use client";

import Link from "next/link";
import { useState } from "react";
import { dateKey } from "@/lib/date";
import { cardFor, useReady, useStore } from "@/lib/store";
import { FlipCard } from "./ui";

export function HeroCard() {
  const ready = useReady();
  const s = useStore();
  const [open, setOpen] = useState(false);
  const today = ready ? cardFor(s, dateKey()) : null;
  return (
    <div className="hero-card">
      <FlipCard card={today?.card ?? null} open={open} onOpen={() => setOpen(true)} />
      <p aria-live="polite">{open && today ? <>{today.message} <Link href="/daily-card">לפירוש המלא</Link></> : "הקלף של היום מחכה. לחיצה תהפוך אותו."}</p>
    </div>
  );
}
