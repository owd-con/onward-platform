import clsx from "clsx";
import React, { useEffect, useRef } from "react";

type GlossyGridProps = {
  id?: string; // base class for scoping styles
  className?: string;
  spacing?: number; // grid spacing in px
  minDurationSec?: number;
  maxDurationSec?: number;
  baseIntervalMs?: number;
  jitterMs?: number;
  dotSizePx?: number;
  onlyLeftToRight?: boolean; // only affects horizontal
  onlyTopToBottom?: boolean; // only affects vertical
  verticalProbability?: number; // 0..1 chance to spawn vertical instead of horizontal
  style?: React.CSSProperties;
  children?: React.ReactNode;
};

const GlossyGrid: React.FC<GlossyGridProps> = ({
  id = "grid-background",
  className = "",
  spacing = 55,
  minDurationSec = 3,
  maxDurationSec = 5,
  baseIntervalMs = 600,
  jitterMs = 300,
  dotSizePx = 10,
  onlyLeftToRight = false,
  onlyTopToBottom = false,
  verticalProbability = 0.5,
  style,
  children,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.style.setProperty("--grid", `${spacing}px`);

    const randDuration = () =>
      (
        Math.random() * (maxDurationSec - minDurationSec) +
        minDurationSec
      ).toFixed(2) + "s";
    const randDelay = () => (Math.random() * 1.5).toFixed(2) + "s";

    const spawnDotHorizontal = (rect: DOMRect) => {
      // choose row (snap to spacing)
      const lineCount = Math.max(1, Math.floor(rect.height / spacing) + 1);
      const rowIndex = Math.floor(Math.random() * lineCount);
      const y = rowIndex * spacing;

      const dot = document.createElement("div");
      dot.className = "gg-dot gg-x";

      const dir = onlyLeftToRight ? 1 : Math.random() < 0.5 ? 1 : -1;
      const offset = dotSizePx * 1.5;
      const startX = dir === 1 ? -offset : rect.width + offset;
      const endX = dir === 1 ? rect.width + offset : -offset;

      dot.style.setProperty("--size", `${dotSizePx}px`);
      dot.style.setProperty("--y", `${y}px`);
      dot.style.setProperty("--startX", `${startX}px`);
      dot.style.setProperty("--endX", `${endX}px`);
      dot.style.setProperty("--duration", randDuration());
      dot.style.setProperty("--delay", randDelay());

      container.appendChild(dot);
      dot.addEventListener("animationend", () => dot.remove(), { once: true });
      window.setTimeout(() => dot.remove(), 12000);
    };

    const spawnDotVertical = (rect: DOMRect) => {
      // choose column (snap to spacing)
      const colCount = Math.max(1, Math.floor(rect.width / spacing) + 1);
      const colIndex = Math.floor(Math.random() * colCount);
      const x = colIndex * spacing;

      const dot = document.createElement("div");
      dot.className = "gg-dot gg-y";

      const dir = onlyTopToBottom ? 1 : Math.random() < 0.5 ? 1 : -1;
      const offset = dotSizePx * 1.5;
      const startY = dir === 1 ? -offset : rect.height + offset;
      const endY = dir === 1 ? rect.height + offset : -offset;

      dot.style.setProperty("--size", `${dotSizePx}px`);
      dot.style.setProperty("--x", `${x}px`);
      dot.style.setProperty("--startY", `${startY}px`);
      dot.style.setProperty("--endY", `${endY}px`);
      dot.style.setProperty("--duration", randDuration());
      dot.style.setProperty("--delay", randDelay());

      container.appendChild(dot);
      dot.addEventListener("animationend", () => dot.remove(), { once: true });
      window.setTimeout(() => dot.remove(), 12000);
    };

    const spawnDot = () => {
      const rect = container.getBoundingClientRect();
      if (Math.random() < verticalProbability) {
        spawnDotVertical(rect);
      } else {
        spawnDotHorizontal(rect);
      }
    };

    const tick = () => {
      spawnDot();
      const jitter = Math.random() * jitterMs;
      timerRef.current = window.setTimeout(tick, baseIntervalMs + jitter);
    };

    tick();

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = null;
      container.querySelectorAll(".gg-dot").forEach((el) => el.remove());
    };
  }, [
    spacing,
    minDurationSec,
    maxDurationSec,
    baseIntervalMs,
    jitterMs,
    dotSizePx,
    onlyLeftToRight,
    onlyTopToBottom,
    verticalProbability,
  ]);

  return (
    <div
      ref={containerRef}
      className={clsx(id, className)}
      style={{
        position: "relative",
        overflow: "hidden",
        isolation: "isolate",
        ...style,
      }}
    >
      {children}

      <style>{`
        .${id} { --grid: ${spacing}px; min-height: 360px; }

        /* shared dot look (themeable with CSS vars) */
        .${id} .gg-dot {
          --size: ${dotSizePx}px;
          --duration: 4s;
          --delay: 0s;

          position: absolute;
          width: var(--size);
          height: var(--size);
          border-radius: 9999px;
          pointer-events: none;
          will-change: transform, opacity;
          opacity: 0;
          z-index: -1;

          /* gray/silver glossy; add fallbacks so it still shows */
          background:
            radial-gradient(circle at 30% 30%, var(--color-primary, #bbb), var(--color-primary-shadow, #888) 50%);
          box-shadow:
            0 0 8px var(--color-primary, rgba(0,0,0,0.25)),
            0 0 16px var(--color-primary-shadow, rgba(0,0,0,0.1));
        }

        /* Horizontal movers */
        .${id} .gg-dot.gg-x {
          left: 0;
          top: calc(var(--y) - var(--size) / 2);
          transform: translateX(var(--startX));
          animation: gg-slide-x var(--duration) linear var(--delay) forwards;
        }
        @keyframes gg-slide-x {
          0%   { opacity: 0; transform: translateX(var(--startX)); }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { opacity: 0; transform: translateX(var(--endX)); }
        }

        /* Vertical movers */
        .${id} .gg-dot.gg-y {
          top: 0;
          left: calc(var(--x) - var(--size) / 2);
          transform: translateY(var(--startY));
          animation: gg-slide-y var(--duration) linear var(--delay) forwards;
        }
        @keyframes gg-slide-y {
          0%   { opacity: 0; transform: translateY(var(--startY)); }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { opacity: 0; transform: translateY(var(--endY)); }
        }
      `}</style>
    </div>
  );
};

export default GlossyGrid;
