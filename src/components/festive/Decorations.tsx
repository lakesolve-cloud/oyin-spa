import { useMemo } from "react";

/** A row of softly twinkling fairy lights, used under the navbar. */
export const FairyLights = () => {
  const colors = ["festive-red", "festive-gold", "festive-green", "festive-gold"];
  return (
    <div
      className="pointer-events-none absolute left-0 right-0 -bottom-[7px] h-[14px] overflow-hidden"
      aria-hidden="true"
    >
      <svg className="absolute top-0 left-0 w-full h-[6px]" preserveAspectRatio="none" viewBox="0 0 100 6">
        <path d="M0 1 Q 2.5 5 5 1 T 10 1 T 15 1 T 20 1 T 25 1 T 30 1 T 35 1 T 40 1 T 45 1 T 50 1 T 55 1 T 60 1 T 65 1 T 70 1 T 75 1 T 80 1 T 85 1 T 90 1 T 95 1 T 100 1"
          fill="none" stroke="hsl(var(--warm-charcoal))" strokeWidth="0.25" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="flex justify-between px-[1.25%]">
        {Array.from({ length: 20 }).map((_, i) => (
          <span
            key={i}
            className={`festive-bulb bulb-${colors[i % colors.length]}`}
            style={{ animationDelay: `${(i % 5) * 0.45}s` }}
          />
        ))}
      </div>
    </div>
  );
};

/** Gentle, sparse snowfall over the page. Hidden for reduced-motion users. */
export const Snowfall = ({ count = 28 }: { count?: number }) => {
  const flakes = useMemo(
    () =>
      Array.from({ length: count }).map(() => ({
        left: Math.random() * 100,
        size: 3 + Math.random() * 4,
        duration: 12 + Math.random() * 14,
        delay: -Math.random() * 26,
        drift: (Math.random() - 0.5) * 60,
        opacity: 0.5 + Math.random() * 0.4,
      })),
    [count]
  );

  return (
    <div className="festive-snow pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="festive-flake"
          style={
            {
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              "--drift": `${f.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};

/** Small snowflake glyph used as a decorative accent. */
export const Snowflake = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
    <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" />
    <path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5M3.6 10.4l3.4-.9-.9-3.4M20.4 13.6l-3.4.9.9 3.4M6.1 17.9l.9-3.4-3.4-.9M17.9 6.1l-.9 3.4 3.4.9" />
  </svg>
);
