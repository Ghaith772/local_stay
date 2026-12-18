"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { formatNumber } from "@/lib/apartments";

export function PropertyGallery({ images, subject = "إقامة مفروشة" }: { images: readonly string[]; subject?: string }) {
  const headingId = useId();
  const viewerId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [unavailable, setUnavailable] = useState<string[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const available = images.filter((src) => !unavailable.includes(src));
  const [cover, ...additional] = available;
  const activeIndex = active ? available.indexOf(active) : -1;
  const viewedImage = activeIndex < 0 ? cover : available[activeIndex];

  function openViewer(src: string, button: HTMLButtonElement) {
    opener.current = button;
    setActive(src);
    dialog.current?.showModal();
  }

  function closeViewer() {
    setActive(null);
    opener.current?.focus();
  }

  function move(step: number) {
    if (available.length < 2) return;
    const index = Math.max(0, activeIndex);
    setActive(available[(index + step + available.length) % available.length]);
  }

  function handleKeys(event: KeyboardEvent<HTMLDialogElement>) {
    if (available.length < 2 || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? 1 : -1);
  }

  function markUnavailable(src: string) {
    setUnavailable((previous) => previous.includes(src) ? previous : [...previous, src]);
  }

  return (
    <section className="property-gallery" aria-labelledby={headingId}>
      <h2 id={headingId} className="sr-only">صور الإقامة</h2>
      {cover ? (
        <figure className={additional.length ? "property-gallery-grid" : "property-gallery-grid property-gallery-single"}>
          <button type="button" className="property-gallery-frame property-gallery-cover" aria-label="تكبير الصورة التوضيحية" onClick={(event) => openViewer(cover, event.currentTarget)}>
            <Image
              src={cover}
              alt=""
              fill
              preload
              sizes={additional.length
                ? "(min-width: 80rem) 830px, (min-width: 48rem) 65vw, 93vw"
                : "(min-width: 60rem) 880px, 93vw"}
              onError={() => markUnavailable(cover)}
            />
            <span className="property-photo-zoom"><GalleryIcon /> تكبير الصورة</span>
          </button>
          {additional.length > 0 ? (
            <div className="property-gallery-previews">
              {additional.slice(0, 2).map((src, index) => (
                <button key={src} type="button" className="property-gallery-frame" aria-label={`فتح الصورة التوضيحية ${formatNumber(index + 2)}`} onClick={(event) => openViewer(src, event.currentTarget)}>
                  <Image src={src} alt="" fill sizes="(min-width: 80rem) 400px, (min-width: 48rem) 34vw, 46vw" onError={() => markUnavailable(src)} />
                </button>
              ))}
              {additional.length > 2 ? (
                <button className="property-gallery-all" type="button" onClick={(event) => openViewer(cover, event.currentTarget)}>
                  عرض كل الصور ({formatNumber(available.length)})
                </button>
              ) : null}
            </div>
          ) : null}
          <figcaption className="property-gallery-caption">
            {`${additional.length ? "صور توضيحية" : "صورة توضيحية"} ل${subject}.`}
          </figcaption>
        </figure>
      ) : (
        <div className="property-gallery-missing">
          <GalleryIcon />
          <p>لا تتوفر صور لهذا النموذج حالياً</p>
        </div>
      )}

      <dialog ref={dialog} className="property-gallery-dialog" aria-labelledby={viewerId} onClose={closeViewer} onKeyDown={handleKeys}>
        <div className="property-viewer-top">
          <h2 id={viewerId}>صور توضيحية</h2>
          <form method="dialog"><button className="property-viewer-button" type="submit">إغلاق <span aria-hidden="true">×</span></button></form>
        </div>
        {active && viewedImage ? (
          <div className="property-viewer-image">
            <Image key={viewedImage} src={viewedImage} alt={`مشهد توضيحي ل${subject}`} fill sizes="(min-width: 64rem) 60vw, 94vw" onError={() => markUnavailable(viewedImage)} />
          </div>
        ) : <p className="property-viewer-missing">الصورة غير متوفرة</p>}
        {available.length > 1 ? (
          <div className="property-viewer-controls">
            <button type="button" className="property-viewer-button" onClick={() => move(-1)}>السابقة</button>
            <p aria-live="polite">{formatNumber(Math.max(0, activeIndex) + 1)} من {formatNumber(available.length)}</p>
            <button type="button" className="property-viewer-button" onClick={() => move(1)}>التالية</button>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}

function GalleryIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" />
      <path d="m8 16 3-4 2 2 2-3 2 5z" />
    </svg>
  );
}
