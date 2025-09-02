import { modaIcon, statusBadge } from "@/platforms/app/components/utils";
import { currencyFormat, dateFormat } from "@/utils/common";
import type { FC } from "react";
import type { CardOrderRequestProps } from "./helper";
import { Badge, Button } from "@/components";
import { HiChatBubbleLeftRight } from "react-icons/hi2";
import { FaBiohazard, FaExpand, FaRegSnowflake, FaTint } from "react-icons/fa";
import { IconTracker } from "@/assets/icons";

const CardOrderDetail: FC<CardOrderRequestProps> = ({ data }) => {
  return (
    <div className="space-y-2 bg-base-100 border-b border-base-300 flex-1 flex flex-col w-full rounded-xl overflow-hidden">
      <div className="flex p-4 ">
        <div className="space-y-2 flex-1 border-e pe-4 border-base-300">
          <div className="flex place-content-between">
            <div className="flex place-items-center gap-2">
              <div>{modaIcon(data?.service?.mode as string, "sm")}</div>
              <div>
                <div className="font-semibold text-sm leading-5">
                  {data?.code}
                </div>
                <div className="gap-1 flex place-items-center">
                  <Badge size="xs" appearance="soft">
                    {data?.service?.level === "variant"
                      ? data?.service?.parent?.alias_name
                      : data?.service?.alias_name}
                  </Badge>
                  <Badge size="xs" appearance="soft">
                    {data?.delivery_type}
                  </Badge>
                  {data?.service?.level === "variant" && (
                    <Badge size="xs" appearance="soft">
                      {data?.service?.alias_name}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            <div>{statusBadge(data.document_status as string)}</div>
          </div>
          <div className="flex place-content-between place-items-center bg-base-200 px-3 py-1 rounded-xl border border-base-300">
            <div className="flex-1">
              <div className="font-semibold text-xs leading-5 text-base-content/70">
                Origin
              </div>
              <div className="font-semibold text-xs leading-5 text-base-content">
                {data?.origin?.name}
              </div>
            </div>

            <div className="flex-1 text-end">
              <div className="font-semibold text-xs leading-5 text-base-content/70">
                Destination
              </div>
              <div className="font-semibold text-xs leading-5 text-base-content">
                {data?.destination?.name}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 divide-x gap-3 divide-base-300">
            <div className="flex-1">
              <div className="font-semibold text-xs leading-5 text-base-content/70">
                Shipping Date
              </div>
              <div className="font-semibold text-xs leading-5 text-base-content">
                {dateFormat(data?.shipping_date, "DD MMM YYYY")}
              </div>
            </div>
            <div className="flex-1">
              <div className="font-semibold text-xs leading-5 text-base-content/70">
                ETA
              </div>
              <div className="font-semibold text-xs leading-5 text-base-content">
                {dateFormat(data?.eta_date, "DD MMM YYYY")}
              </div>
            </div>
            <div className="flex-1">
              <div className="font-semibold text-xs leading-5 text-base-content/70">
                Carrier
              </div>
              <div className="font-semibold text-xs leading-5 text-base-content">
                {data?.vendor?.name || "-"}
              </div>
            </div>
            <div className="flex-1">
              <div className="font-semibold text-xs leading-5 text-base-content/70">
                Total Weight
              </div>
              <div className="font-semibold text-xs leading-5 text-base-content">
                {data?.weight || "-"} kg
              </div>
            </div>
            <div className="flex-1">
              <div className="font-semibold text-xs leading-5 text-base-content/70">
                Total Volume
              </div>
              <div className="font-semibold text-xs leading-5 text-base-content">
                {data?.volume || "-"} m³
              </div>
            </div>
            <div className="flex-1">
              <div className="font-semibold text-xs leading-5 text-base-content/70">
                Shipping Cost
              </div>
              <div className="font-semibold text-xs leading-5 text-base-content">
                {currencyFormat(data?.total_charges, true, "IDR ")}
              </div>
            </div>
          </div>
        </div>
        <div className="w-1/3 ps-4 space-y-2">
          <div className="font-bold text-base leading-6 text-primary">
            Cargo Information
          </div>

          <div className="flex-1">
            <div className="font-semibold text-xs leading-5 text-base-content/70">
              Good Category
            </div>
            <div className="font-semibold text-xs leading-5 text-base-content">
              {data?.category?.name_en}
            </div>
          </div>

          <div className="flex-1">
            <div className="font-semibold text-xs leading-5 text-base-content/70">
              Type
            </div>
            <div className="font-semibold text-xs leading-5 text-base-content flex capitalize gap-1">
              <Badge
                size="sm"
                appearance="soft"
                className="text-base-content text-xs"
              >
                {data?.type_category === "hazardous" && (
                  <FaBiohazard className="text-error w-4 h-4" />
                )}
                {data?.type_category === "perishable" && (
                  <FaRegSnowflake className="text-info/50 w-4 h-4" />
                )}
                {data?.type_category === "oversized" && (
                  <FaExpand className="text-accent w-4 h-4" />
                )}
                {data?.type_category === "liquid" && (
                  <FaTint className="text-info w-4 h-4" />
                )}
                {data?.type_category}
              </Badge>
            </div>
          </div>

          {data?.type_category === "hazardous" && (
            <>
              <div className="flex-1">
                <div className="font-semibold text-xs leading-5 text-base-content/70">
                  IMO
                </div>
                <div className="font-semibold text-xs leading-5 text-base-content">
                  {data?.type_category_detail?.imo_class || "-"}
                </div>
              </div>

              <div className="flex-1">
                <div className="font-semibold text-xs leading-5 text-base-content/70">
                  UN
                </div>
                <div className="font-semibold text-xs leading-5 text-base-content">
                  {data?.type_category_detail?.un_number || "-"}
                </div>
              </div>
            </>
          )}

          {data?.type_category === "perishable" && (
            <>
              <div className="flex-1">
                <div className="font-semibold text-xs leading-5 text-base-content/70">
                  Temperature Regime:
                </div>
                <div className="font-semibold text-xs leading-5 text-base-content">
                  {data?.type_category_detail?.temperature_regime ?? "-"} °C
                </div>
              </div>
              <div className="flex-1">
                <div className="font-semibold text-xs leading-5 text-base-content/70">
                  Humidity
                </div>
                <div className="font-semibold text-xs leading-5 text-base-content">
                  {data?.type_category_detail?.humidity ?? "-"} %
                </div>
              </div>
            </>
          )}

          {data?.type_category === "oversized" && (
            <>
              <div className="flex-1">
                <div className="font-semibold text-xs leading-5 text-base-content/70">
                  Dimensions:
                </div>
                <div className="font-semibold text-xs leading-5 text-base-content">
                  H: {data?.type_category_detail?.dimensions_height ?? "-"} m
                </div>
                <div className="font-semibold text-xs leading-5 text-base-content">
                  L: {data?.type_category_detail?.dimensions_length ?? "-"} m
                </div>
                <div className="font-semibold text-xs leading-5 text-base-content">
                  W: {data?.type_category_detail?.dimensions_width ?? "-"} m
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="flex place-content-between place-items-center bg-base-200 px-4 py-2 border-t border-base-300">
        <div className="flex-1">
          <div className="font-semibold text-xs leading-5 text-base-content/70">
            Status
          </div>
          <div>{statusBadge(data.document_status as string)}</div>
        </div>
        <div className="flex place-items-center gap-4">
          <Button size="sm" variant="primary" styleType="outline">
            <IconTracker /> Tracking
          </Button>
          <Button size="sm" variant="primary">
            <HiChatBubbleLeftRight /> Message Carrier
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CardOrderDetail;
