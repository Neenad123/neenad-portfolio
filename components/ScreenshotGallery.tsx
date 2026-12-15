"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { createPortal } from "react-dom";

export type GalleryShot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export default function ScreenshotGallery({
  shots,
  masonry = false,
}: {
  shots: GalleryShot[];
  masonry?: boolean;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const close = useCallback(() => {
    setIndex(null);
    setZoom(false);
    window.setTimeout(() => lastTrigger.current?.focus(), 30);
  }, []);

  const step = useCallback(
    (dir: number) => {
      setZoom(false);
      setIndex((i) => (i === null ? i : (i + dir + shots.length) % shots.length));
    },
    [shots.length]
  );

  useEffect(() => {
    if (index === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  const shot = index !== null ? shots[index] : null;

  return (
    <>
      <div className={`shots ${masonry ? "masonry" : ""}`}>
        {shots.map((s, i) => (
          <figure key={s.src}>
            <button
              type="button"
              className="shot-btn"
              aria-label={`Enlarge screenshot: ${s.alt}`}
              onClick={(e) => {
                lastTrigger.current = e.currentTarget;
                setIndex(i);
              }}
            >
              <Image
                src={s.src}
                alt={s.alt}
                width={s.width}
                height={s.height}
                sizes="(max-width: 1024px) 100vw, 900px"
                quality={90}
              />
              <span className="zoom">
                <ZoomIn size={12} aria-hidden="true" />
                Click to enlarge
              </span>
            </button>
            <figcaption className="shot-cap">{s.caption}</figcaption>
          </figure>
        ))}
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {shot && index !== null && (
          <motion.div
            className="lb"
            role="dialog"
            aria-modal="true"
            aria-label={`Screenshot ${index + 1} of ${shots.length}: ${shot.alt}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="lb-top">
              <span>
                Screenshot {String(index + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}
              </span>
              <button
                ref={closeRef}
                type="button"
                className="lb-close"
                aria-label="Close enlarged screenshot"
                onClick={close}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div
              className={`lb-stage ${zoom ? "is-zoomed" : ""}`}
              onClick={(e) => {
                if (e.target === e.currentTarget) setZoom((z) => !z);
              }}
            >
              <img
                key={shot.src}
                src={shot.src}
                alt={shot.alt}
                className="lb-img"
                onClick={() => setZoom((z) => !z)}
              />
            </div>

            <div className="lb-foot">
              <p className="lb-cap">{shot.caption}</p>
              <div className="lb-actions">
                <button
                  type="button"
                  className="lb-btn"
                  onClick={() => setZoom((z) => !z)}
                  aria-pressed={zoom}
                >
                  <ZoomIn size={12} aria-hidden="true" />
                  {zoom ? "Fit to screen" : "Zoom in"}
                </button>
                {shots.length > 1 && (
                  <>
                    <button type="button" className="lb-btn" onClick={() => step(-1)} aria-label="Previous screenshot">
                      <ChevronLeft size={13} aria-hidden="true" />
                      Prev
                    </button>
                    <button type="button" className="lb-btn" onClick={() => step(1)} aria-label="Next screenshot">
                      Next
                      <ChevronRight size={13} aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
