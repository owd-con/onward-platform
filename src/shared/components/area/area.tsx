import React, { useEffect, useMemo, useState } from "react";
import clsx from "clsx";

import { useLocation } from "@/services/location/hooks";
import type { Area } from "@/services/types";

import { Button, Dropdown, Input, Loading } from "@/components";

import MiniMap from "./minimap";
import type { AreaOptionsProps } from "./types";
import { getAreaContextLabel, getAreaIcon, getLatLon } from "./helper";

const AreaOptions: React.FC<AreaOptionsProps> = ({
  value,
  onChange,
  placeholder,
  prefix,
  label,
  type,
  error,
  required,
  multi = false,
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
      setData(getLocationAreaFindResult.data?.data ?? []);
    }
  }, [getLocationAreaFindResult]);

  // Points untuk minimap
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
            active:
              (multi
                ? (value as Area[] | undefined)?.some((v) => v.id === id)
                : (value as Area | null)?.id === id) || hoveredId === id,
          };
        })
        .filter(Boolean) as {
        id: string | number;
        lat: number;
        lon: number;
        color?: string;
        active?: boolean;
      }[],
    [data, hoveredId, value, multi]
  );

  const loading =
    getLocationAreaFindResult.isLoading || getLocationAreaFindResult.isFetching;

  // Input suffix (clear button / loading)
  let inputSuffix: React.ReactNode = null;
  if (loading) {
    inputSuffix = (
      <Loading variant="spinner" size="xs" center className="text-base-300" />
    );
  } else if ((value || query) && !loading && !multi) {
    inputSuffix = (
      <Button
        onClick={(e) => {
          e.stopPropagation();
          if (multi) {
            (onChange as (v: Area[]) => void)([]);
          } else {
            (onChange as (v: Area | null) => void)(null);
          }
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

  // Input value
  const inputValue = multi ? query : (value as Area | null)?.name || query;

  return (
    <div className="flex flex-col gap-2 flex-1 w-full">
      <Dropdown
        trigger={
          <Input
            required={required}
            label={label}
            placeholder={placeholder}
            className="flex-1"
            value={inputValue}
            prefix={prefix}
            suffix={inputSuffix}
            error={error}
            onChange={(e) => {
              if (!multi) {
                (onChange as (v: Area | null) => void)(null);
              }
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
          <div className="px-3 py-4 text-sm text-base-content/50 text-center w-full">
            No locations found. Try another search.
          </div>
        )}
        {data.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-[1fr_300px]">
            <div className="w-100">
              {data.map((d: Area, i: number) => {
                const key = d.id ?? i;
                const isSelected = multi
                  ? (value as Area[] | undefined)?.some((v) => v.id === key)
                  : (value as Area | null)?.id === key;

                return (
                  <div
                    key={key}
                    className={clsx(
                      "px-3 py-3 border-b border-base-200 hover:bg-base-200 cursor-pointer",
                      isSelected && "bg-primary/5 text-primary"
                    )}
                    onMouseEnter={() => setHoveredId(key)}
                    onMouseLeave={() =>
                      setHoveredId((prev) => (prev === key ? null : prev))
                    }
                    onClick={() => {
                      if (multi) {
                        const current = Array.isArray(value) ? value : [];
                        const exists = current.some((v) => v.id === d.id);
                        const next = exists
                          ? current.filter((v) => v.id !== d.id)
                          : [...current, d];

                        (onChange as (v: Area[]) => void)(next);
                        setHoveredId(key);
                        setQuery("");
                      } else {
                        (onChange as (v: Area | null) => void)(d);
                        setHoveredId(key);
                        setQuery("");
                        setOpen(false);
                      }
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

      {/* Chip list kalau multi */}
      {multi && Array.isArray(value) && value.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {value.map((v) => (
            <div
              key={v.id}
              className="flex items-center gap-1 px-2 py-1 bg-base-200 rounded-full text-sm"
            >
              {v.name}
              <button
                className="ml-1 text-error"
                onClick={() => {
                  const next = (value as Area[]).filter(
                    (item) => item.id !== v.id
                  );
                  (onChange as (v: Area[]) => void)(next);
                }}
              >
                &times;
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AreaOptions;
