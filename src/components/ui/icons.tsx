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
