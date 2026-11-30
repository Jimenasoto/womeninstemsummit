"use client";

import { useState } from "react";
import { Modal } from "@/components/Modal";
import type { WorkshopSlot } from "@/content/schedule";

export function WorkshopSlotCard({ slot }: { slot: WorkshopSlot }) {
  const [open, setOpen] = useState(false);

  if (slot.status === "tba") {
    return (
      <div className="rounded-2xl border-2 border-dashed border-ink/15 bg-surface-warm px-4 py-3 text-center">
        <p className="text-xs font-bold uppercase tracking-wide text-ink-muted">
          Workshop
        </p>
        <p className="font-display font-bold text-ink">To Be Announced</p>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full rounded-2xl bg-surface px-4 py-3 text-left shadow-[0_1px_3px_rgba(42,27,94,0.1)] hover:shadow-[0_8px_24px_rgba(42,27,94,0.1)] transition-shadow"
      >
        <p className="text-xs font-bold uppercase tracking-wide text-magenta-deep">
          {slot.hostCompany}
        </p>
        <p className="font-display font-bold text-ink leading-snug">{slot.title}</p>
      </button>

      <Modal open={open} onClose={() => setOpen(false)} title={slot.title ?? "Workshop"}>
        {slot.hostCompany && (
          <p className="text-sm font-bold text-ink-muted mb-4">Hosted by {slot.hostCompany}</p>
        )}
        <p className="text-ink leading-relaxed">{slot.description}</p>
      </Modal>
    </>
  );
}
