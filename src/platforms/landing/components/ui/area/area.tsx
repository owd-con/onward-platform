import { Button, Dropdown, Input, Loading } from "@/components";
import { useLocation } from "@/services/location/hooks";
import React, { useEffect, useMemo, useState } from "react";
import type { Area } from "@/services/types";
import type { AreaOptionsProps } from "./types";

import { getAreaContextLabel, getAreaIcon, getLatLon } from "./helper";
import MiniMap from "./minimap";

const AreaOptions: React.FC<AreaOptionsProps> = ({
  value,
  onChange,
  placeholder,
  prefix,
  label,
  type,
  error,
  required,
}) => {
  const { getLocationAreaFind, getLocationAreaFindResult } = useLocation();

  const [data, setData] = useState<Area[]>([]);
  const [query, setQuery] = useState<string>("");
  const [open, setOpen] = useState<boolean>(false);
  const [hoveredId, setHoveredId] = useState<string | number | null>(null);

  useEffect(() => {
    if (query === "" || getLocationAreaFindResult.isLoading) return;

    const handler = setTimeout(() => {
      getLocationAreaFind({ search: query, type });
    }, 500);

    return () => clearTimeout(handler);
  }, [query, type]);

  useEffect(() => {
    if (getLocationAreaFindResult.isSuccess) {
      setData(getLocationAreaFindResult.data?.data);
    }
  }, [getLocationAreaFindResult]);

  // Points for the mini map
  const points = useMemo(
    () =>
      (data ?? [])
        .map((d, i) => {
          const pos = getLatLon(d);
          if (!pos) return null;
          const id = d.id ?? i;
          return {
            id,
            lat: pos.lat,
            lon: pos.lon,
            color: "var(--color-primary)",
            active: (value && (value.id ?? -1) === id) || hoveredId === id,
          };
        })
        .filter(Boolean) as {
        id: string | number;
        lat: number;
        lon: number;
        color?: string;
        active?: boolean;
      }[],
    [data, hoveredId, value]
  );

  const loading =
    getLocationAreaFindResult.isLoading || getLocationAreaFindResult.isFetching;

  let inputSuffix: React.ReactNode = null; // keep original suffix if you want
  if (loading) {
    inputSuffix = (
      <Loading variant="spinner" size="xs" center className="text-base-300" />
    );
  } else if ((value || query) && !loading) {
    inputSuffix = (
      <Button
        onClick={(e) => {
          e.stopPropagation();
          onChange(null);
          setQuery("");
        }}
        variant="error"
        shape="circle"
        size="xs"
        styleType="soft"
        className="text-error hover:text-base-100 !p-0"
      >
        &times;
      </Button>
    );
  }

  return (
    <Dropdown
      trigger={
        <Input
          required={required}
          label={label}
          placeholder={placeholder}
          className="flex-1"
          value={value?.name || query}
          prefix={prefix}
          suffix={inputSuffix}
          error={error}
          onChange={(e) => {
            onChange(null);
            setQuery(e.target.value);
            setOpen(true);
          }}
        />
      }
      open={open}
      className="!cursor-pointer w-full"
      contentClassName="px-0 !z-50"
    >
      {!loading && data.length === 0 && query !== "" && (
        <div className="px-3 py-4 text-sm text-base-content/50 text-center">
          No locations found. Try another search.
        </div>
      )}
      {data.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-[1fr_300px]">
          <div className="w-100">
            {data?.map((d: Area, i: number) => {
              const key = d.id ?? i;
              return (
                <div
                  key={key}
                  className="px-3 py-3 border-b border-base-200 hover:bg-base-200 cursor-pointer"
                  onMouseEnter={() => setHoveredId(key)}
                  onMouseLeave={() =>
                    setHoveredId((prev) => (prev === key ? null : prev))
                  }
                  onClick={() => {
                    onChange(d);
                    setHoveredId(key);
                    setQuery("");
                    setOpen(false);
                  }}
                >
                  <div className="flex items-center gap-2">
                    <div className="flex-shrink-0">{getAreaIcon(d)}</div>
                    <div className="flex flex-col">
                      <div className="text-xs font-semibold tracking-wide">
                        {d?.name}
                      </div>
                      <div className="text-base-content/30 text-xs/2 leading-[14px]">
                        {getAreaContextLabel(d)}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="hidden sm:flex items-center justify-center p-2 border-l border-base-200 bg-base-100">
            <MiniMap
              points={points}
              hoveredId={hoveredId}
              width={280}
              height={280}
            />
          </div>
        </div>
      )}
    </Dropdown>
  );
};

export default AreaOptions;
