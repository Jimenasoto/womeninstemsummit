"use client";

import Image from "next/image";
import { useState } from "react";
import { Modal } from "@/components/Modal";
import type { Speaker } from "@/content/speakers";

function Initials({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span className="font-display font-black text-3xl text-violet" aria-hidden="true">
      {initials}
    </span>
  );
}

export function SpeakerCard({ speaker }: { speaker: Speaker }) {
  const [open, setOpen] = useState(false);

  if (!speaker.announced || !speaker.name) {
    return (
      <div className="rounded-3xl bg-surface-warm border-2 border-dashed border-ink/15 aspect-[4/5] flex flex-col items-center justify-center gap-3 text-center px-4">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="w-8 h-8 text-ink-muted" fill="none" stroke="currentColor" strokeWidth={1.75}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" strokeLinecap="round" />
        </svg>
        <p className="font-display font-bold text-ink">Revealing Soon</p>
        <p className="text-xs text-ink-muted">A speaker will be announced here</p>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group text-left rounded-3xl bg-surface shadow-[0_1px_3px_rgba(42,27,94,0.1),0_8px_24px_rgba(42,27,94,0.06)] overflow-hidden w-full"
      >
        <div className="aspect-[4/5] bg-surface-warm flex items-center justify-center overflow-hidden">
          {speaker.photo ? (
            <Image
              src={speaker.photo}
              alt={speaker.name}
              width={320}
              height={400}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <Initials name={speaker.name} />
          )}
        </div>
        <div className="p-4">
          <p className="font-display font-bold text-ink">{speaker.name}</p>
          <p className="text-sm text-ink-muted">
            {speaker.title}
            {speaker.company ? ` · ${speaker.company}` : ""}
          </p>
        </div>
      </button>

      <Modal open={open} onClose={() => setOpen(false)} title={speaker.name}>
        <p className="text-sm font-bold text-ink-muted mb-4">
          {speaker.title}
          {speaker.company ? ` · ${speaker.company}` : ""}
        </p>
        <p className="text-ink leading-relaxed">{speaker.bio}</p>
      </Modal>
    </>
  );
}
