import { HiPlus } from "react-icons/hi2";

import { Button } from "@/components";
import LoadingDock from "@/platforms/app/components/loading";
import {
  IconBoxReceipt,
  IconLineArrow,
} from "@/platforms/app/components/vector";
import EmptySection from "../../../components/empty";
import type { TabContentProps } from "./helper";
import type { PricingOffer } from "@/services/types";
import { currencyFormat } from "@/utils/common";
import { modaIcon, statusBadge } from "@/platforms/app/components/utils";
import { useNavigate } from "react-router-dom";

const TabBidsContent = ({
  data,
  result,
  onMouseEnter,
}: TabContentProps<PricingOffer>) => {
  const navigate = useNavigate();

  if (result?.isFetching || result?.isLoading) {
    return <LoadingDock />;
  }

  if ((result?.isSuccess && data?.length === 0) || result?.isError) {
    return (
      <EmptySection
        icon={<IconBoxReceipt className="text-primary" />}
        title="You don’t have any active bids"
        action={
          <Button
            styleType="link"
            variant="primary"
            className="text-primary items-center font-normal"
            onClick={() => navigate("/a/bid")}
          >
            <HiPlus />
            Create new bid
          </Button>
        }
      />
    );
  }

  return (
    <div className="w-full">
      {data?.map((d, i) => {
        const statusLabel =
          d?.status === "offered" && d?.request?.is_shipper_accepted
            ? "waiting for approval"
            : d?.status;

        return (
          <div
            key={i}
            className="p-3 border-b border-base-300 hover:bg-base-200 cursor-pointer"
            onMouseEnter={() => onMouseEnter?.(d)}
            onMouseLeave={() => onMouseEnter?.({})}
          >
            <div className="flex place-content-between mb-2">
              <div className="flex place-items-center gap-2">
                {modaIcon(d?.request?.service?.mode as string, "sm")}
                <div>
                  <div className="text-sm font-semibold leading-5 text-base-content/70">
                    Shipment ID:
                  </div>
                  <div className="text-sm font-semibold leading-5 text-base-content">
                    {d?.request?.code}
                  </div>
                </div>
              </div>
              <div>{statusBadge(statusLabel as string)}</div>
            </div>
            <div className="flex place-content-between space-y-2">
              <div className="w-1/3">
                <div className="text-xs font-semibold leading-5 text-base-content/70">
                  Budget
                </div>
                <div className="text-xs font-semibold leading-5 text-base-content">
                  {currencyFormat(d?.price, true, "IDR ")}
                </div>
              </div>
              <div className="w-1/3">
                <div className="text-xs font-semibold leading-5 text-base-content/70">
                  Shipper
                </div>
                <div className="text-xs font-semibold leading-5 text-base-content">
                  {d?.request?.company?.name || "-"}
                </div>
              </div>
            </div>
            <div className="flex place-content-between relative">
              <div className="w-1/3">
                <div className="text-xs font-semibold leading-5 text-base-content/70">
                  Origin
                </div>
                <div className="text-xs font-semibold leading-5 text-base-content">
                  {d?.request?.origin?.name}
                </div>
              </div>
              <div className="absolute top-2 left-1/6 w-1/2 px-1">
                <IconLineArrow className="w-full" />
              </div>
              <div className="w-1/3">
                <div className="text-xs font-semibold leading-5 text-base-content/70">
                  Destination
                </div>
                <div className="text-xs font-semibold leading-5 text-base-content">
                  {d?.request?.destination?.name}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TabBidsContent;
