"use client";

import { useId, useRef } from "react";

import styles from "./FileRoute.module.css";
import { svgPart, useFileRoute, type FileRouteVariant } from "./useFileRoute";

interface FileRouteProps {
  variant: FileRouteVariant;
  children: React.ReactNode;
}

/**
 * Wraps a page and draws the "file line" through its section markers: a
 * route that fills in as the reader scrolls, like a file moving to handover.
 * Purely decorative, so it is hidden from assistive technology.
 */
export function FileRoute({ variant, children }: FileRouteProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  // useId output may contain characters that are not valid in url(#...)
  const clipId = `route-navy-${useId().replace(/[^\w-]/g, "")}`;
  useFileRoute(variant, rootRef, svgRef);

  return (
    <div ref={rootRef} className={styles.root}>
      {children}
      <svg ref={svgRef} className={styles.route} aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={clipId}>
            <rect {...{ [svgPart.clip]: "" }} x="0" y="0" width="0" height="0" />
          </clipPath>
        </defs>
        <path className={styles.track} {...{ [svgPart.track]: "" }} />
        <path className={styles.progress} {...{ [svgPart.progress]: "" }} />
        <g clipPath={`url(#${clipId})`}>
          <path className={styles.trackInverse} {...{ [svgPart.track]: "" }} />
          <path className={styles.progressInverse} {...{ [svgPart.progress]: "" }} />
        </g>
        <circle className={styles.head} {...{ [svgPart.head]: "" }} r="7" cx="-20" cy="-20" />
      </svg>
    </div>
  );
}
