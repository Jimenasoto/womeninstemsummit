"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { GalleryPhoto } from "@/content/gallery";

export function Lightbox({ photos }: { photos: GalleryPhoto[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeIndex !== null && !dialog.open) dialog.showModal();
    if (activeIndex === null && dialog.open) dialog.close();
  }, [activeIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => setActiveIndex(null);
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowRight") setActiveIndex((i) => (i === null ? i : (i + 1) % photos.length));
      if (e.key === "ArrowLeft")
        setActiveIndex((i) => (i === null ? i : (i - 1 + photos.length) % photos.length));
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, photos.length]);

  function handleBackdropClick(e: MouseEvent<HTMLDialogElement>) {
    if (e.target === dialogRef.current) dialogRef.current?.close();
  }

  const active = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setActiveIndex(i)}
            className="group rounded-3xl overflow-hidden aspect-[4/3]"
            aria-label={`Open photo ${i + 1} of ${photos.length}: ${photo.alt}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={600}
              height={450}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Photo viewer"
        onClick={handleBackdropClick}
        className="m-auto border-0 p-0 rounded-3xl bg-transparent max-w-[92vw] max-h-[88vh] backdrop:bg-ink/80 backdrop:backdrop-blur-sm"
      >
        {active && (
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl max-w-[92vw] max-h-[80vh] flex flex-col bg-surface">
              <Image
                src={active.src}
                alt={active.alt}
                width={1200}
                height={900}
                className="w-auto h-auto max-w-[92vw] max-h-[calc(80vh-0.875rem)] object-contain"
              />
              <div
                className="h-3.5 bg-gradient-to-r from-magenta via-purple to-violet"
                aria-hidden="true"
              />
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close photo viewer"
              className="absolute -top-3 -right-3 sm:top-3 sm:right-3 w-10 h-10 rounded-full bg-surface text-ink flex items-center justify-center shadow-lg"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveIndex((i) => (i === null ? i : (i - 1 + photos.length) % photos.length))}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface/90 text-ink flex items-center justify-center shadow-lg"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((i) => (i === null ? i : (i + 1) % photos.length))}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface/90 text-ink flex items-center justify-center shadow-lg"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </>
            )}

            <p className="sr-only" aria-live="polite">
              Photo {(activeIndex ?? 0) + 1} of {photos.length}: {active.alt}
            </p>
          </div>
        )}
      </dialog>
    </>
  );
}
