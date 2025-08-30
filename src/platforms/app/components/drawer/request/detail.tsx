import { dateFormat } from "@/utils/common";
import React from "react";
import { modaIcon, statusBadge } from "../../utils";
import type { OrderRequest } from "@/services/types";
import clsx from "clsx";

export const RequestDetailHeader = ({ data }: { data: OrderRequest }) => {
  return (
    <div className="px-6 flex items-start justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="flex-shrink-0">
          {modaIcon(data.service?.mode ?? "ROAD")}
        </div>
        <div className="space-y-1">
          <div className="text-xl font-bold text-primary">{data.code}</div>
          <div className="flex flex-wrap gap-2 text-xs">
            {data.service?.alias_name && (
              <span className="badge badge-ghost border border-base-300 badge-xs">
                {data.service.alias_name}
              </span>
            )}
            {data.delivery_type && (
              <span className="badge badge-ghost border border-base-300 badge-xs">
                {data.delivery_type}
              </span>
            )}
            {statusBadge(data.status ?? "")}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 h-full self-center">
        <div className="rounded-field bg-info text-info-content flex flex-col items-center px-2 py-1">
          <span className="text-sm font-semibold">
            {data.total_offers ?? 0}
          </span>
          <span className="text-[10px] font-semibold opacity-80">offers</span>
        </div>
      </div>
    </div>
  );
};

export const RequestDetailBody = ({ data }: { data: OrderRequest }) => {
  const isCarrierWinner = !!data.carrier;

  return (
    <div className="space-y-6">
      <div className="px-6">
        <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
          <Section title="Request Information">
            <InfoItem label="Company" value={data.company?.name} />
            <InfoItem label="Phone" value={data.company?.phone} />
            <InfoItem
              label="Owner"
              value={data.company?.owner_user?.display_name}
            />
            <InfoItem label="Email" value={data.company?.owner_user?.email} />
          </Section>

          <Section
            title={
              isCarrierWinner ? "Carrier (Winner Bid)" : "Bidding Information"
            }
          >
            {isCarrierWinner ? (
              <>
                <InfoItem label="Company" value={data.carrier?.name} />
                <InfoItem label="Phone" value={data.carrier?.phone} />
                <InfoItem
                  label="Owner"
                  value={data.carrier?.owner_user?.display_name}
                />
                <InfoItem
                  label="Email"
                  value={data.carrier?.owner_user?.email}
                />
              </>
            ) : (
              <>
                <InfoItem
                  label="Created At"
                  value={dateFormat(data.created_at)}
                />
                <InfoItem
                  label="Expired Date"
                  value={dateFormat(data.expired_date, "DD/MM/YYYY")}
                />
              </>
            )}
          </Section>
        </div>
      </div>

      {/* Shipment Information */}
      <div className="p-6 bg-base-200 border-t border-b border-base-300">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
          <InfoItem label="Origin" value={data.origin?.alias_name as string} />
          <InfoItem
            label="Destination"
            value={data.destination?.alias_name as string}
          />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 border-t pt-4 border-base-300 gap-6 mb-4">
          <InfoItem label="Delivery Type" value={data.delivery_type} />
          <InfoItem label="Service" value={data.service?.name as string} />
          <InfoItem label="Mode" value={data.service?.mode as string} />
          <InfoItem
            label="Freight Terms"
            value={data.freight_terms?.description}
          />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-4">
          <InfoItem
            label="Shipping Date"
            value={dateFormat(data.shipping_date, "DD/MM/YYYY")}
          />
          <InfoItem
            label="Insurance"
            value={data.associated_services?.is_insurance ? "Yes" : "No"}
          />
          <InfoItem
            label="Certification"
            value={data.associated_services?.is_certification ? "Yes" : "No"}
          />
          <InfoItem
            label="Inspection"
            value={
              data.associated_services?.is_inspection_services ? "Yes" : "No"
            }
          />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <InfoItem label="Total Volume" value={data.volume?.toString()} />
          <InfoItem label="Total Weight" value={data.weight?.toString()} />
          {data.service?.mode === "ROAD" &&
            data.service.alias_name === "FTL" && (
              <InfoItem
                label="Quantity of Truck"
                value={data.quantity_of_truck?.toString()}
              />
            )}
          {data.service?.mode === "SEA" &&
            data.service.alias_name === "FCL" && (
              <InfoItem
                label="Quantity of Container"
                value={data.container_quantity}
              />
            )}
        </div>
      </div>

      {/* Cargo Info and Notes */}
      <div className="px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <Section
          title="Cargo Information"
          className="grid grid-cols-2 md:grid-cols-1"
        >
          {data.category?.hs_code && (
            <InfoItem label="HS Code" value={data.category.hs_code} />
          )}
          {data.category?.name_en && (
            <InfoItem label="HS Category" value={data.category.name_en} />
          )}
          <InfoItem label="Category" value={data.type_category} />

          {data.type_category === "hazardous" && (
            <>
              <InfoItem
                label="IMO Class"
                value={data.type_category_detail?.imo_class || "-"}
              />
              <InfoItem
                label="UN Number"
                value={data.type_category_detail?.un_number?.toString() || "-"}
              />
            </>
          )}

          {data.type_category === "perishable" && (
            <>
              <InfoItem
                label="Temperature Regime"
                value={`${
                  data.type_category_detail?.temperature_regime ?? "-"
                } °C`}
              />
              <InfoItem
                label="Humidity"
                value={`${data.type_category_detail?.humidity ?? "-"} %`}
              />
            </>
          )}

          {data.type_category === "oversized" && (
            <>
              <InfoItem
                label="Height"
                value={`${
                  data.type_category_detail?.dimensions_height ?? "-"
                } m`}
              />
              <InfoItem
                label="Length"
                value={`${
                  data.type_category_detail?.dimensions_length ?? "-"
                } m`}
              />
              <InfoItem
                label="Width"
                value={`${
                  data.type_category_detail?.dimensions_width ?? "-"
                } m`}
              />
            </>
          )}
        </Section>

        <Section title="Notes">
          <div className="p-4 border rounded bg-base-100 border-base-300 text-xs text-base-content/80">
            {data.note || "-"}
          </div>
        </Section>
      </div>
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
    <div className="text-primary font-semibold mb-2">{title}</div>
    <div className={clsx("space-y-2", className)}>{children}</div>
  </div>
);

const InfoItem = ({
  label,
  value,
}: {
  label: string;
  value?: string | number | undefined;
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
