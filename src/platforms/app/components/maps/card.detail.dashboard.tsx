/* eslint-disable @typescript-eslint/no-explicit-any */
import { modaIcon, statusBadge } from "@/platforms/app/components/utils";
import RouteLine from "@/platforms/landing/components/ui/routeLine";
import type { PricingOffer, Route } from "@/services/types";
import { postedAgo } from "@/utils/common";
import clsx from "clsx";
import type { FC } from "react";
import { fieldType } from "../../screen/request/section/helper";
import type { CardOrderRequestProps } from "./helper";

const CardOrderRequest: FC<CardOrderRequestProps> = ({ data }) => {
  function isPricingOffer(item: any): item is PricingOffer {
    return (item as PricingOffer).request !== undefined;
  }

  const d = isPricingOffer(data) ? data.request : data;

  const statusLabel = d?.status
    ? d?.status === "offered" && d.is_shipper_accepted
      ? "waiting carrier approval"
      : data?.status
    : d?.document_status;

  return (
    <div className="border shadow-xs rounded-xl border-base-300 bg-base-100 overflow-hidden">
      <div className="p-4 flex flex-col gap-4">
        <div className="flex place-items-center place-content-between">
          <div className="text-xs font-semibold leading-4 text-base-content/70">
            {postedAgo(data?.created_at as string)}
          </div>
          <div>{statusBadge(statusLabel as string)}</div>
        </div>

        <div className="grid grid-cols-8 items-center ">
          <div className="row-span-2 hidden lg:block ">
            {modaIcon(d?.service?.mode as string, "lg")}
          </div>
          <div className="col-span-8 lg:col-span-7 grid lg:grid-cols-3 grid-cols-2">
            {fieldType(d).map((field, ix) => (
              <div
                className={clsx(
                  "px-3 py-1 border-s border-base-300",
                  !(ix > 2 && ix <= 5) && "border-b" // index 3–5 (urutan 4–6) tanpa border-b
                )}
                key={ix}
              >
                <div className="text-xs font-semibold leading-4 text-base-content/50">
                  {field.title}
                </div>
                <div className="text-xs font-bold leading-4 text-base-content">
                  {field?.field}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <RouteLine
            routes={
              [
                { area: { ...d?.origin } },
                { area: { ...d?.destination } },
              ] as Route[]
            }
          />
        </div>
      </div>
    </div>
  );
};

export default CardOrderRequest;
