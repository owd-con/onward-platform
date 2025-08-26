import { Input } from "@/components";
import React from "react";
import { Range } from "react-range";
import type { InputSliderProps } from "./types";

export const DualHandleSlider: React.FC<InputSliderProps> = ({
  value,
  onChange,
  minValue,
  maxValue,
  step,
  suffix,
}) => {
  return (
    <div className="flex flex-col gap-3">
      {/* Input number kiri-kanan */}
      <div className="grid grid-cols-2 justify-between gap-2">
        <Input
          className="text-center h-10"
          size="sm"
          type="number"
          value={value[0]}
          onChange={(e) => {
            const val = Math.min(
              Math.max(Number(e.target.value), minValue),
              value[1]
            );
            onChange([val, value[1]]);
          }}
          suffix={suffix}
        />

        <Input
          className="text-center h-10"
          size="sm"
          type="number"
          value={value[1]}
          onChange={(e) => {
            const val = Math.max(
              Math.min(Number(e.target.value), maxValue),
              value[0]
            );
            onChange([value[0], val]);
          }}
          suffix={suffix}
        />
      </div>

      {/* Slider */}
      <Range
        step={step}
        min={minValue}
        max={maxValue}
        values={value}
        onChange={onChange}
        renderTrack={({ props, children }) => (
          <div
            {...props}
            className="relative h-1 w-full bg-base-300 rounded-lg"
          >
            <div
              className="absolute h-1 bg-base-content rounded-lg"
              style={{
                left: `${
                  ((value[0] - minValue) / (maxValue - minValue)) * 100
                }%`,
                width: `${
                  ((value[1] - value[0]) / (maxValue - minValue)) * 100
                }%`,
              }}
            />
            {children}
          </div>
        )}
        renderThumb={({ props }) => (
          <div
            {...props}
            className="h-4 w-4 border-2 bg-base-100 rounded-full shadow"
          />
        )}
      />
    </div>
  );
};
