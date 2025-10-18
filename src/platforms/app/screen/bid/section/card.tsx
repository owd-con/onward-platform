import { type FC } from "react";
import type { OrderRequest, Route } from "@/services/types";

import { currencyFormat } from "@/utils/common";

import { Badge, Button, Divider } from "@/components";
import { useDrawerDetail } from "@/platforms/app/components/drawer";
import { modaIcon, statusBadge } from "@/platforms/app/components/utils";
import { RouteLine } from "@/shared/components";
import { FaBiohazard, FaExpand, FaRegSnowflake, FaTint } from "react-icons/fa";
import { IoDocumentText, IoShieldCheckmark } from "react-icons/io5";
import { IconCustomsClearance } from "@/assets/icons";
import { HiDocumentCheck } from "react-icons/hi2";

interface CardRequestProps {
  type?: string;
  data: OrderRequest;
  reload?: () => void;
  view?: string;
}

const CardFooterSubmitted: FC<CardRequestProps> = ({ data }) => {
  const { show } = useDrawerDetail();

  // my offer akan berisi apabila carrier ini sudah mensubmit bid
  // const my_offer = data?.offer || null;

  return (
    <div className="flex gap-3 place-content-end">
      <Button
        size="sm"
        className="flex-1 btn-block lg:btn-wide rounded-full"
        styleType="outline"
        variant="primary"
        onClick={() => show({ id: data.id as string, type: "bid" })}
      >
        See detail
      </Button>
    </div>
    // <div className="px-4 py-2 border-t border-base-200 bg-base-200 grid grid-cols-1 lg:grid-cols-3 items-center gap-3 lg:gap-0">
    //   {my_offer && (
    //     <div>
    //       <div className="text-xs font-semibold leading-4 text-base-content/50">
    //         Your Offer:
    //       </div>
    //       <div className="text-xs font-bold leading-4 text-base-content">
    //         IDR {currencyFormat(my_offer?.price, false)}
    //       </div>
    //     </div>
    //   )}
    //   {!my_offer && (
    //     <div>
    //       <div className="text-xs font-semibold leading-4 text-base-content/50">
    //         Bid Offer:
    //       </div>
    //       <div className="text-xs font-bold leading-4 text-base-content">
    //         {data?.total_offers} Offer{(data?.total_offers || 0 > 1) && "s"}
    //       </div>
    //     </div>
    //   )}
    //   <div>
    //     {my_offer && (
    //       <>
    //         <div className="text-xs font-semibold leading-4 text-base-content/50">
    //           Bid Status:
    //         </div>
    //         <div>{statusBadge(my_offer?.status as string)}</div>
    //       </>
    //     )}
    //   </div>

    //   <div className="flex gap-3 place-content-end">
    //     <Button
    //       size="sm"
    //       className="flex-1 btn-block lg:btn-wide rounded-full"
    //       styleType="outline"
    //       variant="primary"
    //       onClick={() => show({ id: data.id as string, type: "bid" })}
    //     >
    //       See detail
    //     </Button>
    //   </div>
    // </div>
  );
};

const CardFooterWinning: FC<CardRequestProps> = ({ data }) => {
  const { show } = useDrawerDetail();

  // my offer akan berisi apabila carrier ini sudah mensubmit bid
  // const my_offer = data?.offer || null;

  const isCompleted = Boolean(
    data?.is_carrier_accepted && data?.is_shipper_accepted
  );

  // const status = !isCompleted
  //   ? "waiting Your approval"
  //   : data?.status === "accepted"
  //   ? "waiting shipper payment"
  //   : data?.offer?.status;

  return (
    <div className="flex gap-3 place-content-end">
      <Button
        size="sm"
        className="flex-1 btn-block lg:btn-wide rounded-full"
        styleType="outline"
        variant="primary"
        onClick={() => show({ id: data.id as string, type: "bid" })}
      >
        {isCompleted ? "View Detail" : "Approve Request"}
      </Button>
    </div>
    // <div className="px-4 py-2 border-t border-base-200 bg-base-200 grid grid-cols-1 lg:grid-cols-3 items-center gap-3 lg:gap-0">
    //   {my_offer && (
    //     <div>
    //       <div className="text-xs font-semibold leading-4 text-base-content/50">
    //         Your Offer:
    //       </div>
    //       <div className="text-xs font-bold leading-4 text-base-content">
    //         IDR {currencyFormat(my_offer?.price, false)}
    //       </div>
    //     </div>
    //   )}
    //   {isCompleted ? (
    //     <div>
    //       <div className="text-xs font-semibold leading-4 text-base-content/50">
    //         Bid Status:
    //       </div>
    //       <div>{statusBadge(status as string)}</div>
    //     </div>
    //   ) : (
    //     <div></div>
    //   )}
    //   <div className="flex gap-3 place-content-end">
    //     <Button
    //       size="sm"
    //       className="flex-1 btn-block lg:btn-wide rounded-full"
    //       styleType="outline"
    //       variant="primary"
    //       onClick={() => show({ id: data.id as string, type: "bid" })}
    //     >
    //       {isCompleted ? "View Detail" : "Approve Request"}
    //     </Button>
    //   </div>
    // </div>
  );
};

