import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/**
 * The hero portrait as a small still life: chess pieces leaning into the card's
 * left edge, an open laptop perched on its top edge, a steaming cup at its
 * upper-right corner. Everything is inline SVG line-work drawn in the theme's
 * ink (`text-white` is crema on roast, espresso on latte) with caramel accents,
 * sized as percentages of the card so it scales down with it on phones.
 */

const ink = "stroke-white fill-none"
const stroke = { strokeWidth: 2.6, strokeLinecap: "round", strokeLinejoin: "round" } as const
// Props sit behind the eye, not in front of it: translucent, with a soft shadow.
const shadow = "opacity-[0.62] [filter:drop-shadow(0_10px_10px_rgb(var(--gray-950)/0.35))]"

function Pawn({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <circle cx="30" cy="22" r="11" className="fill-black/70 stroke-white" {...stroke} />
      <path d="M17 41q13-6 26 0l-2 6q-11-4-22 0z" className="fill-purple-500/70 stroke-white" {...stroke} />
      <path d="M22 47q3 14-4 26h24q-7-12-4-26z" className="fill-black/70 stroke-white" {...stroke} />
      <path d="M12 79q18-7 36 0l2 11q-20 7-40 0z" className="fill-black/70 stroke-white" {...stroke} />
    </g>
  )
}

function King({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <path d="M35 3v14M28 10h14" className={ink} {...stroke} />
      <circle cx="35" cy="24" r="6" className="fill-purple-500/70 stroke-white" {...stroke} />
      <path d="M21 32q14-7 28 0l3 16q-17 8-34 0z" className="fill-black/70 stroke-white" {...stroke} />
      <path d="M18 53q17-6 34 0l-1 7q-16 5-32 0z" className="fill-purple-500/70 stroke-white" {...stroke} />
      <path d="M26 61q4 18-7 34h32q-11-16-7-34z" className="fill-black/70 stroke-white" {...stroke} />
      <path d="M12 100q23-8 46 0l3 12q-26 8-52 0z" className="fill-black/70 stroke-white" {...stroke} />
    </g>
  )
}

function Knight({ transform }: { transform: string }) {
  // Staunton horse head in profile, facing left: the muzzle points down and forward,
  // one ear sits at the top of the head, the mane runs down the back of the neck.
  return (
    <g transform={transform}>
      <path
        d="M30 114C30 104 30 92 30 84C24 84 16 84 12 80C6 74 8 62 14 54C20 46 26 40 34 34C36 28 38 22 42 18C46 22 47 26 48 30C64 34 80 46 80 68C80 86 76 100 72 114Z"
        className="fill-black/70 stroke-white"
        {...stroke}
      />
      <path d="M50 36q10 6 6 18q8 8 4 20q8 10 6 24" className={ink} strokeWidth="2" />
      <path d="M14 80l9 1" className={ink} strokeWidth="2" />
      <path d="M13 70q3 0 4 3" className={ink} strokeWidth="2" />
      <ellipse cx="31" cy="53" rx="2.8" ry="2.4" className="fill-white" />
      <path d="M20 118q30-8 60 0l4 12q-34 8-68 0z" className="fill-black/70 stroke-white" {...stroke} />
    </g>
  )
}

function Queen({ transform }: { transform: string }) {
  // Coronet with pointed cusps and balls, collar, tapered body, base.
  return (
    <g transform={transform}>
      <circle cx="35" cy="9" r="4" className="fill-purple-500/70 stroke-white" {...stroke} />
      <path d="M19 36l4-18 7 12 5-16 5 16 7-12 4 18z" className="fill-black/70 stroke-white" {...stroke} />
      <circle cx="23" cy="18" r="3" className="fill-purple-500/70 stroke-white" strokeWidth="2" />
      <circle cx="47" cy="18" r="3" className="fill-purple-500/70 stroke-white" strokeWidth="2" />
      <path d="M18 40q17-6 34 0l-1 6q-16 5-32 0z" className="fill-purple-500/70 stroke-white" {...stroke} />
      <path d="M26 46q4 20-7 42h32q-11-22-7-42z" className="fill-black/70 stroke-white" {...stroke} />
      <path d="M12 92q23-8 46 0l3 12q-26 8-52 0z" className="fill-black/70 stroke-white" {...stroke} />
    </g>
  )
}

