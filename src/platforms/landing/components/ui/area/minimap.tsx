import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import React, { useEffect, useRef, useState } from "react";
import { FaMapMarker } from "react-icons/fa";
import Map, { type MapRef, Marker } from "react-map-gl/mapbox";

type Pt = {
  id: string | number;
  lat: number;
  lon: number;
  color?: string;
  active?: boolean;
};

type MiniMapProps = {
  points: Pt[];
  hoveredId?: string | number | null;
  height?: number;
  width?: number | string;
  initialCenter?: [number, number]; // [lon, lat]
  initialZoom?: number;
  autoFitOnPointsChange?: boolean;
  fitPadding?: number; // padding when fitting all points (default 24)
  focusZoomDelta?: number; // how much to zoom in after fit (default +1.25)
};

const MAPBOX_TOKEN =
  "pk.eyJ1IjoiZW52aW9pZCIsImEiOiJja3g0bWx5NjgwN3MwMm9wYXB0cnpxdm43In0.F4GEDaOI0_o6fwWkL2r0lQ";

const MiniMap: React.FC<MiniMapProps> = ({
  points,
  hoveredId = null,
  height = 180,
  width = 280,
  initialCenter = [117, -2],
  initialZoom = 3.7,
  autoFitOnPointsChange = true,
  fitPadding = 24,
  focusZoomDelta = 2,
}) => {
  const mapRef = useRef<MapRef | null>(null);
  const [ready, setReady] = useState(false);
  const animSeq = useRef(0);

  // 🔑 Track the "identity" of points to know when they changed
  const lastSigRef = useRef<string>("");

  // Build a stable signature of the points (order-independent)
  const pointsSig = React.useMemo(() => {
    if (!points?.length) return "";
    return points
      .map((p) => `${p.id}:${p.lon.toFixed(3)},${p.lat.toFixed(3)}`)
      .sort()
      .join("|");
  }, [points]);

  const boundsMemo = React.useMemo(() => {
    if (!points?.length) return null;
    const b = new mapboxgl.LngLatBounds();
    points.forEach((p) => b.extend([p.lon, p.lat]));
    return b;
  }, [points]);

  // Fit once after load
  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (!map || !ready) return;
    if (!autoFitOnPointsChange) return;

    // if signature unchanged, skip
    if (pointsSig === lastSigRef.current) return;
    lastSigRef.current = pointsSig;

    if (!points?.length) return;

    // If only one point, just center on it (with your preferred pitch/zoom)
    if (points.length === 1) {
      map.easeTo({
        center: [points[0].lon, points[0].lat],
        zoom: Math.max(12, map.getZoom?.() ?? 12),
        pitch: 60,
        duration: 800,
        essential: true,
      });
      return;
    }

    // Otherwise, fit to bounds of all points
    const bounds = new mapboxgl.LngLatBounds();
    points.forEach((p) => bounds.extend([p.lon, p.lat]));
    map.fitBounds(bounds, { padding: 24, duration: 600 });
  }, [pointsSig, points, ready, autoFitOnPointsChange]);

  // Hover recenter/zoom
  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (!map || hoveredId == null || !ready) return;

    const target = points.find((p) => p.id === hoveredId);
    if (!target || points.length === 1) return;

    (map as any).stop?.();

    // If you computed boundsMemo elsewhere:
    if (boundsMemo && points.length > 1) {
      map.fitBounds(boundsMemo, {
        padding: fitPadding,
        duration: 800,
        pitch: 60,
        bearing: map.getBearing?.() ?? 0,
        essential: true,
      });

      const seq = ++animSeq.current;
      const handleMoveEnd = () => {
        if (animSeq.current !== seq) return;
        map.easeTo({
          center: [target.lon, target.lat],
          zoom: Math.max((map.getZoom?.() ?? initialZoom) + focusZoomDelta, 6),
          duration: 800,
          pitch: 60,
          bearing: map.getBearing?.() ?? 0,
          essential: true,
        });
        map.off("moveend", handleMoveEnd);
      };

      map.on("moveend", handleMoveEnd);

      // ✅ cleanup must return void
      return () => {
        map.off("moveend", handleMoveEnd);
      };
    }

    // single-point fallback
    map.easeTo({
      center: [target.lon, target.lat],
      zoom: Math.max((map.getZoom?.() ?? initialZoom) + focusZoomDelta, 6),
      duration: 800,
      pitch: 60,
      bearing: map.getBearing?.() ?? 0,
      essential: true,
    });
  }, [
    hoveredId,
    points,
    ready,
    boundsMemo,
    fitPadding,
    focusZoomDelta,
    initialZoom,
  ]);

  return (
    <div
      style={{ width, height, position: "relative" }}
      className='rounded-lg overflow-hidden border border-base-200 shadow bg-base-100'
    >
      <Map
        ref={mapRef}
        initialViewState={{
          longitude: initialCenter[0],
          latitude: initialCenter[1],
          zoom: initialZoom,
          pitch: 60,
        }}
        mapboxAccessToken={MAPBOX_TOKEN}
        mapStyle='mapbox://styles/envioid/cl84ds0fu000r15mmxg7eamsj'
        attributionControl={false}
        dragPan={false}
        scrollZoom={false}
        boxZoom={false}
        dragRotate={false}
        keyboard={false}
        doubleClickZoom={false}
        touchZoomRotate={false}
        onLoad={() => setReady(true)}
        preserveDrawingBuffer={false}
      >
        {points.map((p) => {
          const isActive = hoveredId === p.id || p.active;
          const activeColor = p.color ?? "var(--color-primary, #0ea5e9)";
          const idleColor = "var(--color-muted, #94a3b8)";

          return (
            <Marker
              key={p.id}
              longitude={p.lon}
              latitude={p.lat}
              anchor='center'
            >
              <div
                className={`marker-wrap ${isActive ? "is-active" : "is-idle"}`}
                style={
                  {
                    // @ts-ignore CSS vars for this marker
                    "--active": activeColor,
                    "--idle": idleColor,
                  } as React.CSSProperties
                }
              >
                {/* pulse behind the pin */}
                <span className='pulse-dot' />
                {/* pin */}
                <FaMapMarker className='pin' size={20} />
              </div>
            </Marker>
          );
        })}
      </Map>

      {/* ensure markers sit on top */}
      <style>{`
        .mapboxgl-marker { z-index: 5; }

.marker-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* Pin color follows state */
.marker-wrap .pin {
  color: var(--idle);
  transition: transform .25s ease, color .25s ease, filter .25s ease;
}

/* Pulse base (uses CSS var below) */
.marker-wrap .pulse-dot {
  position: absolute;
  width: 10px;
  height: 10px;
  border-radius: 9999px;
  background: currentColor;
  opacity: .9;
  filter: drop-shadow(0 0 6px currentColor) drop-shadow(0 0 12px currentColor);
}

.marker-wrap .pulse-dot::before {
  content: "";
  position: absolute;
  inset: -4px;
  border-radius: 9999px;
  border: 2px solid currentColor;
  transform: scale(0.6);
  opacity: .15;
  animation: pulseRing 1.2s ease-out infinite;
}

/* Active = use --active color and a tiny pop */
.marker-wrap.is-active { color: var(--active); }
.marker-wrap.is-active .pin {
  color: var(--active);
  transform: translateY(-1px) scale(1.05);
  filter: drop-shadow(0 0 4px var(--active));
}
.marker-wrap.is-active .pulse-dot::before { animation-duration: .9s; opacity: .25; }

/* Idle = use --idle color and calmer pulse */
.marker-wrap.is-idle { color: var(--idle); }
.marker-wrap.is-idle .pin { color: var(--idle); }
.marker-wrap.is-idle .pulse-dot::before { animation-duration: 1.4s; opacity: .12; }

@keyframes pulseRing {
  0%   { transform: scale(0.6); opacity: .3; }
  70%  { transform: scale(1.6); opacity: 0; }
  100% { transform: scale(1.8); opacity: 0; }
}
      `}</style>
    </div>
  );
};

export default MiniMap;
