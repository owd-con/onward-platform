import clsx from "clsx";
import React from "react";
import { FaBuilding, FaAnchor, FaPlane } from "react-icons/fa";
import type { Area, Route } from "../../types";
import type { RouteLineProps } from "./types";
import { Tooltip } from "@/components";

// 🔹 warna garis berdasarkan tipe area
function getLineColor(fromType?: Area["type"], toType?: Area["type"]) {
  if (fromType === "region" && (toType === "airport" || toType === "seaport"))
    return "bg-green-600";
  if (fromType === "airport" && toType === "airport") return "bg-blue-600";
  if (fromType === "seaport" && toType === "seaport") return "bg-red-600";
  if ((fromType === "airport" || fromType === "seaport") && toType === "region")
    return "bg-green-600";
  if (fromType === "region" && toType === "region") return "bg-green-600";
  return "bg-transparent";
}

// 🔹 icon berdasarkan tipe area
function getIcon(type?: Area["type"]) {
  if (type === "region") return <FaBuilding />;
  if (type === "airport") return <FaPlane />;
  if (type === "seaport") return <FaAnchor />;
  return null;
}

// 🔹 warna titik berdasarkan tipe area
function getDotColor(type?: Area["type"]) {
  if (type === "region") return "bg-green-600 border-green-700";
  if (type === "airport") return "bg-blue-600 border-blue-700";
  if (type === "seaport") return "bg-red-600 border-red-700";
  return "bg-gray-400 border-gray-600";
}

// 🔹 render titik
function renderDot(stop: Route, isEndpoint = false, index = 0) {
  return (
    <Tooltip
      label={
        <div className="w-52">
          <div>place of loading</div>
        </div>
      }
      position="bottom"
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
              ? "-top-6 text-sm font-semibold"
              : "text-xs text-base-content/70 top-4",
            index === 0 ? "left-0" : "left-1/2 -translate-x-1/2"
          )}
        >
          <div className="flex items-center gap-1">
            {getIcon(stop.area?.type)}
            <span>
              {stop.area?.name}
              {/* {stop.area?.administrative_area?.country
              ? `, ${stop.area?.administrative_area.country}`
              : ""} */}
            </span>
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
        {routes.map((stop, i) => renderDot(stop, true, i))}
      </div>
    );
  }

  return (
    <div className="relative flex items-center w-5/6 pb-5">
      {routes.map((stop, i) => (
        <React.Fragment key={i}>
          {/* Titik */}
          {renderDot(stop, i === 0 || i === routes.length - 1, i)}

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
