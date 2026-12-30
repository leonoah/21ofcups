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
    <section className="card-band">
      <img src="/art/plum.jpg" alt="" loading="lazy" />
      <FlipCard card={today?.card ?? null} open={open} onOpen={() => setOpen(true)} />
      <div aria-live="polite">
        <h2>{open && today ? today.message : "הקלף של היום מחכה לך"}</h2>
        <p>{open && today ? today.card.question : "נשימה אחת, ואז לחיצה על הקלף תהפוך אותו."}</p>
        {open && <Link className="btn light" href="/daily-card">לפירוש המלא</Link>}
      </div>
    </section>
  );
}