export function ChessPieces({ className }: { className?: string }) {
  // Bases share one ground line (y≈250); the group overlaps like a real cluster.
  return (
    <svg viewBox="0 0 270 262" aria-hidden className={cn("text-white", shadow, className)}>
      <ellipse cx="140" cy="252" rx="128" ry="9" className="fill-gray-950/40" />
      <Queen transform="translate(96 80) scale(1.6)" />
      <Knight transform="translate(0 68) scale(1.4)" />
      <King transform="translate(170 54) scale(1.75)" />
      {/* toppled pawn in front, head toward the card */}
      <Pawn transform="translate(270 192) rotate(90) scale(1.4)" />
    </svg>
  )
}

export function Laptop({ className }: { className?: string }) {
  const lines: Array<[number, number, string]> = [
    // [indent, length, colour]
    [0, 34, "fill-purple-500"],
    [10, 52, "fill-white/70"],
    [10, 26, "fill-purple-300"],
    [20, 46, "fill-white/70"],
    [10, 18, "fill-purple-500"],
    [0, 12, "fill-white/70"],
  ]
  return (
    <svg viewBox="0 0 182 112" aria-hidden className={cn("text-white", shadow, className)}>
      {/* lid */}
      <path d="M36 8h108l8 58H28z" className="fill-black/80 stroke-white" {...stroke} />
      <path d="M42 14h96l6 46H36z" className="fill-gray-950/90" />
      {lines.map(([indent, length, colour], i) => (
        <rect key={i} x={48 + indent} y={20 + i * 6.6} width={length} height="3" rx="1.5" className={colour} />
      ))}
      <rect x="62" y="53" width="2.4" height="4" className="fill-white caret" />
      {/* base */}
      <path d="M12 70h158l10 24H2z" className="fill-black/80 stroke-white" {...stroke} />
      <path d="M26 76h130M22 82h138" className="stroke-white/40" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 3" />
      <rect x="76" y="86" width="30" height="5" rx="2" className="fill-none stroke-white/50" strokeWidth="1.6" />
    </svg>
  )
}

export function CoffeeCup({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 130 122" aria-hidden className={cn("text-white", shadow, className)}>
      {/* steam */}
      <g className="stroke-white/70" fill="none" strokeWidth="2.4" strokeLinecap="round">
        <path className="cup-steam" d="M46 34q-5-7 0-14t0-14" />
        <path className="cup-steam" style={{ animationDelay: "0.6s" }} d="M62 32q-5-7 0-14t0-14" />
        <path className="cup-steam" style={{ animationDelay: "1.2s" }} d="M78 34q-5-7 0-14t0-14" />
      </g>
      {/* saucer */}
      <ellipse cx="62" cy="104" rx="46" ry="9" className="fill-black/70 stroke-white" {...stroke} />
      {/* handle */}
      <path d="M98 56q20 2 16 20t-20 18" className={ink} strokeWidth="5" strokeLinecap="round" />
      <path d="M98 56q20 2 16 20t-20 18" className="stroke-black/70" strokeWidth="1.5" fill="none" />
      {/* cup */}
      <path d="M24 48q2 36 18 48h40q16-12 18-48z" className="fill-black/70 stroke-white" {...stroke} />
      <ellipse cx="62" cy="48" rx="38" ry="9" className="fill-black/70 stroke-white" {...stroke} />
      <ellipse cx="62" cy="48" rx="31" ry="6" className="fill-purple-700" />
      <ellipse cx="54" cy="46" rx="10" ry="2.5" className="fill-purple-300/60" />
    </svg>
  )
}

/**
 * Wraps the portrait card and lays the props around it. The card itself is
 * passed as children so the page keeps control of the image.
 */
export function StillLifeFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      {children}
      <Laptop className="pointer-events-none absolute -top-[14%] right-[-3%] z-10 w-[46%]" />
      <CoffeeCup className="pointer-events-none absolute -right-[19%] top-[12%] z-10 w-[29%]" />
      <ChessPieces className="pointer-events-none absolute -left-[40%] bottom-[-6%] z-10 w-[56%]" />
    </div>
  )
}
