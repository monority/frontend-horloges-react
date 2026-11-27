interface MarqueeProps {
  items: string[];
  speed?: number;
  reverse?: boolean;
}

/** Infinite horizontal marquee (CSS keyframes, shared with Hero's ticker). */
export const Marquee = ({ items, speed = 30, reverse = false }: MarqueeProps) => (
  <div className="overflow-hidden py-5 border-y border-white/[0.06]" aria-hidden="true">
    <div
      className="marquee-track flex gap-12 whitespace-nowrap"
      style={{
        animation: `${reverse ? 'marquee-reverse' : 'marquee'} ${speed}s linear infinite`,
      }}
    >
      {[...items, ...items, ...items, ...items].map((item, i) => (
        <span key={i} className="text-white/50 text-[11px] tracking-[0.3em] uppercase font-semibold flex items-center gap-12 flex-shrink-0">
          {item}
          <span className="w-1.5 h-1.5 rounded-full bg-white/10 inline-block" />
        </span>
      ))}
    </div>
  </div>
);
