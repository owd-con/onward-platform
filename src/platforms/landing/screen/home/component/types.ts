export type Location = {
  id: string;
  name: string;
  administrative_area: {
    province: string;
    country: string;
  };
};

export type LocationOptionsProps = {
  open: boolean;
  setOpen?: (open: boolean) => void;
  value?: Location | null;
  onChange: (location: Location | null) => void;
  placeholder?: string;
  suffix?: React.ReactNode;
};

export type Service = {
  id: string;
  name: string;
  modes: ServiceMode[];
};

export type ServiceMode = {
  name: string;
  types?: ServiceType[];
};

export type ServiceType = {
  id?: string;
  name?: string;
  variants?: ServiceTypeVariants[];
};

export type ServiceTypeVariants = {
  id?: string;
  variant?: string;
};

export type ServicesOptionsProps = {
  value?: ServiceType | null;
  onChange: (service: ServiceType | null) => void;
};
