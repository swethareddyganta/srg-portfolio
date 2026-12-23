import { CoffeeCup } from "@/components/hero-still-life"

/** A short beat between acts: a cup, one line, then the next move. */
export default function CoffeeBreak({ line, attribution = "coffee break" }: { line: string; attribution?: string }) {
  return (
    <section aria-label="Coffee break" className="py-14 md:py-20">
      <div className="container-xl flex items-center gap-6 md:gap-10">
        <CoffeeCup className="w-16 shrink-0 md:w-24" />
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-gray-500">{attribution}</div>
          <p className="mt-1 max-w-2xl font-serif text-xl italic leading-relaxed text-white/90 md:text-2xl">“{line}”</p>
        </div>
      </div>
    </section>
  )
}
