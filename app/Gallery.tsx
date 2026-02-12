"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./homepage.module.css";

type Img = { src: string; alt: string };

function Overlay({
  src,
  alt,
  onClose,
}: {
  src: string;
  alt: string;
  onClose: () => void;
}) {
  const [closing, setClosing] = useState(false);

  const handleClose = () => {
    if (closing) return;
    setClosing(true);
    setTimeout(onClose, 200);
  };

  // Portal prevents issues with transforms/masks in ancestors.
  return createPortal(
    <>
      <button
        type="button"
        className={`${styles.galleryOverlayBackdrop} ${
          closing ? styles.galleryOverlayBackdropClosing : ""
        }`}
        aria-label="Close image preview"
        onClick={handleClose}
      />
      <img
        className={`${styles.galleryOverlayImg} ${
          closing ? styles.galleryOverlayImgClosing : ""
        }`}
        src={src}
        alt={alt}
        onClick={handleClose}
      />
    </>,
    document.body
  );
}

export function Gallery({
  drawings,
  gundamKits,
}: Readonly<{
  drawings: Img[];
  gundamKits: Img[];
}>) {
  const [selected, setSelected] = useState<Img | null>(null);

  const drawingsLoop = useMemo(() => [...drawings, ...drawings], [drawings]);
  const gundamLoop = useMemo(() => [...gundamKits, ...gundamKits], [gundamKits]);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <>
      <h1 className={styles.galleryTitle}>Gallery</h1>

      <div className={styles.galleryGroup}>
        <h3 className={styles.galleryHeading}>Drawings</h3>
        <div className={`${styles.slider} ${styles.sliderSlow}`}>
          <div className={styles.sliderTrack}>
            {drawingsLoop.map((img, idx) => (
              <button
                type="button"
                className={`${styles.slide} ${styles.slideButton}`}
                key={`drawing-${idx}`}
                onClick={() => setSelected(img)}
                aria-label={`Open ${img.alt}`}
              >
                <img className={styles.thumb} src={img.src} alt={img.alt} loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.galleryGroup}>
        <h3 className={styles.galleryHeading}>Gundam Model Kits</h3>
        <div className={`${styles.slider} ${styles.sliderFast}`}>
          <div className={styles.sliderTrack}>
            {gundamLoop.map((img, idx) => (
              <button
                type="button"
                className={`${styles.slide} ${styles.slideButton}`}
                key={`gundam-${idx}`}
                onClick={() => setSelected(img)}
                aria-label={`Open ${img.alt}`}
              >
                <img className={styles.thumb} src={img.src} alt={img.alt} loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {selected ? (
        <Overlay src={selected.src} alt={selected.alt} onClose={() => setSelected(null)} />
      ) : null}
    </>
  );
}

