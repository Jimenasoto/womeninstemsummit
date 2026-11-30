import Image from "next/image";
import clsx from "clsx";

type MarqueeItem = {
  name: string;
  logo: string | null;
};

type LogoMarqueeProps = {
  items: MarqueeItem[];
  /** Used in the aria-label, e.g. "sponsor" or "campus". */
  label: string;
  /** Scrolls right-to-left instead of the default left-to-right. */
  reverse?: boolean;
};

/** An infinitely-scrolling row of logos, each in its own soft chip. Fades at
 * the edges, pauses on hover/focus, and stops entirely under
 * prefers-reduced-motion (see globals.css). Falls back to a clean text
 * wordmark per item until a logo file is set. */
export function LogoMarquee({ items, label, reverse = false }: LogoMarqueeProps) {
  // Duplicate the list once so the CSS translateX(-50%) loop is seamless.
  const doubled = [...items, ...items];

  return (
    <div
      className="overflow-hidden marquee-fade"
      aria-label={`Past ${label}s: ${items.map((i) => i.name).join(", ")}`}
    >
      <div
        className={clsx(
          "flex w-max items-stretch gap-6 py-4 animate-marquee",
          reverse && "marquee-reverse"
        )}
      >
        {doubled.map((item, i) => (
          <div
            key={`${item.name}-${i}`}
            aria-hidden={i >= items.length}
            className="relative flex items-center justify-center h-24 min-w-[180px] px-8 rounded-2xl bg-surface shadow-[0_1px_3px_rgba(42,27,94,0.08)] shrink-0 transition-transform duration-200 hover:scale-110 hover:shadow-[0_8px_24px_rgba(42,27,94,0.15)] hover:z-10"
          >
            {item.logo ? (
              <Image
                src={item.logo}
                alt={item.name}
                width={200}
                height={64}
                className="h-12 sm:h-14 w-auto max-w-[160px] object-contain"
              />
            ) : (
              <span className="font-display font-bold text-base sm:text-lg text-ink-muted/80 whitespace-nowrap">
                {item.name}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
