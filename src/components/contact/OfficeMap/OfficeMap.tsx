"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { buttonClassName } from "@/components/ui/Button/Button";
import { MinusIcon, PlusIcon } from "@/components/ui/icons";
import { siteConfig } from "@/config/site";
import { contactContent } from "@/content/contact";
import { brandImages } from "@/content/images";

import { MapArt } from "./MapArt";
import styles from "./OfficeMap.module.css";

const ZOOM_LEVELS = [1, 1.35, 1.8] as const;
const COPIED_MS = 2200;

/** The office on an illustrated map, with zoom, directions and a copyable address. */
export function OfficeMap() {
  const { office } = contactContent;
  const [zoom, setZoom] = useState(0);
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.office.copyText);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), COPIED_MS);
    } catch {
      // Clipboard access refused: the address is visible to copy by hand
    }
  };

  const atMax = zoom === ZOOM_LEVELS.length - 1;
  const atMin = zoom === 0;

  return (
    <div className={styles.map} style={{ "--zoom": ZOOM_LEVELS[zoom] } as React.CSSProperties}>
      <MapArt className={styles.art} />
      <span className={styles.ring} aria-hidden="true" />
      <span className={styles.pin}>
        <Image src={brandImages.mark.src} alt={office.pinAlt} sizes="78px" />
      </span>

      <div className={styles.zoom}>
        <button
          type="button"
          aria-label="Zoom in"
          aria-disabled={atMax || undefined}
          onClick={() => !atMax && setZoom(zoom + 1)}
        >
          <PlusIcon />
        </button>
        <button
          type="button"
          aria-label="Zoom out"
          aria-disabled={atMin || undefined}
          onClick={() => !atMin && setZoom(zoom - 1)}
        >
          <MinusIcon />
        </button>
      </div>

      <div className={styles.place}>
        <h2 className={styles.title}>{office.title}</h2>
        <p className={styles.address}>
          {siteConfig.office.lines.map((line, index) => (
            <span key={line}>
              {index > 0 && <br />}
              {line}
            </span>
          ))}
        </p>
        <p className={styles.note}>{office.note}</p>
        <div className={styles.actions}>
          <a
            className={buttonClassName({}, styles.action)}
            href={siteConfig.office.directionsUrl}
            target="_blank"
            rel="noopener"
          >
            {office.directions}
          </a>
          <button type="button" className={buttonClassName({ variant: "secondary" }, styles.action)} onClick={copyAddress}>
            <span aria-live="polite">{copied ? office.copied : office.copy}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
