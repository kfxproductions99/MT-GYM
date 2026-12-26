"use client";

import { Expand, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useScrollEngine } from "@/components/providers/LenisProvider";
import { useReveal } from "@/components/ui/useReveal";
import { GALLERY_PHOTOS, type GalleryPhoto } from "@/lib/gymPhotos";
import { ZoneHeader } from "./ZoneHeader";

const CATEGORIES = ["All", ...GALLERY_PHOTOS.map((g) => g.category)];

export function GalleryZone() {
  const root = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { setScrollLocked } = useScrollEngine();
  useReveal(root);

  const [filter, setFilter] = useState("All");
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  const visible = filter === "All" ? GALLERY_PHOTOS : GALLERY_PHOTOS.filter((g) => g.category === filter);

  const openPhoto = (photo: GalleryPhoto) => {
    setActivePhoto(photo);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      setScrollLocked(true);
    }
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      setScrollLocked(false);
      setActivePhoto(null);
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, [setScrollLocked]);

  return (
    <section
      ref={root}
      id="zone-gallery"
      data-zone="5"
      aria-labelledby="gallery-title"
      className="relative px-5 py-28 md:px-10 md:py-36 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px] lg:pr-24">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <ZoneHeader
            number="06"
            kicker="Gym Gallery"
            id="gallery-title"
            title={
              <>
                Inside the <br />
                <span className="text-electric drop-shadow-[0_0_24px_rgba(0,163,255,0.45)]">
                  training floor.
                </span>
              </>
            }
          >
            <p>
              Real athletic spaces: heavy dumbbells, barbell stations, cable &amp; leg machines, cardio treadmills, and
              focused strength sessions.
            </p>
          </ZoneHeader>

          {/* Filter pills */}
          <div data-reveal className="flex flex-wrap gap-2" role="tablist" aria-label="Filter gym gallery">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition ${
                    active
                      ? "bg-electric font-semibold text-charcoal shadow-[0_0_16px_rgba(0,163,255,0.65)]"
                      : "border border-electric/20 bg-navy/70 text-ash hover:border-electric/50 hover:text-bone"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => openPhoto(photo)}
              className="glass group relative flex flex-col overflow-hidden rounded-2xl text-left transition duration-300 hover:-translate-y-1 hover:border-electric/65 hover:shadow-[0_24px_60px_-24px_rgba(0,163,255,0.55)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="size-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/15 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute left-4 top-4 rounded-full border border-electric/35 bg-charcoal/80 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-electric-soft backdrop-blur">
                  {photo.category}
                </span>
                <span className="absolute right-4 top-4 grid size-8 place-items-center rounded-full border border-bone/20 bg-charcoal/70 text-bone opacity-0 transition group-hover:opacity-100">
                  <Expand className="size-4" aria-hidden="true" />
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-2xl font-extrabold uppercase tracking-wide text-bone">
                  {photo.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ash">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      <dialog
        ref={dialogRef}
        className="glass-strong m-auto w-[min(94vw,56rem)] overflow-hidden rounded-3xl p-0 text-bone backdrop:bg-black/85"
        aria-labelledby="gallery-lightbox-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current.close();
        }}
      >
        {activePhoto && (
          <div>
            <div className="relative aspect-[16/10] w-full bg-charcoal">
              <img src={activePhoto.src} alt={activePhoto.alt} className="size-full object-cover" />
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="absolute right-4 top-4 grid size-10 place-items-center rounded-full border border-bone/25 bg-charcoal/80 text-bone transition hover:border-electric"
                aria-label="Close image preview"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="flex flex-col gap-1 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="hud-label text-electric-soft">{activePhoto.category}</p>
                <h3 id="gallery-lightbox-title" className="font-display text-3xl font-extrabold uppercase">
                  {activePhoto.title}
                </h3>
                <p className="mt-1 text-sm text-ash">{activePhoto.caption}</p>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
