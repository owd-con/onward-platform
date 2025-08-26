import React from "react";
import clsx from "clsx";
import type { TooltipProps } from "./types";

export const Tooltip: React.FC<TooltipProps> = ({
  children,
  label,
  position = "top",
  size = "md",
  variant = "default",
  className,
}) => {
  const positionClass = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  }[position];

  const arrowClass = {
    top: "bottom-[-4px] left-1/2 -translate-x-1/2 rotate-45",
    bottom: "top-[-4px] left-1/2 -translate-x-1/2 rotate-45",
    left: "right-[-4px] top-1/2 -translate-y-1/2 rotate-45",
    right: "left-[-4px] top-1/2 -translate-y-1/2 rotate-45",
  }[position];

  const sizeClass = {
    xs: "text-xs px-2 py-1",
    sm: "text-sm px-2 py-1",
    md: "text-base px-3 py-1.5",
    lg: "text-lg px-4 py-2",
  }[size];

  const variantClass = {
    default: "bg-base-100",
    neutral: "bg-neutral text-base-100",
    primary: "bg-primary text-base-100",
    secondary: "bg-secondary text-base-100",
    accent: "bg-accent text-base-100",
    info: "bg-info text-base-100",
    success: "bg-success text-base-100",
    warning: "bg-warning text-base-100",
    error: "bg-error text-base-100",
  }[variant];

  return (
    <div className={clsx("relative inline-block group")}>
      {children}

      {/* Tooltip container */}
      <div
        className={clsx(
          "absolute opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-opacity rounded shadow-lg z-50 min-w-fit",
          positionClass,
          sizeClass,
          variantClass,
          className
        )}
      >
        {label}

        {/* Arrow */}
        <div className={clsx("absolute w-2 h-2 bg-inherit", arrowClass)} />
      </div>
    </div>
  );
};
