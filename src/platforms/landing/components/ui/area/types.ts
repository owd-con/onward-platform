import type { Area } from "@/services/types";

export type AreaOptionsProps = {
  value?: Area | null;
  onChange: (location: Area | null) => void;
  label?: string;
  placeholder?: string;
  prefix?: React.ReactNode;
  type?: string;
  error?: string;
  required?: boolean;
};
