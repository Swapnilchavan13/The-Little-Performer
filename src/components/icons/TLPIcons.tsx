import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  className?: string;
}

// Theatre Mask Icon (Acting & Expression)
export function MaskIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M24 6C14 6 8 14 8 22C8 30 14 40 24 40C34 40 40 30 40 22C40 14 34 6 24 6Z"
        fill="hsl(var(--tlp-yellow))"
        stroke="hsl(var(--tlp-charcoal))"
        strokeWidth="2"
      />
      <circle cx="16" cy="20" r="3" fill="hsl(var(--tlp-charcoal))" />
      <circle cx="32" cy="20" r="3" fill="hsl(var(--tlp-charcoal))" />
      <path
        d="M16 30C18 34 22 36 24 36C26 36 30 34 32 30"
        stroke="hsl(var(--tlp-charcoal))"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M24 36V40"
        stroke="hsl(var(--tlp-charcoal))"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Musical Note Icon (Music & Rhythm)
export function MusicNoteIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M18 38C21.3137 38 24 35.3137 24 32V12L38 8V28"
        stroke="hsl(var(--tlp-coral))"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="18"
        cy="34"
        r="6"
        fill="hsl(var(--tlp-coral))"
      />
      <circle
        cx="34"
        cy="30"
        r="5"
        fill="hsl(var(--tlp-blue))"
      />
      <path
        d="M24 12L38 8"
        stroke="hsl(var(--tlp-coral))"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Decorative music notes */}
      <circle cx="10" cy="16" r="2" fill="hsl(var(--tlp-yellow))" />
      <circle cx="42" cy="18" r="2" fill="hsl(var(--tlp-purple))" />
    </svg>
  );
}

// Curtain/Stage Icon (Movement & Dance)
export function CurtainIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Stage top bar */}
      <rect x="4" y="6" width="40" height="4" rx="2" fill="hsl(var(--tlp-charcoal))" />
      {/* Left curtain */}
      <path
        d="M6 10C6 10 8 20 6 28C4 36 10 42 10 42L18 40C18 40 14 32 16 24C18 16 14 10 14 10"
        fill="hsl(var(--tlp-coral))"
        stroke="hsl(var(--tlp-charcoal))"
        strokeWidth="1.5"
      />
      {/* Right curtain */}
      <path
        d="M42 10C42 10 40 20 42 28C44 36 38 42 38 42L30 40C30 40 34 32 32 24C30 16 34 10 34 10"
        fill="hsl(var(--tlp-coral))"
        stroke="hsl(var(--tlp-charcoal))"
        strokeWidth="1.5"
      />
      {/* Center figure dancing */}
      <circle cx="24" cy="22" r="4" fill="hsl(var(--tlp-blue))" />
      <path
        d="M24 26V34M20 30L24 34L28 30M20 38L24 34L28 38"
        stroke="hsl(var(--tlp-blue))"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Magic Wand/Sparkle Icon (Storytelling)
export function MagicWandIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Wand */}
      <path
        d="M8 40L32 16"
        stroke="hsl(var(--tlp-yellow))"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Wand tip */}
      <circle cx="34" cy="14" r="4" fill="hsl(var(--tlp-yellow))" />
      {/* Sparkles */}
      <path
        d="M38 8L40 4L42 8L46 10L42 12L40 16L38 12L34 10L38 8Z"
        fill="hsl(var(--tlp-purple))"
      />
      <circle cx="28" cy="6" r="2" fill="hsl(var(--tlp-blue))" />
      <circle cx="44" cy="20" r="2" fill="hsl(var(--tlp-coral))" />
      <circle cx="20" cy="12" r="1.5" fill="hsl(var(--tlp-yellow))" />
      <circle cx="40" cy="26" r="1.5" fill="hsl(var(--tlp-blue))" />
      {/* Magic trail */}
      <path
        d="M14 34C16 32 18 34 20 32"
        stroke="hsl(var(--tlp-purple))"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}

// Treble Clef Icon (alternative music icon)
export function TrebleClefIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M24 4C24 4 18 10 18 18C18 26 24 30 24 38C24 42 22 44 20 44C18 44 16 42 16 40"
        stroke="hsl(var(--tlp-blue))"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M24 4C24 4 30 8 30 14C30 20 24 22 24 22"
        stroke="hsl(var(--tlp-blue))"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="24" cy="26" r="6" stroke="hsl(var(--tlp-blue))" strokeWidth="3" fill="none" />
    </svg>
  );
}

// Star Icon (decorative)
export function StarIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M12 2L14.4 8.4L21 9.2L16 14L17.4 21L12 17.6L6.6 21L8 14L3 9.2L9.6 8.4L12 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

// Spotlight beam icon
export function SpotlightIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M24 4L20 16H28L24 4Z"
        fill="hsl(var(--tlp-yellow))"
        opacity="0.8"
      />
      <path
        d="M24 16L12 44H36L24 16Z"
        fill="hsl(var(--tlp-yellow))"
        opacity="0.3"
      />
      <circle cx="24" cy="8" r="4" fill="hsl(var(--tlp-yellow))" />
    </svg>
  );
}
