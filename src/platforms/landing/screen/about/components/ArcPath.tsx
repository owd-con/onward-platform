import React, { useMemo } from "react";

type LatLng = { lat: number; lon: number }; // degrees
type BBox = { minLon: number; maxLon: number; minLat: number; maxLat: number };

type Arc = {
  from: LatLng;
  to: LatLng;
  color?: string; // default var(--color-primary)
  width?: number; // px
  lift?: number; // 0..0.5 "height" off globe (visual arch), default 0.12
  samples?: number; // points along arc, default 64
  durSec?: number; // reveal duration
  delaySec?: number; // stagger start
  cap?: "round" | "butt" | "square";
};

type RippleOpts = {
  at?: "from" | "to" | "both"; // where to place ripples (default 'both')
  waves?: number; // number of concentric waves (default 2)
  maxRadius?: number; // final ripple radius in px (default 18)
  durSec?: number; // each wave duration (default 1.1)
  gapSec?: number; // delay between waves (default 0.2)
  strokeWidth?: number; // line width (default 2)
  opacity?: number; // starting opacity (default 0.35)
};

type Props = {
  className?: string;
  style?: React.CSSProperties;
  width: number; // SVG viewport width (px)
  height: number; // SVG viewport height (px)
  bbox: BBox; // lat/lon bounds that your image covers
  arcs: Arc[];
  showShadow?: boolean; // soft shadow under route
  ripples?: RippleOpts; // enable water ripples at endpoints
};

const DEFAULT_COLOR = "var(--color-primary, #0ea5e9)";

// ---------- math utils ----------
const toRad = (d: number) => (d * Math.PI) / 180;
const toDeg = (r: number) => (r * 180) / Math.PI;

function latLonToVec(lat: number, lon: number) {
  const φ = toRad(lat);
  const λ = toRad(lon);
  const x = Math.cos(φ) * Math.cos(λ);
  const y = Math.cos(φ) * Math.sin(λ);
  const z = Math.sin(φ);
  return [x, y, z] as const;
}

function vecToLatLon([x, y, z]: readonly number[]) {
  const φ = Math.asin(z);
  const λ = Math.atan2(y, x);
  return { lat: toDeg(φ), lon: toDeg(λ) };
}

function dot(a: readonly number[], b: readonly number[]) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}
function scale(a: readonly number[], s: number) {
  return [a[0] * s, a[1] * s, a[2] * s] as const;
}
function add(a: readonly number[], b: readonly number[]) {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]] as const;
}
function norm(a: readonly number[]) {
  const L = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / L, a[1] / L, a[2] / L] as const;
}

// great-circle interpolation with optional “lift”
function slerpGreatCircle(from: LatLng, to: LatLng, t: number, lift: number) {
  const a = latLonToVec(from.lat, from.lon);
  const b = latLonToVec(to.lat, to.lon);
  const omega = Math.acos(Math.max(-1, Math.min(1, dot(a, b))));
  if (omega < 1e-6) return from;

  const s1 = Math.sin((1 - t) * omega) / Math.sin(omega);
  const s2 = Math.sin(t * omega) / Math.sin(omega);
  let v = add(scale(a, s1), scale(b, s2)); // on-unit-sphere vector
  v = norm(v);

  // raise radius a bit to simulate “over the globe” arch
  const r = 1 + lift * Math.sin(Math.PI * t); // 0 → max at mid → 0
  v = scale(v, r);

  return vecToLatLon(v);
}

// equirectangular projection into pixel coordinates
function projectEquirectangular(
  p: LatLng,
  bbox: BBox,
  width: number,
  height: number
) {
  const x = ((p.lon - bbox.minLon) / (bbox.maxLon - bbox.minLon)) * width;
  const y = ((bbox.maxLat - p.lat) / (bbox.maxLat - bbox.minLat)) * height; // lat downwards
  return [x, y] as const;
}

// build an SVG path from polyline points
function polyToPath(points: readonly (readonly [number, number])[]) {
  if (points.length === 0) return "";
  const [x0, y0] = points[0];
  let d = `M ${x0},${y0}`;
  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i];
    d += ` L ${x},${y}`;
  }
  return d;
}

