import clsx from "clsx";
import React from "react";

import type { OrderRequest, Route, User } from "@/services/types";
import { currencyFormat, postedAgo } from "@/utils/common";
import { RouteLine } from "@/shared/components";

import { fieldCargo, fieldTypeDetail } from "./helper";
import { modaIcon, statusBadge } from "../../utils";
import AssociatedServices from "@/shared/components/associated";

export const RequestDetailHeader = ({
  data,
  user,
}: {
  data: OrderRequest;
  user?: User | null;
}) => {
  return (
    <div className="px-6 flex flex-col gap-4">
      <div className="py-2 rounded-xl space-y-2">
        <div className="flex place-items-center place-content-between">
          <div className="text-xs font-semibold leading-4 text-base-content/70">
            {postedAgo(data?.created_at as string)}
          </div>
          {user?.usergroup?.name === "shipper" && (
            <div>
              {statusBadge(
                data.status === "accepted" && !data.is_carrier_accepted
                  ? "waiting carrier approval"
                  : (data.status as string)
              )}
            </div>
          )}
        </div>
        <div className="font-bold text-base leading-6 text-primary">
          Request Information
        </div>
        <div className="grid grid-cols-5 lg:grid-cols-9">
          <div className="">
            {modaIcon(data?.service?.mode as string, "sm")}
          </div>
          <div className="col-span-4 lg:col-span-8 grid grid-cols-2 lg:grid-cols-4">
            <div className={clsx("px-3 py-1 border-s border-base-300")}>
              <div className="text-xs font-semibold leading-4 text-base-content/50">
                Request ID
              </div>
              <div className="text-xs font-bold leading-4 text-base-content">
                {data?.code || "-"}
              </div>
            </div>
            <div className={clsx("px-3 py-1 border-s border-base-300")}>
              <div className="text-xs font-semibold leading-4 text-base-content/50 ">
                Request by
              </div>
              <div className="text-xs font-bold leading-4 text-base-content capitalize">
                {data?.company?.name || "-"}
              </div>
            </div>
            <div className={clsx("px-3 py-1 border-s border-base-300")}>
              <div className="text-xs font-semibold leading-4 text-base-content/50">
                {/* Bussiness */}
                Bottom Price
              </div>
              <div className="text-xs font-bold leading-4 text-error">
                {/* {data?.company?.entities || "-"} */}

                {currencyFormat(data?.price_quote, true, "IDR")}
              </div>
            </div>
            <div className={clsx("px-3 py-1 border-s border-base-300")}>
              <div className="text-xs font-semibold leading-4 text-base-content/50">
                Big Offer
              </div>
              <div className="text-xs font-bold leading-4 text-base-content">
                {data?.total_offers} Offer(s)
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const RequestDetailBody = ({ data }: { data: OrderRequest }) => {
  return (
    <div className="px-6 space-y-2 !pt-0">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Section
          title="Shipment Overview"
          className="grid grid-cols-2 lg:grid-cols-1"
        >
          {fieldTypeDetail(data).map((render, i) => (
            <InfoItem label={render.title} value={render.field} key={i} />
          ))}
        </Section>

        <div>
          <Section
            title="Cargo Information"
            className="grid grid-cols-2 lg:grid-cols-1"
          >
            {fieldCargo(data).map((render, i) => (
              <InfoItem label={render.title} value={render.field} key={i} />
            ))}
          </Section>

          <Section
            title="Associated Services"
            className="grid grid-cols-2 lg:grid-cols-1"
          >
            <AssociatedServices
              className="flex-col !place-items-start"
              services={data?.associated_services}
            />
          </Section>
        </div>
      </div>

      <Section title="Route">
        <div className="mt-8">
          <RouteLine
            routes={
              [
                { area: { ...data.origin } },
                { area: { ...data.destination } },
              ] as Route[]
            }
          />
        </div>
      </Section>
    </div>
  );
};

const Section = ({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <div>
    <div className="text-primary font-bold text-base leading-6 mb-2">
      {title}
    </div>
    <div className={clsx("space-y-2", className)}>{children}</div>
  </div>
);

const InfoItem = ({
  label,
  value,
}: {
  label: string;
  value?: string | number | undefined | null;
}) => (
  <div>
    <div className="font-light">{label}</div>
    <div
      className={clsx("font-semibold", label === "Email" ? "" : "capitalize")}
    >
      {value || "-"}{" "}
    </div>
  </div>
);
