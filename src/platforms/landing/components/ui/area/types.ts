import type { Area } from "../../../types";

export type AreaOptionsProps = {
  value?: Area | null;
  onChange: (location: Area | null) => void;
  placeholder?: string;
  prefix?: React.ReactNode;
};
