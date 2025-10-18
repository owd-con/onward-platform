import { IconPlane, IconShipFill, IconShippingFast } from "@/assets/icons";
import { Badge, type BadgeVariant } from "@/components";
import clsx from "clsx";
import type { ReactNode } from "react";
import { MdBrightnessAuto } from "react-icons/md";

export function modaIcon(moda: string, size: "sm" | "lg"): ReactNode {
  const sizeClass = {
    sm: "w-10 h-10",
    lg: "w-19 h-19",
  }[size];

  const iconSizeClass = {
    sm: "w-5 h-5",
    lg: "w-8 h-8",
  }[size];

  switch (moda) {
    case "AUTOMATIC":
      return (
        <div
          className={clsx(
            "flex place-items-center place-content-center rounded-xl bg-indigo-600",
            sizeClass
          )}
        >
          <MdBrightnessAuto className={clsx("text-white", iconSizeClass)} />
        </div>
      );

    case "AIR":
      return (
        <div
          className={clsx(
            "flex place-items-center place-content-center rounded-xl bg-accent",
            sizeClass
          )}
        >
          <IconPlane className={clsx("text-accent-content", iconSizeClass)} />
        </div>
      );

    case "SEA":
      return (
        <div
          className={clsx(
            "flex place-items-center place-content-center rounded-xl bg-info",
            sizeClass
          )}
        >
          <IconShipFill className={clsx("text-info-content", iconSizeClass)} />
        </div>
      );

    case "ROAD":
      return (
        <div
          className={clsx(
            "flex place-items-center place-content-center rounded-xl bg-primary",
            sizeClass
          )}
        >
          <IconShippingFast
            className={clsx("text-primary-content", iconSizeClass)}
          />
        </div>
      );

    default:
      return (
        <div
          className={clsx(
            "flex place-items-center place-content-center rounded-xl bg-primary",
            sizeClass
          )}
        >
          <IconShippingFast
            className={clsx("text-primary-content", iconSizeClass)}
          />
        </div>
      );
  }
}

const statusVariantMap: Record<string, BadgeVariant> = {
  submitted: "info",
  active: "info",
  offered: "accent",
  accepted: "success",
  closed: "default",
  new: "default",
  pending: "default",
  on_pickup: "accent",
  unpaid: "default",
  on_delivery: "info",
  partial_paid: "accent",
  delivered: "success",
  paid: "success",
  published: "accent",
  process: "info",
  cancelled: "error",
  rejected: "error",
  disputed: "default",
  completed: "success",
  "waiting carrier approval": "warning",
  "waiting for approval": "success",
  "waiting shipper payment": "success",
};

export function statusBadge(status: string): ReactNode {
  const normalized = status.toLowerCase();
  const variant = statusVariantMap[normalized] || "default";
  const label = normalized.replace(/_/g, " ");

  return (
    <Badge
      variant={variant}
      size="sm"
      appearance="soft"
      className="!capitalize"
    >
      {label}
    </Badge>
  );
}

export function labelIndicator(label: string, value: number) {
  return (
    <div className="flex items-center gap-2 px-4 transition-all duration-300 ease-in-out peer-checked:scale-105 ">
      <span>{label}</span>
      <Badge
        size="xs"
        className="transition-colors duration-300 group-has-[input:checked]:bg-base-content/80 group-has-[input:checked]:border-base-content/80"
      >
        {value}
      </Badge>
    </div>
  );
}
