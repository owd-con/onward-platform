import clsx from "clsx";
import { type FC } from "react";

import { fieldType } from "./helper";

import type { OrderRequest, Route } from "@/services/types";

import { currencyFormat, postedAgo } from "@/utils/common";

import { Button } from "@/components";
import { useDrawerDetail } from "@/platforms/app/components/drawer";
import { modaIcon, statusBadge } from "@/platforms/app/components/utils";
import RouteLine from "@/platforms/landing/components/ui/routeLine";

interface CardRequestProps {
  type?: string;
  data: OrderRequest;
  reload?: () => void;
  view?: string;
}

const CardFooterSubmitted: FC<CardRequestProps> = ({ data }) => {
  const { show } = useDrawerDetail();

  // my offer akan berisi apabila carrier ini sudah mensubmit bid
  const my_offer = data?.offer || null;

  return (
    <div className='px-4 py-2 border-t border-base-200 bg-base-200 grid grid-cols-1 lg:grid-cols-3 items-center gap-3 lg:gap-0'>
      {my_offer && (
        <div>
          <div className='text-xs font-semibold leading-4 text-base-content/50'>
            Your Offer:
          </div>
          <div className='text-xs font-bold leading-4 text-base-content'>
            IDR {currencyFormat(my_offer?.price, false)}
          </div>
        </div>
      )}
      {!my_offer && (
        <div>
          <div className='text-xs font-semibold leading-4 text-base-content/50'>
            Bid Offer:
          </div>
          <div className='text-xs font-bold leading-4 text-base-content'>
            {data?.total_offers} Offer{(data?.total_offers || 0 > 1) && "s"}
          </div>
        </div>
      )}
      <div>
        {my_offer && (
          <>
            <div className='text-xs font-semibold leading-4 text-base-content/50'>
              Bid Status:
            </div>
            <div>{statusBadge(my_offer?.status as string)}</div>
          </>
        )}
      </div>

      <div className='flex gap-3 place-content-end'>
        <Button
          size='sm'
          className='flex-1 btn-block lg:btn-wide rounded-full'
          styleType='outline'
          variant='primary'
          onClick={() => show({ id: data.id as string, type: "bid" })}
        >
          See detail
        </Button>
      </div>
    </div>
  );
};

const CardFooterWinning: FC<CardRequestProps> = ({ data }) => {
  const { show } = useDrawerDetail();

  // my offer akan berisi apabila carrier ini sudah mensubmit bid
  const my_offer = data?.offer || null;

  const isCompleted = Boolean(
    data?.is_carrier_accepted && data?.is_shipper_accepted
  );

  const status = !isCompleted
    ? "waiting Your approval"
    : data?.status === 'accepted' ? "Waiting Shipper Payment" : data?.offer?.status;

  return (
    <div className='px-4 py-2 border-t border-base-200 bg-base-200 grid grid-cols-1 lg:grid-cols-3 items-center gap-3 lg:gap-0'>
      {my_offer && (
        <div>
          <div className='text-xs font-semibold leading-4 text-base-content/50'>
            Your Offer:
          </div>
          <div className='text-xs font-bold leading-4 text-base-content'>
            IDR {currencyFormat(my_offer?.price, false)}
          </div>
        </div>
      )}
      {isCompleted ? (
        <div>
          <div className='text-xs font-semibold leading-4 text-base-content/50'>
            Bid Status:
          </div>
          <div>{statusBadge(status as string)}</div>

          <div className='text-xs font-bold leading-4 text-base-content'>
            <span className='badge badge-accent text-accent-content font-normal badge-xs'>
              {status}
            </span>
          </div>
        </div>
      ) : (
        <div></div>
      )}
      <div className='flex gap-3 place-content-end'>
        <Button
          size='sm'
          className='flex-1 btn-block lg:btn-wide rounded-full'
          styleType='outline'
          variant='primary'
          onClick={() => show({ id: data.id as string, type: "bid" })}
        >
          {isCompleted ? "View Detail" : "Approve Request"}
        </Button>
      </div>
    </div>
  );
};

const CardFooterPool: FC<CardRequestProps> = ({ data }) => {
  const { show } = useDrawerDetail();

  return (
    <div className='px-4 py-2 border-t border-base-200 bg-base-200 grid grid-cols-1 lg:grid-cols-2 items-center gap-3 lg:gap-0'>
      <div>
        <div className='text-xs font-semibold leading-4 text-base-content/50'>
          Bid Offer:
        </div>
        <div className='text-xs font-bold leading-4 text-base-content'>
          {data?.total_offers} Offer{(data?.total_offers || 0 > 1) && "s"}
        </div>
      </div>

      <div className='flex gap-3 place-content-end'>
        <Button
          size='sm'
          className='flex-1 btn-block lg:btn-wide rounded-full'
          styleType='outline'
          variant='primary'
          onClick={() => show({ id: data.id as string, type: "bid" })}
        >
          See detail
        </Button>
      </div>
    </div>
  );
};

