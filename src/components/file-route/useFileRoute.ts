"use client";

import { useEffect, type RefObject } from "react";

import {
  EMPTY_BOX,
  homeRoute,
  lengthAtY,
  nearestLength,
  pageRoute,
  roundedPath,
  samplePath,
  type Box,
  type PathSample,
  type Point,
} from "@/lib/file-route/geometry";
import { ACTIVE_ATTR, routeSelector } from "@/lib/file-route/markers";

export type FileRouteVariant = "home" | "page";

/** Hooks used inside the route's SVG. */
export const svgPart = {
  track: "data-track",
  progress: "data-progress",
  head: "data-head",
  clip: "data-clip",
} as const;

/** How far down the viewport the "reading line" sits. */
const READING_LINE = 0.62;
/** Short pages draw the full line straight away. */
const SHORT_PAGE_RATIO = 0.65;
const WIDE_MIN_WIDTH = 1024;
/** Smoothing time constant for the drawing animation, in ms. */
const EASE_MS = 130;

interface Layout {
  sizeKey: string;
  length: number;
  end: Point;
  samples: PathSample[];
  points: Array<{ element: Element; at: number }>;
}

/**
 * Measures the page, draws the file line through its markers and advances
 * it with the reader's scroll position.
 */
export function useFileRoute(
  variant: FileRouteVariant,
  rootRef: RefObject<HTMLDivElement | null>,
  svgRef: RefObject<SVGSVGElement | null>,
) {
  useEffect(() => {
    const root = rootRef.current;
    const svg = svgRef.current;
    if (!root || !svg) return;
    const head = svg.querySelector<SVGCircleElement>(`[${svgPart.head}]`);
    const clipRect = svg.querySelector<SVGRectElement>(`[${svgPart.clip}]`);
    const tracks = Array.from(svg.querySelectorAll<SVGPathElement>(`[${svgPart.track}]`));
    const progress = Array.from(svg.querySelectorAll<SVGPathElement>(`[${svgPart.progress}]`));
    if (!head || !clipRect || progress.length === 0) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let layout: Layout | null = null;
    let current = 0;
    let target = 0;
    let drawn = false;
    let frame = 0;
    let lastTime = 0;

    const sizeKey = () => `${root.offsetWidth}x${root.offsetHeight}`;

    const measure = () => {
      const rootRect = root.getBoundingClientRect();
      const scale = root.offsetWidth / rootRect.width;
      const box = (element: Element | null): Box => {
        if (!element) return EMPTY_BOX;
        const rect = element.getBoundingClientRect();
        return {
          x: (rect.left - rootRect.left) * scale,
          y: (rect.top - rootRect.top) * scale,
          w: rect.width * scale,
          h: rect.height * scale,
        };
      };
      const mid = (element: Element | null): Point => {
        const b = box(element);
        return [b.x + b.w / 2, b.y + b.h / 2];
      };
      return { box, mid };
    };

    const alignStations = (box: (element: Element | null) => Box) => {
      root.querySelectorAll<HTMLElement>(routeSelector.aligned).forEach((station) => {
        const parent = station.parentElement;
        const heading = parent?.querySelector("h1, h2");
        if (!parent || !heading) return;
        const lineHeight = parseFloat(getComputedStyle(heading).lineHeight) || 0;
        station.style.top = `${box(heading).y - box(parent).y + (lineHeight - station.offsetHeight) / 2}px`;
      });
    };

    const routePoints = (measureFns: ReturnType<typeof measure>): Point[] | null => {
      const { box, mid } = measureFns;
      const query = (selector: string) => root.querySelector(selector);
      const end = query(routeSelector.end);
      const firstStation = query(routeSelector.station);
      if (!end || !firstStation) return null;
      const wide = window.innerWidth >= WIDE_MIN_WIDTH;
      const unit = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16 || 1;

      if (variant === "home") {
        return homeRoute({
          wide,
          unit,
          hero: box(query(routeSelector.hero)),
          visual: box(query(routeSelector.visual)),
          startCard: box(query(routeSelector.start)),
          firstStation: mid(firstStation),
          endStation: mid(query(routeSelector.endStation) ?? firstStation),
          nodes: Array.from(root.querySelectorAll(routeSelector.node), mid),
          endSection: box(query(routeSelector.endSection)),
          mark: box(query(routeSelector.mark)),
          end: mid(end),
        });
      }

      return pageRoute({
        wide,
        unit,
        firstStation: mid(firstStation),
        endSection: box(query(routeSelector.endSection)),
        endInner: box(query(routeSelector.endInner)),
        mark: box(query(routeSelector.mark)),
        end: mid(end),
      });
    };

    const draw = () => {
      if (!layout) return;
      const length = Math.min(current, layout.length);
      for (const path of progress) {
        path.style.strokeDasharray = `${length} ${layout.length + 10}`;
        path.style.visibility = length < 1 ? "hidden" : "visible";
      }
      const point = progress[0].getPointAtLength(length);
      head.setAttribute("cx", String(point.x));
      head.setAttribute("cy", String(point.y));
      head.style.visibility = length < 1 || length > layout.length - 2 ? "hidden" : "visible";
      for (const { element, at } of layout.points) {
        element.toggleAttribute(ACTIVE_ATTR, length >= at - 8);
      }
    };

    const tick = (time: number) => {
      const elapsed = lastTime ? Math.min(50, time - lastTime) : 16;
      lastTime = time;
      current += (target - current) * (1 - Math.exp(-elapsed / EASE_MS));
      if (Math.abs(target - current) < 0.6) current = target;
      draw();
      frame = current === target ? 0 : requestAnimationFrame(tick);
    };

    const update = () => {
      if (!layout) return;
      if (layout.sizeKey !== sizeKey()) {
        build();
        return;
      }
      const rootRect = root.getBoundingClientRect();
      const scale = root.offsetWidth / rootRect.width;
      const viewport = window.innerHeight;
      const readingY = (viewport * READING_LINE - rootRect.top) * scale;
      const showAll =
        reduceMotion || viewport * scale >= root.offsetHeight * SHORT_PAGE_RATIO || readingY >= layout.end[1];
      target = showAll ? layout.length : lengthAtY(layout.samples, readingY);

      if (reduceMotion || !drawn) {
        drawn = true;
        current = target;
        draw();
        return;
      }
      if (!frame) {
        lastTime = 0;
        frame = requestAnimationFrame(tick);
      }
    };

    function build() {
      if (!root || !root.offsetWidth || !clipRect) return;
      const fns = measure();
      alignStations(fns.box);
      const points = routePoints(fns);
      if (!points) {
        layout = null;
        return;
      }

      const d = roundedPath(points);
      for (const path of [...tracks, ...progress]) path.setAttribute("d", d);

      const navy = fns.box(root.querySelector(routeSelector.navy));
      clipRect.setAttribute("x", String(navy.x));
      clipRect.setAttribute("y", String(navy.y));
      clipRect.setAttribute("width", String(navy.w));
      clipRect.setAttribute("height", String(navy.h));

      const samples = samplePath(progress[0]);
      layout = {
        sizeKey: sizeKey(),
        length: progress[0].getTotalLength(),
        end: points[points.length - 1],
        samples,
        points: Array.from(root.querySelectorAll(routeSelector.point), (element) => ({
          element,
          at: nearestLength(samples, fns.mid(element)),
        })),
      };
      update();
    }

    const onScroll = () => update();
    const onResize = () => build();
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(root);
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("load", onResize);
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) build();
    });
    build();

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
    };
  }, [variant, rootRef, svgRef]);
}
