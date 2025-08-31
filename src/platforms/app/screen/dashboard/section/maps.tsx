import { ArcLayer } from "@deck.gl/layers";
import { MapboxOverlay as DeckOverlay } from "@deck.gl/mapbox";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { useEffect, useRef, type FC } from "react";
import type { TabContentProps } from "./helper";

mapboxgl.accessToken =
  "pk.eyJ1IjoiZW52aW9pZCIsImEiOiJja3g0bWx5NjgwN3MwMm9wYXB0cnpxdm43In0.F4GEDaOI0_o6fwWkL2r0lQ";

interface PopupOrderProps {
  id?: string;
  code: string;
  origin: string;
  destination: string;
}

const PopupOrder: FC<PopupOrderProps> = ({ code, origin, destination }) => {
  return (
    <div className='text-xs space-y-1'>
      <div className='font-semibold'>{code}</div>
      <div>
        <span className='font-medium'>From:</span> {origin}
      </div>
      <div>
        <span className='font-medium'>To:</span> {destination}
      </div>
    </div>
  );
};

const MapContainer: FC<TabContentProps> = ({ data }) => {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/envioid/cl84ds0fu000r15mmxg7eamsj",
      zoom: 3,
      center: [118.005351, -2.325613],
      pitch: 40,
      interactive: true,
      maxBounds: [
        [98, -20],
        [142, 8],
      ],
    });

    mapRef.current = map;

    map.on("load", () => {
      const arcs = data.map((order) => {
        return {
          id: order.id,
          code: order.code,
          origin: order.origin?.alias_name ?? "",
          destination: order.destination?.alias_name ?? "",
          source: [order.origin?.longitude ?? 0, order.origin?.latitude ?? 0],
          target: [
            order.destination?.longitude ?? 0,
            order.destination?.latitude ?? 0,
          ],
        };
      });

      const deckOverlay = new DeckOverlay({
        layers: [
          new ArcLayer({
            id: "arc-layer-orders",
            data: arcs,
            getSourcePosition: (d) => d.source,
            getTargetPosition: (d) => d.target,
            getSourceColor: [0, 128, 255],
            getTargetColor: [255, 0, 80],
            getWidth: 2,
            pickable: true,
          }),
        ],
        getTooltip: ({ object }) =>
          object && {
            text: [
              `🧾 ${object.code}`,
              `📍 From: ${object.origin}`,
              `🎯 To: ${object.destination}`,
              `🚚 Carrier: ${object.vendor?.name ?? "N/A"}`,
            ].join("\n"),
            style: {
              backgroundColor: "rgba(0,0,0,0.85)",
              color: "#ffffff",
              fontSize: "12px",
              borderRadius: "4px",
              padding: "8px",
              width: "220px",
              maxWidth: "280px",
              whiteSpace: "pre-line", // ensures newline breaks work
            },
          },
      });

      map.addControl(deckOverlay);
    });

    return () => {
      map.remove();
    };
  }, [data]);

  return <div ref={mapContainer} className='w-full h-full overflow-hidden' />;
};

export default MapContainer;
