export type SelectOptionValue = {
  id?: string | number;
  value?: string;
  label?: string;
  label_id?: string;
  label_en?: string;
};

export type LocationType = "region" | "airport" | "seaport";
export type ServiceType = "DTD" | "DTP" | "PTD" | "PTP";
