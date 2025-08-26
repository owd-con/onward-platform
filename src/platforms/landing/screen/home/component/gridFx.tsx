import React, { useEffect, useRef } from "react";

type GridFXProps = {
  className?: string;
  spacing?: number; // grid spacing (px), align with your CSS grid
  dotSize?: number; // dot diameter (px)
  density?: number; // approx number of active dots
  verticalProbability?: number; // 0..1 chance a dot is vertical (vs horizontal)
  minSpeed?: number; // px/sec
  maxSpeed?: number; // px/sec
  style?: React.CSSProperties;
  children?: React.ReactNode;
};

const GridFX: React.FC<GridFXProps> = ({
  className = "",
  spacing = 55,
  dotSize = 10,
  density = 140,
  verticalProbability = 0.5,
  minSpeed = 80,
  maxSpeed = 140,
  style,
  children,
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const stylex = getComputedStyle(document.documentElement);
  const primary = stylex.getPropertyValue("--color-primary").trim() || "#333";
  const primaryShadow =
    stylex.getPropertyValue("--color-primary-shadow").trim() || "#333";

  console.log(stylex.getPropertyValue("--color-primary").trim());

  useEffect(() => {
    const wrap = wrapRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let running = true;

    const DPR = Math.max(1, Math.min(2, window.devicePixelRatio || 1)); // cap DPR for perf

    const resize = () => {
      const { width, height } = wrap.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(width * DPR));
      canvas.height = Math.max(1, Math.floor(height * DPR));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0); // draw in CSS pixels
    };

    // Particle model
    type Dot = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      vertical: boolean;
    };

    const dots: Dot[] = [];
    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    const resetDot = (d: Dot, w: number, h: number) => {
      const vertical = Math.random() < verticalProbability;
      d.vertical = vertical;
      const speed = rand(minSpeed, maxSpeed);
      d.size = dotSize;

      if (vertical) {
        // snap x to grid columns
        const cols = Math.max(1, Math.floor(w / spacing) + 1);
        const col = Math.floor(Math.random() * cols);
        d.x = col * spacing;
        const dir = Math.random() < 0.5 ? -1 : 1;
        d.vx = 0;
        d.vy = dir * speed;
        d.y = dir > 0 ? -d.size * 1.5 : h + d.size * 1.5;
      } else {
        // snap y to grid rows
        const rows = Math.max(1, Math.floor(h / spacing) + 1);
        const row = Math.floor(Math.random() * rows);
        d.y = row * spacing;
        const dir = Math.random() < 0.5 ? -1 : 1;
        d.vy = 0;
        d.vx = dir * speed;
        d.x = dir > 0 ? -d.size * 1.5 : w + d.size * 1.5;
      }
    };

    const ensurePopulation = (w: number, h: number) => {
      while (dots.length < density) {
        const d = {} as Dot;
        resetDot(d, w, h);
        dots.push(d);
      }
      if (dots.length > density) dots.length = density;
    };

    // Draw a glossy gray orb
    const drawDot = (x: number, y: number, r: number) => {
      // base soft orb
      const g = ctx.createRadialGradient(
        x - r * 0.3,
        y - r * 0.3,
        r * 0.1,
        x,
        y,
        r
      );
      g.addColorStop(0, primary);
      g.addColorStop(0.5, primaryShadow);
      g.addColorStop(1, primaryShadow);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();

      // subtle halo
      ctx.shadowColor = primary;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(x, y, r * 0.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0; // reset
    };

    let prev = performance.now();
    const frame = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.05, (now - prev) / 1000); // clamp dt to 50ms
      prev = now;

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;

      ctx.clearRect(0, 0, w, h);

      // init or repopulate
      ensurePopulation(w, h);

      // update & draw
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        d.x += d.vx * dt;
        d.y += d.vy * dt;

        const r = d.size / 2;
        drawDot(d.x, d.y, r);

        // recycle when offscreen
        if (
          d.x < -d.size * 2 ||
          d.x > w + d.size * 2 ||
          d.y < -d.size * 2 ||
          d.y > h + d.size * 2
        ) {
          resetDot(d, w, h);
        }
      }

      rafRef.current = requestAnimationFrame(frame);
    };

    const onResize = () => {
      resize();
    };

    resize();
    window.addEventListener("resize", onResize);
    rafRef.current = requestAnimationFrame((t) => {
      prev = t;
      frame(t);
    });

    return () => {
      running = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
    };
  }, [spacing, dotSize, density, verticalProbability, minSpeed, maxSpeed]);

  return (
    <div
      ref={wrapRef}
      className={className}
      style={{ position: "relative", overflow: "hidden", ...style }}
    >
      {/* Canvas sits behind your content */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0, // put >0 if you want it above
        }}
      />
      {/* content on top */}
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
};

export default GridFX;
