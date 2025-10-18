/* eslint-disable @typescript-eslint/no-explicit-any */
import type { ReactNode } from "react";
import type {
  Area,
  Pricing,
  Route,
  ShippingType,
  ShippingVariant,
} from "@/services/types";

export type LocationOptionsProps = {
  open: boolean;
  setOpen?: (open: boolean) => void;
  value?: Area | null;
  onChange: (location: Area | null) => void;
  placeholder?: string;
  suffix?: ReactNode;
};

export type ServicesOptionsProps = {
  value?: ShippingType | null;
  onChange: (service: ShippingType | null) => void;
  onClear?: () => void;
};

export type VariantOptionsProps = {
  data: ShippingVariant[];
  value?: ShippingVariant | null;
  onChange: (variant: ShippingVariant | null) => void;
  onClear?: () => void;
};

export type ResultPricingProps = {
  data?: Pricing;
  hideAction?: boolean;
  className?: string;
};

export interface RouteLineProps {
  routes?: Route[];
}

export interface InputSliderProps {
  value: number[];
  onChange: (v: number[]) => void;
  minValue: number;
  maxValue: number;
  step: number;
  suffix?: ReactNode;
}

export type SelectOptionValue = {
  id?: string | number;
  value?: string | number;
  label?: string;
  label_id?: string;
  label_en?: string;
  class?: number;
  category?: string;
  un?: string;
  description?: string;
};

export type LocationType = "region" | "airport" | "seaport";
export type ServiceType = "DTD" | "DTP" | "PTD" | "PTP";

export type FormRequestRef = {
  buildPayload: () => any;
};