const CardFooterPool: FC<CardRequestProps> = ({ data }) => {
  const { show } = useDrawerDetail();

  return (
    <div className="flex gap-3 place-content-end">
      <Button
        size="sm"
        className="flex-1 btn-block lg:btn-wide rounded-full"
        styleType="outline"
        variant="primary"
        onClick={() => show({ id: data.id as string, type: "bid" })}
      >
        See detail
      </Button>
    </div>
  );
};

const CardRequest: FC<CardRequestProps> = ({ type, data }) => {
  const statusLabel =
    data?.status === "offered" && data?.is_shipper_accepted
      ? "waiting carrier approval"
      : data?.status;

  return (
    <div className="border shadow-xs rounded-xl border-base-300 overflow-hidden">
      <div className="w-full flex flex-row bg-base-200 p-4 ">
        <div className="w-2/3 pe-2">
          <div className="flex">
            <div className="">
              {modaIcon(data?.service?.mode as string, "lg")}
            </div>
            <div className="w-full px-4 flex flex-col gap-1">
              <div className="text-xl font-bold leading-7 text-primary">
                #{data?.code}
              </div>
              <div className="flex place-items-center gap-2">
                <div className="text-xs font-semibold leading-4">
                  Requested by:{" "}
                  <span className="text-primary capitalize">
                    {data?.created_by}
                  </span>
                </div>
                &#x2022;
                {statusBadge(statusLabel as string)}
              </div>

              <div className="flex gap-2 place-items-center">
                <Badge
                  size="sm"
                  className="!bg-slate-200 !text-base-content !border-slate-200"
                >
                  {data?.delivery_type}
                </Badge>
                &#x2022;
                <Badge
                  size="sm"
                  className="!bg-slate-200 !text-base-content !border-slate-200"
                >
                  {data?.service?.alias_name}
                </Badge>
                &#x2022;
                <Badge
                  size="sm"
                  className="!bg-slate-200 !text-base-content !border-slate-200"
                >
                  {data?.weight}Kg
                </Badge>
              </div>
              {/* <AssociatedServices services={data?.associated_services} /> */}
            </div>
            <div className="">
              <div className="flex flex-col place-items-center place-content-center h-14 w-14 border border-sky-300 bg-sky-50 rounded text-sky-400 uppercase font-bold">
                <div className="text-xs leading-4">offer</div>
                <div className="text-base">{data?.total_offers}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-1/3 ps-2 ">
          <div className="text-end">
            <span className="text-xs font-semibold leading-4">Target buy</span>
            <div className="text-xl font-bold leading-7">
              {currencyFormat(data?.price_quote, true, "IDR ")}
            </div>
          </div>

          {type === "pool" && <CardFooterPool data={data} />}
          {type === "submitted" && <CardFooterSubmitted data={data} />}
          {type === "winning" && <CardFooterWinning data={data} />}
        </div>
      </div>
      <div className="w-full flex flex-row bg-base-100 p-4 ">
        <div className="w-2/3 pe-2">
          <div>
            <div className="text-primary font-bold">Cargo Information</div>
            <div className="flex place-content-between place-items-center">
              <div className="text-xs font-semibold">
                <div className="text-base-content/50">HS Category:</div>
                <div className="text-base-content">
                  {data?.category?.name_en}
                </div>
              </div>
              <div className="text-xs font-semibold">
                <div className="text-base-content/50">IMO Class:</div>
                <div className="text-base-content capitalize">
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
            </div>
          </div>

          <div className="relative border border-base-300 rounded-xl bg-base-200 p-4 mt-4">
            <div className="mt-6">
              <RouteLine
                routes={
                  [
                    { area: { ...data.origin } },
                    { area: { ...data.destination } },
                  ] as Route[]
                }
              />
            </div>
          </div>
        </div>
        <Divider direction="horizontal" />
        <div className="w-1/3 ps-2">
          <div>
            <div className="text-primary font-bold">Associated Services</div>
            <div className="flex place-items-center flex-wrap gap-2">
              {data?.associated_services?.is_insurance && (
                <Badge
                  size="sm"
                  appearance="soft"
                  className="text-base-content text-xs"
                >
                  <IoShieldCheckmark className="w-4 h-4" />
                  Insurance
                </Badge>
              )}
              {data?.associated_services?.is_customs_clearance && (
                <Badge
                  size="sm"
                  appearance="soft"
                  className="text-base-content text-xs"
                >
                  <IconCustomsClearance className="w-4 h-4" />
                  Custom Clearance
                </Badge>
              )}
              {data?.associated_services?.is_certification && (
                <Badge
                  size="sm"
                  appearance="soft"
                  className="text-base-content text-xs"
                >
                  <IoDocumentText className="w-4 h-4" />
                  Certification
                </Badge>
              )}
              {data?.associated_services?.is_inspection_services && (
                <Badge
                  size="sm"
                  appearance="soft"
                  className="text-base-content text-xs"
                >
                  <HiDocumentCheck className="w-4 h-4" />
                  inspection service
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardRequest;
