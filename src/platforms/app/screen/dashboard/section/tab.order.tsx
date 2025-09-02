import clsx from "clsx";
import type { FC, JSX } from "react";
import { HiPlus } from "react-icons/hi2";

import { IconPlane, IconShipFill, IconShippingFast } from "@/assets/icons";
import { Badge, Button, type BadgeVariant } from "@/components";
import LoadingDock from "@/platforms/app/components/loading";
import {
  IconBoxReceipt,
  IconLineArrow,
} from "@/platforms/app/components/vector";
import { dateFormat } from "@/utils/common";
import EmptySection from "../../../components/empty";
import type { TabContentProps } from "./helper";

const TabOrderContent: FC<TabContentProps> = ({
  data,
  result,
  onMouseEnter,
}) => {
  const icon: Record<string, JSX.Element> = {
    ROAD: <IconShippingFast className="h-5 w-5" />,
    SEA: <IconShipFill className="h-5 w-5" />,
    AIR: <IconPlane className="h-5 w-5" />,
  };

  const iconBadge: Record<string, string> = {
    ROAD: "bg-primary",
    AIR: "bg-accent",
    SEA: "bg-info",
  };

  const badge: Record<string, string> = {
    new: "info",
    on_pickup: "accent",
    on_delivery: "primary",
  };

  if (result?.isFetching || result?.isLoading) {
    return <LoadingDock />;
  }

  if ((result?.isSuccess && data?.length === 0) || result?.isError) {
    return (
      <EmptySection
        icon={<IconBoxReceipt className="text-primary" />}
        title="You have to create request to have an order"
        action={
          <Button
            styleType="link"
            variant="primary"
            className="text-primary items-center font-normal"
          >
            <HiPlus />
            Create new request
          </Button>
        }
      />
    );
  }

  return (
    <div className="w-full">
      {data?.map((d, i) => {
        return (
          <div
            key={i}
            className="p-3 border-b border-base-300 hover:bg-base-200 cursor-pointer"
            onMouseEnter={() => onMouseEnter?.(d)}
            onMouseLeave={() => onMouseEnter?.({})}
          >
            <div className="flex place-content-between mb-2">
              <div className="flex place-items-center gap-2">
                <div
                  className={clsx(
                    "h-9 w-9 flex place-items-center place-content-center text-base-100 rounded",
                    iconBadge[d?.service?.mode ?? "ROAD"]
                  )}
                >
                  {icon[d?.service?.mode ?? "ROAD"]}
                </div>
                <div>
                  <div className="text-sm font-semibold leading-5 text-base-content/70">
                    Order ID:
                  </div>
                  <div className="text-sm font-semibold leading-5 text-base-content">
                    {d?.code}
                  </div>
                </div>
              </div>
              <div className="">
                <Badge
                  variant={badge[d?.document_status ?? "new"] as BadgeVariant}
                  appearance="soft"
                  className="capitalize"
                  size="sm"
                >
                  {d?.document_status}
                </Badge>
              </div>
            </div>
            <div className="flex place-content-between space-y-2">
              <div className="w-2/3">
                <div className="text-xs font-semibold leading-5 text-base-content/70">
                  Carrier
                </div>
                <div className="text-xs font-semibold leading-5 text-primary">
                  {d?.company?.name || "-"}
                </div>
              </div>
              <div className="w-1/3">
                <div className="text-xs font-semibold leading-5 text-base-content/70">
                  ETA
                </div>
                <div className="text-xs font-semibold leading-5 text-base-content">
                  {dateFormat(d?.eta_date, "DD MMM YYYY")}
                </div>
              </div>
            </div>
            <div className="flex place-content-between relative">
              <div className="w-1/3">
                <div className="text-xs font-semibold leading-5 text-base-content/70">
                  Origin
                </div>
                <div className="text-xs font-semibold leading-5 text-base-content">
                  {d?.origin?.name}
                </div>
              </div>
              <div className="absolute top-2 left-1/5 w-1/3 px-1">
                <IconLineArrow />
              </div>
              <div className="w-1/3">
                <div className="text-xs font-semibold leading-5 text-base-content/70">
                  Destination
                </div>
                <div className="text-xs font-semibold leading-5 text-base-content">
                  {d?.destination?.name}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TabOrderContent;
