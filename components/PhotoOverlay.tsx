"use client";

import { useEffect, useRef, useState } from "react";

type Photo = { src: string; alt: string };

export default function PhotoOverlay({ photos, className }: { photos: Photo[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const close = () => {
    const i = open;
    setOpen(null);
    if (i !== null) triggerRefs.current[i]?.focus();
  };

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <>
      <div className={className}>
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            ref={(el) => {
              triggerRefs.current[i] = el;
            }}
            onClick={() => setOpen(i)}
            className="block w-full overflow-hidden rounded-2xl shadow-xl"
            aria-label={`View full size: ${photo.alt}`}
          >
            <img src={photo.src} alt={photo.alt} className="aspect-video w-full object-cover" />
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={photos[open].alt}
          onClick={close}
          className="anim-fade fixed inset-0 z-50 flex items-center justify-center bg-night/90 p-6"
        >
          <img
            src={photos[open].src}
            alt={photos[open].alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl"
          />
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-5 top-5 rounded-full border-2 border-ice px-4 py-2 text-sm font-bold text-ice hover:bg-ice hover:text-night"
          >
            Close
          </button>
        </div>
      )}
    </>
  );
}
