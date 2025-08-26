import { Input } from "@/components";
import { useState } from "react";
import { Range } from "react-range";

export const DualHandleSlider = () => {
  const [values, setValues] = useState([20, 80]);

  const STEP = 1;
  const MIN = 0;
  const MAX = 100;

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 justify-between gap-2">
        <Input
          className="text-center h-10"
          size="sm"
          type="number"
          value={values[0]}
          onChange={(e) => {
            const val = Math.min(Number(e.target.value), values[1]);
            setValues([val, values[1]]);
          }}
        />

        <Input
          className="text-center h-10"
          type="number"
          value={values[1]}
          onChange={(e) => {
            const val = Math.max(Number(e.target.value), values[0]);
            setValues([values[0], val]);
          }}
        />
      </div>

      <Range
        step={STEP}
        min={MIN}
        max={MAX}
        values={values}
        onChange={(vals) => setValues(vals)}
        renderTrack={({ props, children }) => (
          <div
            {...props}
            className="relative h-1 w-full bg-base-300 rounded-lg"
          >
            <div
              className="absolute h-1 bg-base-content rounded-lg"
              style={{
                left: `${((values[0] - MIN) / (MAX - MIN)) * 100}%`,
                width: `${((values[1] - values[0]) / (MAX - MIN)) * 100}%`,
              }}
            />
            {children}
          </div>
        )}
        renderThumb={({ index, props }) => (
          <div
            {...props}
            className="h-4 w-4 border-2 bg-base-100 rounded-full shadow"
          />
        )}
      />

      <div className="text-center text-sm">
        Range: {values[0]} - {values[1]}
      </div>
    </div>
  );
};
