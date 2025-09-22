import type { Area } from "@/services/types";

type BaseProps = {
  label?: string;
  placeholder?: string;
  prefix?: React.ReactNode;
  type?: string;
  error?: string;
  required?: boolean;
};

export type AreaOptionsSingleProps = BaseProps & {
  value?: Area | null;
  onChange: (value: Area | null) => void;
  multi?: false;
};

export type AreaOptionsMultiProps = BaseProps & {
  value?: Area[];
  onChange: (value: Area[]) => void;
  multi: true;
};

export type AreaOptionsProps = AreaOptionsSingleProps | AreaOptionsMultiProps;
