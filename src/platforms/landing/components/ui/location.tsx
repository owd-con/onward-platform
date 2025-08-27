import { Dropdown, Input } from "@/components";
import { useLocation } from "@/services/location/hooks";
import React, { useEffect, useState } from "react";
import type { LocationOptionsProps } from "./types";
import type { Area } from "@/services/types";

const LocationOptions: React.FC<LocationOptionsProps> = ({
  open,
  setOpen,
  value,
  onChange,
  placeholder,
  suffix,
}) => {
  const { getLocationAreaFind, getLocationAreaFindResult } = useLocation();

  const [data, setData] = useState<Area[]>([]);
  const [query, setQuery] = useState<string>("");

  useEffect(() => {
    const handler = setTimeout(() => {
      getLocationAreaFind({ search: query });
    }, 500);

    return () => clearTimeout(handler);
  }, [query]);

  useEffect(() => {
    if (getLocationAreaFindResult.isSuccess) {
      setOpen?.(true);
      setData(getLocationAreaFindResult.data?.data);
    }
  }, [getLocationAreaFindResult]);

  return (
    <Dropdown
      trigger={
        <Input
          placeholder={placeholder}
          className="flex-1"
          value={value?.name || query}
          suffix={suffix}
          onChange={(e) => {
            onChange(null);
            setQuery(e.target.value);
          }}
        />
      }
      open={open}
      contentClassName="px-0"
    >
      {data?.map((d: Area, i: number) => (
        <div
          key={i}
          className="px-2 py-1 border-b border-base-200 hover:bg-base-200 cursor-pointer"
          onClick={() => {
            onChange(d);
            setQuery("");
            setOpen?.(false);
          }}
        >
          <div className="text-xs font-semibold tracking-wide">
            {d?.name}, {d?.administrative_area?.province}
          </div>
          <div className="text-xs text-base-content font-thin">
            {d?.administrative_area?.country}
          </div>
        </div>
      ))}
    </Dropdown>
  );
};

export default LocationOptions;