const GreatCirclePath: React.FC<Props> = ({
  className,
  style,
  width,
  height,
  bbox,
  arcs,
  showShadow = true,
  ripples,
}) => {
  // Normalize arcs → path render info
  const paths = useMemo(() => {
    return arcs.map((arc, i) => {
      const samples = Math.max(8, arc.samples ?? 64);
      const lift = Math.max(0, Math.min(0.6, arc.lift ?? 0.12));
      const pts: [number, number][] = [];
      for (let s = 0; s <= samples; s++) {
        const t = s / samples;
        const pLL = slerpGreatCircle(arc.from, arc.to, t, lift);
        const pXY = projectEquirectangular(pLL, bbox, width, height);
        pts.push([pXY[0], pXY[1]]);
      }
      const d = polyToPath(pts);
      return {
        id: `gcp-${i}`,
        d,
        color: arc.color ?? DEFAULT_COLOR,
        width: arc.width ?? 3,
        dur: Math.max(0.1, arc.durSec ?? 1.8),
        delay: Math.max(0, arc.delaySec ?? i * 0.25),
        cap: arc.cap ?? "round",
        // projected endpoints (for ripples)
        fromXY: projectEquirectangular(arc.from, bbox, width, height),
        toXY: projectEquirectangular(arc.to, bbox, width, height),
      };
    });
  }, [arcs, bbox, width, height]);

  // Unique ripple points (dedupe by pixel)
  const ripplePoints = useMemo(() => {
    if (!ripples) return [];
    const where = ripples.at ?? "both";
    const map = new Map<string, { x: number; y: number; color: string }>();

    for (const p of paths) {
      const addPt = (xy: readonly [number, number], color: string) => {
        const key = `${Math.round(xy[0])},${Math.round(xy[1])}`;
        if (!map.has(key)) map.set(key, { x: xy[0], y: xy[1], color });
      };
      if (where === "from" || where === "both") addPt(p.fromXY, p.color);
      if (where === "to" || where === "both") addPt(p.toXY, p.color);
    }
    return Array.from(map.values());
  }, [paths, ripples]);

  const ro = {
    waves: ripples?.waves ?? 2,
    maxRadius: ripples?.maxRadius ?? 18,
    durSec: ripples?.durSec ?? 1.1,
    gapSec: ripples?.gapSec ?? 0.2,
    strokeWidth: ripples?.strokeWidth ?? 2,
    opacity: ripples?.opacity ?? 0.35,
  };

  return (
    <svg
      className={className}
      style={style}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio='none'
    >
      {/* Routes */}
      {paths.map((p) => (
        <g key={p.id} style={{ color: p.color }}>
          {showShadow && (
            <path
              d={p.d}
              fill='none'
              stroke='rgba(0,0,0,0.18)'
              strokeWidth={p.width + 2}
              strokeLinecap={p.cap}
              opacity={0.75}
            />
          )}
          <path
            d={p.d}
            fill='none'
            stroke='currentColor'
            strokeWidth={p.width}
            strokeLinecap={p.cap}
            pathLength={1}
            strokeDasharray='1'
            strokeDashoffset={1}
            style={{
              filter:
                "drop-shadow(0 0 2px currentColor) drop-shadow(0 0 20px currentColor)",
            }}
          >
            <animate
              attributeName='stroke-dashoffset'
              values='1;0;0;1' /* reveal → hold → vanish */
              keyTimes='0;0.45;0.55;1' /* 45% draw, 10% hold, 45% erase */
              dur={`${(p.dur * 2.2).toFixed(
                2
              )}s`} /* total cycle; tweak factor to taste */
              begin={`${p.delay}s`}
              repeatCount='indefinite'
              calcMode='spline'
              keySplines='
    .25 .1 .25 1;
    0 0 1 1;
    .25 .1 .25 1'
            />
          </path>
        </g>
      ))}

      {/* Water ripples at endpoints */}
      {ripples &&
        ripplePoints.map((pt, i) => (
          <g key={`rp-${i}`} style={{ color: pt.color }}>
            {Array.from({ length: ro.waves }).map((_, w) => (
              <circle
                key={w}
                cx={pt.x}
                cy={pt.y}
                r='0'
                fill='none'
                stroke='currentColor'
                strokeWidth={ro.strokeWidth}
                opacity='0'
              >
                <animate
                  attributeName='r'
                  from='0'
                  to={String(ro.maxRadius)}
                  dur={`${ro.durSec}s`}
                  begin={`${w * ro.gapSec}s`}
                  repeatCount='indefinite'
                />
                <animate
                  attributeName='opacity'
                  from={String(ro.opacity)}
                  to='0'
                  dur={`${ro.durSec}s`}
                  begin={`${w * ro.gapSec}s`}
                  repeatCount='indefinite'
                />
              </circle>
            ))}
          </g>
        ))}
    </svg>
  );
};

export default GreatCirclePath;
