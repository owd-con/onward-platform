import clsx from "clsx";
import React from "react";
import type { Area, Route } from "@/services/types";
import type { RouteLineProps } from "./types";
import { Tooltip } from "@/components";
import { IconAirport, IconAnchor, IconBuildingFill } from "@/assets/icons";

// 🔹 warna garis berdasarkan tipe area
function getLineColor(fromType?: Area["type"], toType?: Area["type"]) {
  if (fromType === "region" && (toType === "airport" || toType === "seaport"))
    return "bg-primary";
  if (fromType === "airport" && toType === "airport") return "bg-accent";
  if (fromType === "seaport" && toType === "seaport") return "bg-info";
  if ((fromType === "airport" || fromType === "seaport") && toType === "region")
    return "bg-primary";
  if (fromType === "region" && toType === "region") return "bg-primary";
  return "bg-transparent";
}

// 🔹 icon berdasarkan tipe area
function getIcon(type?: Area["type"]) {
  if (type === "region") return <IconBuildingFill className="h-4 w-4" />;
  if (type === "airport") return <IconAirport />;
  if (type === "seaport") return <IconAnchor />;
  return null;
}

// 🔹 mapping warna dot
const DOT_COLORS = {
  region: { normal: "bg-primary", light: "bg-primary/10 text-primary" },
  airport: { normal: "bg-accent", light: "bg-accent/10 text-accent" },
  seaport: { normal: "bg-info", light: "bg-info/10 text-info" },
  default: { normal: "bg-gray-400", light: "bg-gray-400/10" },
};

// 🔹 fungsi helper untuk warna dot
function getDotColor(type?: Area["type"], opacity: string = "") {
  const key: keyof typeof DOT_COLORS =
    type === "region" || type === "airport" || type === "seaport"
      ? type
      : "default";
  const colors = DOT_COLORS[key];
  return opacity ? colors.light : colors.normal;
}

function getStopTitle(stop: Route, i: number, routes: Route[]) {
  const isFirst = i === 0;
  const isLast = i === routes.length - 1;
  const type = stop.area?.type;

  if (isFirst) {
    return "Pick up point";
  }

  if (isLast) {
    return "Drop point";
  }

  if (i === 1) {
    // Titik kedua dari start
    if (type === "airport") return "Airport of Origin";
    if (type === "seaport") return "Port of Origin";
  }

  if (i === routes.length - 2) {
    // Titik kedua dari akhir
    if (type === "airport") return "Airport of Discharge";
    if (type === "seaport") return "Port of Discharge";
  }

  // Titik tengah
  if (type === "airport") return "Intermediate Airport";
  if (type === "seaport") return "Intermediate Port";
  return "Stop";
}

// 🔹 render titik
function renderDot(
  stop: Route,
  isEndpoint = false,
  index = 0,
  routes: Route[]
) {
  return (
    <Tooltip
      className="!p-0"
      label={
        <div className="w-52 !rounded-lg overflow-hidden">
          <div
            className={clsx(
              "flex px-3 py-2 place-items-center gap-2 ",
              getDotColor(stop.area?.type, "20")
            )}
          >
            <div
              className={clsx(
                "h-7 w-7 text-base-100 flex place-items-center place-content-center rounded",
                getDotColor(stop.area?.type)
              )}
            >
              {getIcon(stop.area?.type)}
            </div>
            <div className="text-sm font-semibold">
              {getStopTitle(stop, index, routes)}
            </div>
          </div>
          <div className="px-3 py-2">
            <div className="font-semibold text-xs leading-4">
              {stop?.area?.name}
            </div>
            <div className="font-normal text-xs leading-4">
              {stop?.area?.name === stop?.area?.administrative_area?.regency
                ? ""
                : `${stop?.area?.administrative_area?.regency}, `}
              {stop?.area?.administrative_area?.province}
            </div>
          </div>
        </div>
      }
      position={
        index === 0
          ? "right" // titik awal → tooltip di kanan
          : index === routes.length - 1
          ? "left" // titik akhir → tooltip di kiri
          : "bottom" // titik tengah → tooltip di bawah
      }
    >
      <div
        key={index}
        className={clsx(
          "relative z-10 w-4 h-4 rounded-full outline-2 outline-base-100",
          getDotColor(stop.area?.type)
        )}
      >
        <div
          className={clsx(
            "absolute text-center whitespace-nowrap",
            isEndpoint
              ? "-top-6 text-xs md:text-sm font-semibold"
              : "text-xs text-base-content/70 top-4",
            index === 0
              ? "left-0" // titik awal → tooltip di kanan
              : index === routes.length - 1
              ? "right-0" // titik akhir → tooltip di kiri
              : "left-1/2 -translate-x-1/2" // titik tengah → tooltip di bawah
          )}
        >
          <div className="flex items-center gap-1">
            {index !== routes.length - 1 && getIcon(stop.area?.type)}
            <span>
              {stop.area?.name}
              {/* {stop.area?.administrative_area?.country
              ? `, ${stop.area?.administrative_area.country}`
              : ""} */}
            </span>
            {index === routes.length - 1 && getIcon(stop.area?.type)}
          </div>
        </div>
      </div>
    </Tooltip>
  );
}

const RouteLine: React.FC<RouteLineProps> = ({ routes = [] }) => {
  if (routes.length < 2) {
    // kalau kurang dari 2, cukup render titik tunggal
    return (
      <div className="flex">
        {routes.map((stop, i) => renderDot(stop, true, i, routes))}
      </div>
    );
  }

  return (
    <div className="relative flex items-center pb-2">
      {routes.map((stop, i) => (
        <React.Fragment key={i}>
          {/* Titik */}
          {renderDot(stop, i === 0 || i === routes.length - 1, i, routes)}

          {/* Garis ke titik berikutnya */}
          {i < routes.length - 1 && (
            <div className="relative h-[2px] bg-gray-300 flex-1">
              <div
                className={clsx(
                  "absolute top-1/2 -translate-y-1/2 left-2 right-2 h-[4px] rounded-full",
                  getLineColor(stop.area?.type, routes[i + 1].area?.type)
                )}
              />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default RouteLine;
