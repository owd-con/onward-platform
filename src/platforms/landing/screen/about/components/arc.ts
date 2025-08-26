// arcs.ts
type LatLng = { lat: number; lon: number };

export type Arc = {
  from: LatLng;
  to: LatLng;
  color: string;
  width: number;
  lift: number;
  durSec: number;
  delaySec: number;
};

export type City = {
  lat: number;
  lon: number;
};

export const Cities: Record<string, City> = {
  jakarta: { lat: -5.5, lon: 106.3 },
  surabaya: { lat: -6.4, lon: 112.5 },
  banjarmasin: { lat: -3.1, lon: 114.3 },
  palembang: { lat: -2.99, lon: 104.76 },
  padang: { lat: -1.1, lon: 99.55 },
  medan: { lat: 2.1, lon: 98.672 },
  pekanbaru: { lat: 0.507, lon: 101.447 },
  pontianak: { lat: -0.4, lon: 109.34 },
  balikpapan: { lat: -1.24, lon: 116.86 },
  samarinda: { lat: 0.8, lon: 117.6 },
  yogyakarta: { lat: -6.966, lon: 110.42 },
  semarang: { lat: -6.2, lon: 110.2 },
  denpasar: { lat: -7.5, lon: 115.116 },
  flores: { lat: -7.65, lon: 122.2 },
  kupang: { lat: -8.57, lon: 124.2 },
  makassar: { lat: -4.547, lon: 119.54 },
  ambon: { lat: -3.456, lon: 128.49 },
  manokwari: { lat: -1.2, lon: 134.6 },
  sorong: { lat: -0.86, lon: 131.25 },
  jayapura: { lat: -2.533, lon: 140.717 },
  manado: { lat: 0.2, lon: 124.842 },
  bandaAceh: { lat: 4.0, lon: 94.32 },
  maluku: { lat: 1.2, lon: 128.25 },
};

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

const baseArcs: Omit<Arc, "lift" | "durSec" | "delaySec">[] = [
  {
    from: Cities.manado,
    to: Cities.maluku,
    color: "var(--color-info)",
    width: 1,
  },
  {
    from: Cities.jakarta,
    to: Cities.surabaya,
    color: "var(--color-primary)",
    width: 1,
  },
  {
    from: Cities.jakarta,
    to: Cities.banjarmasin,
    color: "var(--color-info)",
    width: 1,
  },
  {
    from: Cities.banjarmasin,
    to: Cities.balikpapan,
    color: "var(--color-primary)",
    width: 1,
  },
  {
    from: Cities.jakarta,
    to: Cities.palembang,
    color: "var(--color-primary)",
    width: 1,
  },
  {
    from: Cities.padang,
    to: Cities.jakarta,
    color: "var(--color-info)",
    width: 1,
  },
  {
    from: Cities.surabaya,
    to: Cities.denpasar,
    color: "var(--color-primary)",
    width: 1,
  },
  {
    from: Cities.makassar,
    to: Cities.ambon,
    color: "var(--color-info)",
    width: 1,
  },
  {
    from: Cities.jakarta,
    to: Cities.medan,
    color: "var(--color-primary)",
    width: 1,
  },
  {
    from: Cities.jakarta,
    to: Cities.pekanbaru,
    color: "var(--color-accent)",
    width: 1,
  },
  {
    from: Cities.jakarta,
    to: Cities.pontianak,
    color: "var(--color-info)",
    width: 1,
  },
  {
    from: Cities.jakarta,
    to: Cities.balikpapan,
    color: "var(--color-accent)",
    width: 1,
  },
  {
    from: Cities.surabaya,
    to: Cities.yogyakarta,
    color: "var(--color-primary)",
    width: 1,
  },
  {
    from: Cities.surabaya,
    to: Cities.semarang,
    color: "var(--color-primary)",
    width: 1,
  },
  {
    from: Cities.surabaya,
    to: Cities.banjarmasin,
    color: "var(--color-info)",
    width: 1,
  },
  {
    from: Cities.makassar,
    to: Cities.surabaya,
    color: "var(--color-info)",
    width: 1,
  },
  {
    from: Cities.ambon,
    to: Cities.sorong,
    color: "var(--color-info)",
    width: 1,
  },
  {
    from: Cities.ambon,
    to: Cities.maluku,
    color: "var(--color-info)",
    width: 1,
  },
  {
    from: Cities.makassar,
    to: Cities.kupang,
    color: "var(--color-info)",
    width: 1,
  },
  {
    from: Cities.denpasar,
    to: Cities.flores,
    color: "var(--color-info)",
    width: 1,
  },
  {
    from: Cities.bandaAceh,
    to: Cities.jakarta,
    color: "var(--color-primary)",
    width: 1,
  },
  {
    from: Cities.bandaAceh,
    to: Cities.medan,
    color: "var(--color-primary)",
    width: 1,
  },
  {
    from: Cities.medan,
    to: Cities.pekanbaru,
    color: "var(--color-primary)",
    width: 1,
  },
  {
    from: Cities.pekanbaru,
    to: Cities.padang,
    color: "var(--color-primary)",
    width: 1,
  },
  {
    from: Cities.manado,
    to: Cities.makassar,
    color: "var(--color-accent)",
    width: 1,
  },
  {
    from: Cities.ambon,
    to: Cities.jayapura,
    color: "var(--color-accent)",
    width: 1,
  },
  {
    from: Cities.manokwari,
    to: Cities.sorong,
    color: "var(--color-primary)",
    width: 1,
  },
  {
    from: Cities.sorong,
    to: Cities.maluku,
    color: "var(--color-info)",
    width: 1,
  },
];

// Generate arcs with random durSec, lift, delaySec
export function generateArcs(): Arc[] {
  return baseArcs.map((arc, i) => ({
    ...arc,
    lift: rand(0.1, 0.2), // subtle arc height
    durSec: rand(1.2, 2.4), // animation duration
    delaySec: rand(0.2, 1.5) + i * 0.05, // random + stagger
  }));
}
