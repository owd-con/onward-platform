import type { LocationType, ServiceType } from "./types";

export const toNum = (val: string | number | null | undefined) => {
  if (val === null || val === undefined) return null;
  if (typeof val === "number") return val;
  if (val.trim() === "") return null;
  const parsed = Number(val);
  return isNaN(parsed) ? null : parsed;
};

export const isFieldVisible = (
  field: string,
  serviceOpt: string,
  serviceName?: string,
  byUnits?: boolean
): boolean => {
  if (!serviceName) return false;

  if (serviceOpt === "Automatic") {
    return field === "volume" || field === "weight";
  }

  // --- SEA ---
  if (serviceOpt === "SEA") {
    if (serviceName === "Full Container Load") {
      return (
        field === "container_quantity" ||
        field === "weight" ||
        field === "freight_terms_id"
      );
    }
    if (serviceName === "Less Container Load") {
      if (byUnits) {
        return field === "items";
      }
      return field === "volume" || field === "weight";
    }
  }

  // --- ROAD ---
  if (serviceOpt === "ROAD") {
    if (serviceName === "Full Container Load") {
      return field === "container_quantity" || field === "weight";
    }
    if (serviceName === "Full Truck Load") {
      return field === "quantity_of_truck" || field === "weight";
    }
    if (serviceName === "Less Truck Load") {
      if (byUnits) {
        return field === "items";
      }
      return field === "volume" || field === "weight";
    }
  }

  // --- AIR ---
  if (serviceOpt === "AIR") {
    if (serviceName === "Standard Cargo") {
      if (byUnits) {
        return field === "items" || field === "freight_terms_id";
      }
      return (
        field === "volume" || field === "weight" || field === "freight_terms_id"
      );
    }
    if (serviceName === "ULD Container") {
      return (
        field === "container_quantity" ||
        field === "weight" ||
        field === "freight_terms_id"
      );
    }
  }

  return false;
};

export const SERVICE_MAPPING: Record<
  LocationType,
  Record<LocationType, ServiceType>
> = {
  region: {
    region: "DTD", // Door → Door
    airport: "DTP", // Door → Airport
    seaport: "DTP", // Door → Seaport
  },
  airport: {
    region: "PTD", // Airport → Door
    airport: "PTP", // Airport → Airport
    seaport: "PTP", // Airport → Seaport (jarang, transshipment)
  },
  seaport: {
    region: "PTD", // Seaport → Door
    airport: "PTP", // Seaport → Airport (jarang, transshipment)
    seaport: "PTP", // Seaport → Seaport
  },
};
