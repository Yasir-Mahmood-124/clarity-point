import type { SVGProps } from "react";

/**
 * Line icons from the design. Every icon draws with currentColor, so its
 * colour always comes from the surrounding text colour token.
 */

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & { size?: number };

function Svg({ size = 24, viewBox = "0 0 24 24", ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    />
  );
}

export function AssistantIcon(props: IconProps) {
  return (
    <Svg strokeWidth={1.8} {...props}>
      <path d="M12 8V5.2" />
      <circle cx="12" cy="3.4" r="1.5" fill="currentColor" stroke="none" />
      <rect x="4" y="8" width="16" height="12" rx="4.5" />
      <path d="M1.7 12.8v2.6M22.3 12.8v2.6M9.7 16.7h4.6" />
      <circle cx="9" cy="13.1" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="15" cy="13.1" r="1.4" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function ChatIcon(props: IconProps) {
  return (
    <Svg strokeWidth={1.9} {...props}>
      <path d="M3.5 7.5a4 4 0 0 1 4-4h9a4 4 0 0 1 4 4v5.5a4 4 0 0 1-4 4h-4.5l-4.8 3.7V17a3.9 3.9 0 0 1-3.7-4z" />
      <path d="M8 8.7h8M8 12h5" />
    </Svg>
  );
}

export function CloseIcon({ size = 18, ...props }: IconProps) {
  return (
    <Svg size={size} viewBox="0 0 18 18" strokeWidth={2.2} {...props}>
      <path d="M3 3l12 12M15 3L3 15" />
    </Svg>
  );
}

export function SendIcon({ size = 20, ...props }: IconProps) {
  return (
    <Svg size={size} viewBox="0 0 20 20" strokeWidth={2.2} {...props}>
      <path d="M10 16.5v-13M4.5 9L10 3.5 15.5 9" />
    </Svg>
  );
}

export function AlertIcon({ size = 20, ...props }: IconProps) {
  return (
    <Svg size={size} viewBox="0 0 20 20" strokeWidth={2} strokeLinejoin="miter" {...props}>
      <circle cx="10" cy="10" r="8" />
      <path d="M10 5.8v5M10 14v.1" />
    </Svg>
  );
}

export function PlusIcon({ size = 20, ...props }: IconProps) {
  return (
    <Svg size={size} viewBox="0 0 20 20" strokeWidth={2.2} {...props}>
      <path d="M4 10h12" />
      <path d="M10 4v12" />
    </Svg>
  );
}

export function MinusIcon({ size = 20, ...props }: IconProps) {
  return (
    <Svg size={size} viewBox="0 0 20 20" strokeWidth={2.2} {...props}>
      <path d="M4 10h12" />
    </Svg>
  );
}

/** Tick used inside filled round markers and checkboxes. */
export function CheckIcon({ size = 22, strokeWidth = 2.4, ...props }: IconProps) {
  return (
    <Svg size={size} viewBox="0 0 22 22" strokeWidth={strokeWidth} {...props}>
      <path d="M6.5 11.4l3.1 3.1 6-6.4" />
    </Svg>
  );
}

export function SunIcon({ size = 18, ...props }: IconProps) {
  return (
    <Svg size={size} strokeWidth={1.8} {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
    </Svg>
  );
}

export function MoonIcon({ size = 18, ...props }: IconProps) {
  return (
    <Svg size={size} strokeWidth={1.8} {...props}>
      <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" />
    </Svg>
  );
}

export function MonitorIcon({ size = 18, ...props }: IconProps) {
  return (
    <Svg size={size} strokeWidth={1.8} {...props}>
      <rect x="3" y="4" width="18" height="12.5" rx="2" />
      <path d="M8.5 20.5h7M12 16.5v4" />
    </Svg>
  );
}

/* Service category icons (content/catalogue.ts) */

export function BuildingIcon({ size = 24, ...props }: IconProps) {
  return (
    <Svg size={size} strokeWidth={1.7} {...props}>
      <path d="M4 21V5.5A1.5 1.5 0 0 1 5.5 4h8A1.5 1.5 0 0 1 15 5.5V21M15 10h3.5A1.5 1.5 0 0 1 20 11.5V21M2.5 21h19" />
      <path d="M7.5 8h1M10.5 8h1M7.5 11.5h1M10.5 11.5h1M7.5 15h1M10.5 15h1M17.5 14h.01M17.5 17.5h.01" />
    </Svg>
  );
}

export function PassportIcon({ size = 24, ...props }: IconProps) {
  return (
    <Svg size={size} strokeWidth={1.7} {...props}>
      <rect x="4.5" y="2.5" width="15" height="19" rx="2" />
      <circle cx="12" cy="10.5" r="3.5" />
      <path d="M8.5 10.5h7M12 7c-1.2 1.6-1.2 5.4 0 7M12 7c1.2 1.6 1.2 5.4 0 7M9 17.5h6" />
    </Svg>
  );
}

export function HomeIcon({ size = 24, ...props }: IconProps) {
  return (
    <Svg size={size} strokeWidth={1.7} {...props}>
      <path d="M3.5 10.5 12 3.5l8.5 7" />
      <path d="M5.5 9v10.5a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9" />
      <path d="M10 20.5V15a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5.5" />
    </Svg>
  );
}

export function HealthIcon({ size = 24, ...props }: IconProps) {
  return (
    <Svg size={size} strokeWidth={1.7} {...props}>
      <path d="M12 21s-8-4.6-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.4-8 11-8 11Z" />
      <path d="M12 9.5v5M9.5 12h5" />
    </Svg>
  );
}

export function BankIcon({ size = 24, ...props }: IconProps) {
  return (
    <Svg size={size} strokeWidth={1.7} {...props}>
      <path d="M3 9.5 12 4l9 5.5M4.5 9.5h15" />
      <path d="M6.5 9.5v8M10 9.5v8M14 9.5v8M17.5 9.5v8M3.5 20.5h17M4.5 17.5h15" />
    </Svg>
  );
}

export function CarIcon({ size = 24, ...props }: IconProps) {
  return (
    <Svg size={size} strokeWidth={1.7} {...props}>
      <path d="M5 16.5H3.5v-4l2-5A1.5 1.5 0 0 1 6.9 6.5h10.2a1.5 1.5 0 0 1 1.4 1l2 5v4H19" />
      <path d="M3.5 12.5h17M9 16.5h6" />
      <circle cx="7" cy="16.5" r="2" />
      <circle cx="17" cy="16.5" r="2" />
    </Svg>
  );
}

export function TrademarkIcon({ size = 24, ...props }: IconProps) {
  return (
    <Svg size={size} strokeWidth={1.7} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M7 9.5h4M9 9.5V15M12.5 15V9.5l2 3 2-3V15" />
    </Svg>
  );
}

export function StampIcon({ size = 24, ...props }: IconProps) {
  return (
    <Svg size={size} strokeWidth={1.7} {...props}>
      <path d="M9.5 13.5 9 9.8a3 3 0 1 1 6 0l-.5 3.7" />
      <path d="M5 13.5h14a1 1 0 0 1 1 1V17H4v-2.5a1 1 0 0 1 1-1ZM5.5 20.5h13" />
    </Svg>
  );
}

/* "Why choose us" reasons */

export function AwardIcon({ size = 24, ...props }: IconProps) {
  return (
    <Svg size={size} strokeWidth={1.7} {...props}>
      <circle cx="12" cy="9" r="5.5" />
      <path d="m8.6 13.4-1.6 7.1 5-2.6 5 2.6-1.6-7.1" />
    </Svg>
  );
}

export function GlobeIcon({ size = 24, ...props }: IconProps) {
  return (
    <Svg size={size} strokeWidth={1.7} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
    </Svg>
  );
}

export function LayersIcon({ size = 24, ...props }: IconProps) {
  return (
    <Svg size={size} strokeWidth={1.7} {...props}>
      <path d="m12 3.5 9 4.75-9 4.75-9-4.75 9-4.75Z" />
      <path d="m3 12.25 9 4.75 9-4.75M3 16.25 12 21l9-4.75" />
    </Svg>
  );
}

export function SpeedIcon({ size = 24, ...props }: IconProps) {
  return (
    <Svg size={size} strokeWidth={1.7} {...props}>
      <circle cx="12" cy="13" r="8" />
      <path d="M12 13 15.5 9.5M10 2.5h4M12 2.5V5" />
    </Svg>
  );
}

export function SlidersIcon({ size = 24, ...props }: IconProps) {
  return (
    <Svg size={size} strokeWidth={1.7} {...props}>
      <path d="M4 6.5h9M17 6.5h3M4 12h3M11 12h9M4 17.5h11M19 17.5h1" />
      <circle cx="15" cy="6.5" r="2" />
      <circle cx="9" cy="12" r="2" />
      <circle cx="17" cy="17.5" r="2" />
    </Svg>
  );
}

export function ShieldIcon({ size = 24, ...props }: IconProps) {
  return (
    <Svg size={size} strokeWidth={1.7} {...props}>
      <path d="M12 3 19.5 6v5.5c0 4.6-3.1 8.2-7.5 9.5-4.4-1.3-7.5-4.9-7.5-9.5V6L12 3Z" />
      <path d="m8.8 12.2 2.3 2.3 4.2-4.5" />
    </Svg>
  );
}

/**
 * "Done" illustration: a line of the file route ending in a ticked point.
 * The tone class sets the colour through currentColor.
 */
export function RouteDoneIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="132"
      height="26"
      viewBox="0 0 132 26"
      fill="none"
      strokeWidth="4"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M8 13h104" stroke="currentColor" />
      <circle cx="10" cy="13" r="8" fill="currentColor" />
      <circle cx="118" cy="13" r="10" fill="currentColor" />
      <path
        d="M113.5 13.2l3.2 3.2 5.8-6.2"
        stroke="var(--color-on-accent)"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