const CardRequest: FC<CardRequestProps> = ({ type, data, view }) => {
  const statusLabel =
    data?.status === "offered" && data?.is_shipper_accepted
      ? "waiting carrier approval"
      : data?.status;

  return (
    <div className='border shadow-xs rounded-xl border-base-300 overflow-hidden'>
      <div className='p-4 flex flex-col gap-4'>
        <div className='flex place-items-center place-content-between'>
          <div className='text-xs font-semibold leading-4 text-base-content/70'>
            {postedAgo(data?.created_at as string)}
          </div>
          <div>{statusBadge(statusLabel as string)}</div>
        </div>

        <div className='grid grid-cols-8 items-center '>
          <div className='row-span-2 hidden lg:block '>
            {modaIcon(data?.service?.mode as string, "lg")}
          </div>
          <div className='col-span-8 lg:col-span-7 grid lg:grid-cols-3 grid-cols-2'>
            {fieldType(data).map((field, ix) => (
              <div
                className={clsx(
                  "px-3 py-1 border-s border-base-300",
                  !(ix > 2 && ix <= 5) && "border-b" // index 3–5 (urutan 4–6) tanpa border-b
                )}
                key={ix}
              >
                <div className='text-xs font-semibold leading-4 text-base-content/50'>
                  {field.title}
                </div>
                <div className='text-xs font-bold leading-4 text-base-content'>
                  {field?.field}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className='mt-8'>
          <RouteLine
            routes={
              [
                { area: { ...data.origin } },
                { area: { ...data.destination } },
              ] as Route[]
            }
          />
        </div>

        {(view === "accepted" || view === "approved") && (
          <div className='border-t-2 border-base-300 pt-2 border-dashed'>
            <div className='text-sm font-semibold leading-4 mb-2'>
              Offered by
            </div>
            <div className='grid grid-cols-2 lg:grid-cols-5 divide-x divide-base-300 p-4 shadow-2xs bg-base-200 border border-base-300 rounded-xl'>
              <div className='flex place-items-center gap-3'>
                <div className='h-9 w-9'>
                  <img
                    src={
                      data?.company?.logo !== ""
                        ? `url(${data?.company?.logo})`
                        : "/images/no-image.png"
                    }
                    className='object-center'
                  />
                </div>
                <div>
                  <div className='text-xs leading-4 font-semibold text-base-content/70'>
                    Carrier:{" "}
                    <span className='text-primary'>
                      {data?.carrier?.brand !== ""
                        ? data?.carrier?.brand
                        : data?.carrier?.name}
                    </span>
                  </div>
                  <div className='text-xs leading-4 font-semibold text-base-content/70'>
                    Entity:{" "}
                    <span className='text-base-content'>
                      {data?.carrier?.entities}
                    </span>
                  </div>
                </div>
              </div>
              <div className='text-xs font-semibold leading-4 px-2'>
                <div className='text-base-content/70'>Bid Amount:</div>
                <div className='text-base-content'>
                  {/* {currencyFormat(data?.price, true, "IDR ")} */} -
                </div>
              </div>
              <div className='text-xs font-semibold leading-4 px-2'>
                <div className='text-base-content/70'>Terms of Payment:</div>
                <div className='text-base-content'>
                  {(data?.carrier?.terms_of_payment as number) > 0
                    ? `${data?.carrier?.terms_of_payment} days`
                    : "Instant"}
                </div>
              </div>
              <div className='text-xs font-semibold leading-4 px-2'>
                <div className='text-base-content/70'>Delivery:</div>
                <div className='text-base-content'>{data?.delivery_type}</div>
              </div>
              <div className='text-xs font-semibold leading-4 px-2'>
                <div className='text-base-content/70'>SLA:</div>
                <div className='text-base-content'>
                  {/* {(data?.sla as number) > 0 ? `${data?.sla} days` : "Instant"} */}
                  Instant
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {type === "pool" && <CardFooterPool data={data} />}
      {type === "submitted" && <CardFooterSubmitted data={data} />}
      {type === "winning" && <CardFooterWinning data={data} />}

      {/* <CardFooter data={data} /> */}
      {/* {(view === "submitted" || view === "active") && (
        <SubmittedFooter data={data} reload={reload} />
      )}

      {(view === "accepted" || view === "approved") && (
        <AcceptedFooter data={data} reload={reload} />
      )} */}
    </div>
  );
};

export default CardRequest;
