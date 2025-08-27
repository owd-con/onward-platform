import type { Area } from "@/services/types";

export type AreaOptionsProps = {
  value?: Area | null;
  onChange: (location: Area | null) => void;
  placeholder?: string;
  prefix?: React.ReactNode;
};
