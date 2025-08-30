import { IconPlane, IconShipFill, IconShippingFast } from "@/assets/icons";
import { Badge, type BadgeVariant } from "@/components";
import type React from "react";

export function modaIcon(moda: string): React.ReactNode {
  switch (moda) {
    case "AIR":
      return (
        <div className="w-10 h-10 flex items-center justify-center rounded bg-accent">
          <IconPlane className="w-5 h-5 text-accent-content" />
        </div>
      );

    case "SEA":
      return (
        <div className="w-10 h-10 flex items-center justify-center rounded bg-info">
          <IconShipFill className="w-5 h-5 text-info-content" />
        </div>
      );

    case "ROAD":
      return (
        <div className="w-10 h-10 flex items-center justify-center rounded bg-primary">
          <IconShippingFast className="w-5 h-5 text-primary-content" />
        </div>
      );

    default:
      return (
        <div className="w-10 h-10 flex items-center justify-center rounded bg-primary">
          <IconShippingFast className="w-5 h-5 text-primary-content" />
        </div>
      );
  }
}

const statusVariantMap: Record<string, BadgeVariant> = {
  submitted: "default",
  offered: "accent",
  accepted: "success",
  closed: "error",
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
  completed: "success",
};

export function statusBadge(status: string): React.ReactNode {
  const normalized = status.toLowerCase();
  const variant = statusVariantMap[normalized] || "default";
  const label = normalized.replace(/_/g, " ");

  return (
    <Badge variant={variant} size="xs">
      {label}
    </Badge>
  );
}
