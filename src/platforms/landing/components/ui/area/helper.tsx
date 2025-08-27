/* eslint-disable @typescript-eslint/no-explicit-any */
import { LuAnchor, LuLandmark, LuMapPin, LuPlane } from "react-icons/lu";
import type { Area } from "@/services/types";

export function getLatLon(area: Area): { lat: number; lon: number } | null {
  const c: any = area;

  const num = (v: any) => {
    const n = typeof v === "string" ? parseFloat(v) : v;
    return Number.isFinite(n) ? n : null;
  };
  const pick = (o: any, ...keys: string[]) => {
    for (const k of keys) {
      const v = o?.[k];
      const n = num(v);
      if (n !== null) return n;
    }
    return null;
  };

  // ✅ your API root fields
  {
    const lat = pick(c, "latitude", "lat");
    const lon = pick(c, "longitude", "lon", "lng");
    if (lat !== null && lon !== null) return { lat, lon };
  }

  // common nested containers
  for (const box of [c.center, c.location, c.geo, c.point, c.position]) {
    if (!box) continue;
    const lat = pick(box, "latitude", "lat", "y");
    const lon = pick(box, "longitude", "lon", "lng", "x");
    if (lat !== null && lon !== null) return { lat, lon };
  }

  // arrays / geojson fallbacks
  if (Array.isArray(c.coordinates) && c.coordinates.length >= 2) {
    const a = num(c.coordinates[0]);
    const b = num(c.coordinates[1]);
    if (a !== null && b !== null) {
      const isLonFirst = Math.abs(b) <= 90 && Math.abs(a) > 90;
      return isLonFirst ? { lat: b, lon: a } : { lat: a, lon: b };
    }
  }
  if (c.geometry?.type === "Point" && Array.isArray(c.geometry.coordinates)) {
    const [lon, lat] = c.geometry.coordinates;
    const nlat = num(lat),
      nlon = num(lon);
    if (nlat !== null && nlon !== null) return { lat: nlat, lon: nlon };
  }

  return null;
}

export function getAreaIcon(area: Area): React.ReactNode {
  switch (area.type) {
    case "region":
      return <LuLandmark className="w-5 h-5 text-gray-400" />;

    case "seaport":
      return <LuAnchor className="w-5 h-5 text-gray-400" />;

    case "airport":
      return <LuPlane className="w-5 h-5 text-gray-400" />;

    case "place":
      return <LuMapPin className="w-5 h-5 text-gray-400" />;

    default:
      return <LuMapPin className="w-5 h-5 text-gray-400" />;
  }
}

export function getAreaContextLabel(area: Area): string {
  if (!area?.administrative_area) return "";

  const { country, province, regency, district } = area.administrative_area;

  switch (area.subtype) {
    case "province":
      return [country].filter(Boolean).join(", ");

    case "regency":
      return province ?? "";

    case "district":
      return [regency, province].filter(Boolean).join(", ");

    case "village":
      return [district, regency, province].filter(Boolean).join(", ");

    case "port":
      return [regency, province].filter(Boolean).join(", ");

    case "place":
      return [regency, province].filter(Boolean).join(", ");

    default:
      return [regency, province].filter(Boolean).join(", ");
  }
}
