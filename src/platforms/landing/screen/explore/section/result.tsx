import React from "react";

import { IconPlane, IconShipFill, IconShippingFast } from "@/assets/icons";
import { Badge, Button } from "@/components";

import RouteLine from "@/platforms/landing/components/ui/routeLine";
import type { ResultPricingProps } from "@/platforms/landing/components/ui/types";

import { currencyFormat } from "@/utils/common";
import clsx from "clsx";

const ResultCard: React.FC<ResultPricingProps> = ({ data }) => {
  const iconMap = {
    ROAD: <IconShippingFast className="h-5 w-5" />,
    AIR: <IconPlane className="h-5 w-5" />,
    SEA: <IconShipFill className="h-5 w-5" />,
  }[data?.service?.mode ?? "ROAD"];

  const iconBadge = {
    ROAD: "bg-primary",
    AIR: "bg-error",
    SEA: "bg-info",
  }[data?.service?.mode ?? "ROAD"];

  return (
    <div className="bg-base-100 p-2 rounded-sm shadow-md">
      <div className="flex place-items-center place-content-between">
        <div className="flex place-items-center gap-3">
          <div
            className={clsx(
              "h-8 w-8 flex place-items-center place-content-center text-base-100 rounded",
              iconBadge
            )}
          >
            {iconMap}
          </div>
          <div className="text-base font-bold">{data?.service?.name}</div>
        </div>
        <div className="flex place-items-center gap-2">
          <Badge variant="default" appearance="soft" size="sm">
            {data?.sla}
          </Badge>
          <Badge variant="default" appearance="soft" size="sm">
            {data?.min_weight}
          </Badge>
          <Badge variant="default" appearance="soft" size="sm">
            {data?.unit?.replaceAll("_", " ")}
          </Badge>
        </div>
      </div>

      <div className="flex place-items-end">
        <div className="flex-1">
          <RouteLine routes={data?.routes ?? undefined} />
        </div>
        <div>
          <div>{currencyFormat(data?.price)}</div>
          <div>
            <Button variant="primary" size="lg">
              Pre-book
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
