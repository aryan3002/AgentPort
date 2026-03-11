import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

export default function Logo({ className }: LogoProps) {
  // Hexagonal port shape with neural network node dots at vertices
  // Default size 32x32
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-8 w-8", className)}
    >
      {/* Hexagonal outline (port/connector shape) */}
      <path
        d="M16 2L28 9V23L16 30L4 23V9L16 2Z"
        stroke="white"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Inner connecting lines (neural network edges) */}
      <line x1="16" y1="2" x2="16" y2="30" stroke="white" strokeWidth="0.75" opacity="0.4" />
      <line x1="4" y1="9" x2="28" y2="23" stroke="white" strokeWidth="0.75" opacity="0.4" />
      <line x1="28" y1="9" x2="4" y2="23" stroke="white" strokeWidth="0.75" opacity="0.4" />

      {/* Center node */}
      <circle cx="16" cy="16" r="2.5" fill="white" />

      {/* Vertex nodes (neural network dots) */}
      <circle cx="16" cy="2" r="1.5" fill="white" />
      <circle cx="28" cy="9" r="1.5" fill="white" />
      <circle cx="28" cy="23" r="1.5" fill="white" />
      <circle cx="16" cy="30" r="1.5" fill="white" />
      <circle cx="4" cy="23" r="1.5" fill="white" />
      <circle cx="4" cy="9" r="1.5" fill="white" />
    </svg>
  );
}
