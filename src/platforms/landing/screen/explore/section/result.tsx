import React from "react";

import {
  IconChevronRight,
  IconPlane,
  IconShipFill,
  IconShippingFast,
} from "@/assets/icons";
import { Badge, Button } from "@/components";

import RouteLine from "@/platforms/landing/components/ui/routeLine";
import type { ResultPricingProps } from "@/platforms/landing/components/ui/types";

import { currencyFormat } from "@/utils/common";
import clsx from "clsx";
import { useNavigate } from "react-router-dom";

const ResultCard: React.FC<ResultPricingProps> = ({
  data,
  className,
  hideAction = false,
}) => {
  const navigate = useNavigate();

  const iconMap = {
    ROAD: <IconShippingFast className="h-5 w-5" />,
    AIR: <IconPlane className="h-5 w-5" />,
    SEA: <IconShipFill className="h-5 w-5" />,
  }[data?.service?.mode ?? "ROAD"];

  const iconBadge = {
    ROAD: "bg-primary",
    AIR: "bg-accent",
    SEA: "bg-info",
  }[data?.service?.mode ?? "ROAD"];

  return (
    <div className={clsx("bg-base-100 p-4 rounded-sm shadow-md", className)}>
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
          {data?.sla && (
            <Badge appearance="soft" size="sm">
              {data?.sla} Day(s)
            </Badge>
          )}
          {data?.min_weight && (
            <Badge appearance="soft" size="sm">
              {data?.min_weight} kg
            </Badge>
          )}
          {data?.unit && (
            <Badge appearance="soft" size="sm" className="capitalize">
              {data?.unit?.replaceAll("_", " ")}
            </Badge>
          )}
        </div>
      </div>

      <div className="flex place-items-end mt-5">
        <div className="pe-20 flex-1">
          <RouteLine routes={data?.routes ?? undefined} />
        </div>
        <div>
          <div className="text-end text-lg font-bold leading-7 mb-2">
            {currencyFormat(data?.price, true, "IDR ")}
          </div>
          {!hideAction && (
            <div>
              <Button
                variant="primary"
                size="lg"
                className="rounded-xl !text-sm !leading-3.5"
                onClick={() => navigate(`/explore/prebook/${data?.id}`)}
              >
                Pre-book <IconChevronRight />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
