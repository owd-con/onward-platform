/* eslint-disable @typescript-eslint/no-explicit-any */
import type { PricingOffer } from "@/services/types";
import { ArcLayer } from "@deck.gl/layers";
import { MapboxOverlay as DeckOverlay } from "@deck.gl/mapbox";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { useEffect, useMemo, useRef, type FC } from "react";
import CardOrderRequest from "./card.detail.dashboard";
import CardOrderDetail from "./card.detail.order";
import type { MapContentProps } from "./helper";

mapboxgl.accessToken =
  "pk.eyJ1IjoiZW52aW9pZCIsImEiOiJja3g0bWx5NjgwN3MwMm9wYXB0cnpxdm43In0.F4GEDaOI0_o6fwWkL2r0lQ";

const DEFAULT_VIEW = {
  center: [118.005351, -2.325613] as [number, number],
  zoom: 3,
  pitch: 60,
};

const MapContainer: FC<MapContentProps> = ({
  data,
  selectedData,
  render,
  footer,
}) => {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const deckRef = useRef<DeckOverlay | null>(null);
  const arcsRef = useRef<
    Array<{
      id: string | number;
      code: string;
      origin: string;
      destination: string;
      source: [number, number];
      target: [number, number];
      mode: string;
    }>
  >([]);

  function isPricingOffer(item: any): item is PricingOffer {
    return (item as PricingOffer).request !== undefined;
  }

  const dataActive = isPricingOffer(selectedData)
    ? selectedData.request
    : selectedData;

  // add near your other refs
  const sourceMarkerRef = useRef<mapboxgl.Marker | null>(null);
  const targetMarkerRef = useRef<mapboxgl.Marker | null>(null);

  // small helper to build a dot marker (no external CSS needed)
  function makeDot(color: string): HTMLElement {
    const el = document.createElement("div");
    el.style.width = "12px";
    el.style.height = "12px";
    el.style.borderRadius = "9999px";
    el.style.boxShadow =
      "0 0 0 3px rgba(255,255,255,0.9), 0 0 10px rgba(0,0,0,0.25)";
    el.style.background = color;
    return el;
  }

  // Build arc objects whenever data changes
  const arcs = useMemo(() => {
    const items =
      // data?.map((order) => ({
      //   id: order.id ?? "",
      //   code: order.code ?? "",
      //   origin: order.origin?.alias_name ?? "",
      //   destination: order.destination?.alias_name ?? "",
      //   mode: order.service?.mode ?? "",
      //   source: [order.origin?.longitude ?? 0, order.origin?.latitude ?? 0] as [
      //     number,
      //     number
      //   ],
      //   target: [
      //     order.destination?.longitude ?? 0,
      //     order.destination?.latitude ?? 0,
      //   ] as [number, number],
      // })) ?? [];
      data?.map((item) => {
        const d = isPricingOffer(item) ? item.request : item;

        return {
          id: item.id ?? "",
          code: d?.code ?? "",
          origin: d?.origin?.alias_name ?? "",
          destination: d?.destination?.alias_name ?? "",
          mode: d?.service?.mode ?? "",
          source: [d?.origin?.longitude ?? 0, d?.origin?.latitude ?? 0] as [
            number,
            number
          ],
          target: [
            d?.destination?.longitude ?? 0,
            d?.destination?.latitude ?? 0,
          ] as [number, number],
        };
      }) ?? [];
    arcsRef.current = items;
    return items;
  }, [data]);

  // Helper: build ArcLayer with selected highlighting
  const buildArcLayer = (selectedId?: string | number) =>
    new ArcLayer({
      id: "arc-layer-orders",
      data: arcsRef.current,
      getSourcePosition: (d) => d.source,
      getTargetPosition: (d) => d.target,
      // RGBA with lower alpha for non-selected arcs
      getSourceColor: (d) => {
        // highlight selected arc
        if (d.id === selectedId) {
          if (d?.mode === "ROAD") return [5, 150, 105, 255]; // teal
          if (d?.mode === "AIR") return [234, 88, 12, 255]; // orange
          if (d?.mode === "SEA") return [37, 99, 235, 255]; // indigo
          return [0, 128, 255, 255]; // fallback highlight
        }

        // dim everything else
        if (d?.mode === "ROAD") return [5, 150, 105, 40];
        if (d?.mode === "AIR") return [234, 88, 12, 40];
        if (d?.mode === "SEA") return [37, 99, 235, 40];

        return [0, 0, 0, 20]; // generic dim fallback
      },
      getTargetColor: (d) => {
        // highlight selected arc
        if (d.id === selectedId) {
          if (d?.mode === "ROAD") return [5, 150, 105, 255]; // teal
          if (d?.mode === "AIR") return [234, 88, 12, 255]; // orange
          if (d?.mode === "SEA") return [37, 99, 235, 255]; // indigo
          return [0, 128, 255, 255]; // fallback highlight
        }

        // dim everything else
        if (d?.mode === "ROAD") return [5, 150, 105, 40];
        if (d?.mode === "AIR") return [234, 88, 12, 40];
        if (d?.mode === "SEA") return [37, 99, 235, 40];

        return [0, 0, 0, 20]; // generic dim fallback
      },
      getWidth: (d) => (d.id === selectedId ? 3 : 1.5),
      pickable: true,
      updateTriggers: {
        getSourceColor: selectedId,
        getTargetColor: selectedId,
        getWidth: selectedId,
      },
    });

  // Init map + deck once
  useEffect(() => {
    if (!mapContainer.current) return;

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/envioid/cl84ds0fu000r15mmxg7eamsj",
      zoom: DEFAULT_VIEW.zoom,
      center: DEFAULT_VIEW.center,
      pitch: DEFAULT_VIEW.pitch,
      interactive: true,
      maxBounds: [
        [98, -20],
        [142, 8],
      ],
    });
    mapRef.current = map;

    map.on("load", () => {
      const deckOverlay = new DeckOverlay({
        layers: [buildArcLayer()],
        getTooltip: ({ object }) =>
          object && {
            text: [
              `🧾 ${object.code}`,
              `📍 From: ${object.origin}`,
              `🎯 To: ${object.destination}`,
            ].join("\n"),
            // deck.gl MapboxOverlay tooltips accept simple styling
            style: {
              backgroundColor: "rgba(0,0,0,0.85)",
              color: "#fff",
              fontSize: "12px",
              borderRadius: "4px",
              padding: "8px",
              whiteSpace: "pre-line",
              width: "220px",
              maxWidth: "280px",
            },
          },
      });

      deckRef.current = deckOverlay;
      map.addControl(deckOverlay);
    });

    return () => {
      map.remove();
    };
  }, []);

  // Update layer data whenever arcs change
  useEffect(() => {
    if (!deckRef.current) return;
    deckRef.current.setProps({
      layers: [buildArcLayer(selectedData?.id)],
    });
  }, [arcs, selectedData?.id]);

  // Zoom/focus on selected arc or reset
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // clear existing markers helper
    const clearMarkers = () => {
      sourceMarkerRef.current?.remove();
      targetMarkerRef.current?.remove();
      sourceMarkerRef.current = null;
      targetMarkerRef.current = null;
    };

    clearMarkers();

    if (dataActive?.origin && dataActive?.destination) {
      const source: [number, number] = [
        dataActive.origin.longitude ?? 0,
        dataActive.origin.latitude ?? 0,
      ];
      const target: [number, number] = [
        dataActive.destination.longitude ?? 0,
        dataActive.destination.latitude ?? 0,
      ];

      // Ignore if coords are zeroed
      const valid =
        Number.isFinite(source[0]) &&
        Number.isFinite(source[1]) &&
        Number.isFinite(target[0]) &&
        Number.isFinite(target[1]) &&
        !(source[0] === 0 && source[1] === 0) &&
        !(target[0] === 0 && target[1] === 0);

      if (valid) {
        const bounds = new mapboxgl.LngLatBounds();
        bounds.extend(source).extend(target);

        map.fitBounds(bounds, {
          padding: { top: 160, bottom: 160, left: 160, right: 160 },
          maxZoom: 12,
          duration: 800,
          pitch: DEFAULT_VIEW.pitch,
        });

        // also refresh layer highlighting
        if (deckRef.current) {
          deckRef.current.setProps({
            layers: [buildArcLayer(dataActive.id)],
          });
        }

        clearMarkers();

        // source marker: single consistent blue (matches your source color)
        const sourceEl = makeDot("rgb(59, 130, 246)");
        sourceMarkerRef.current = new mapboxgl.Marker({
          element: sourceEl,
          anchor: "center",
        })
          .setLngLat(source)
          .addTo(map);

        // target marker: color by mode (matches your target colors)
        const targetEl = makeDot("rgb(249, 115, 22)");
        targetMarkerRef.current = new mapboxgl.Marker({
          element: targetEl,
          anchor: "center",
        })
          .setLngLat(target)
          .addTo(map);
        return;
      }
    }

    // Reset view if no selection
    map.easeTo({
      center: DEFAULT_VIEW.center,
      zoom: DEFAULT_VIEW.zoom,
      pitch: DEFAULT_VIEW.pitch,
      duration: 800,
    });

    if (deckRef.current) {
      deckRef.current.setProps({
        layers: [buildArcLayer(undefined)],
      });
    }
  }, [selectedData]);

  return (
    <div ref={mapContainer} className='w-full h-full overflow-hidden'>
      {render === "dashboard" && dataActive?.id && (
        <div className='absolute z-50 bottom-2 translate-x-1/4 opacity-80'>
          <CardOrderRequest data={dataActive ?? {}} />
        </div>
      )}

      {render === "order" && selectedData?.id && (
        <div className='absolute z-50 bottom-2 opacity-80 flex-1 flex w-full p-6'>
          <CardOrderDetail data={dataActive ?? {}} footer={footer} />
        </div>
      )}
    </div>
  );
};

export default MapContainer;
