"use client";

type WaveToCalmProps = {
  className?: string;
};

/**
 * Signature visual: a chaotic, talking voice-waveform that settles into a
 * calm, even line. This embodies the core brand idea — "anlat, Nora
 * toparlasın" (talk, let Nora gather it) — without relying on stock
 * wellness imagery like lotus flowers or generic blob shapes.
 */
export default function WaveToCalm({ className = "" }: WaveToCalmProps) {
  // Heights create a deliberately uneven, "talking" rhythm on the left
  // that gradually resolves into calm, even bars on the right.
  const heights = [14, 34, 10, 42, 22, 38, 16, 28, 12, 30, 20, 24, 20, 22, 20, 21, 20, 20];

  return (
    <svg
      viewBox="0 0 360 60"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      {heights.map((h, i) => {
        const x = i * 20 + 4;
        const isCalm = i >= heights.length - 6;
        return (
          <rect
            key={i}
            x={x}
            y={30 - h / 2}
            width="8"
            height={h}
            rx="4"
            fill={isCalm ? "var(--color-navy)" : "var(--color-wave)"}
            opacity={isCalm ? 1 : 0.55 + (i % 3) * 0.1}
            className="bar-settle"
            style={{ animationDelay: `${i * 60}ms` }}
          />
        );
      })}
    </svg>
  );
}
