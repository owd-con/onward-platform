import { useEffect, type FC } from "react";
import { HiArrowLeft } from "react-icons/hi2";
import { Button, Drawer } from "@/components";
import type { PricingOffer } from "@/services/types";
import { statusBadge } from "../../utils";
import { currencyFormat, postedAgo } from "@/utils/common";
import useOfferAction from "./action.offer";
import { useOrderOffer } from "@/services/order/offer/hooks";
import EmptySection from "../../empty";


type DetailOfferProps = {
  id: string;
  onClose: () => void;
  onSuccess: () => void;
};

const OfferDetail = ({
  data,
  onClose,
  onSuccess
}:{
  data?: PricingOffer
  onClose: () => void;
  onSuccess: () => void;
}) => {
  const { makeAction } = useOfferAction();

  if (data === undefined || data === null) {
    return <EmptySection title="Offer not found"  />
  }

  const requestActive = Boolean(!data?.request?.is_shipper_accepted || !data?.request?.is_carrier_accepted)

  console.log(requestActive, '----------------')

  const selectedCarrir = Boolean(data?.request?.is_shipper_accepted);

  const isActive = Boolean(data?.status === 'active')

  const isAccepted = Boolean(data?.status === 'accepted')

  return (
    <div className='flex flex-col h-full min-h-0'>
      <div className='p-6 flex flex-col gap-4 flex-1 h-full min-h-0'>
        <div className='font-bold text-base leading-6 text-primary'>
          Bid Offer Information
        </div>
        <div className='flex-1 overflow-y-auto scrollbar-hide'>
          <div className='space-y-4'>
            <div className='border border-base-300 rounded-xl p-4 shadow-2xs bg-base-200 flex flex-col gap-2'>
              <div className='flex place-items-center place-content-between'>
                <div className='text-xs font-semibold leading-4 text-base-content/70'>
                  {postedAgo(data?.created_at as string)}
                </div>
                <div>
                  {statusBadge(
                    data?.status === "accepted" &&
                      !data?.request?.is_carrier_accepted
                      ? "waiting for approval"
                      : (data?.status as string)
                  )}
                </div>
              </div>
              <div className='flex place-items-center place-content-between border-b-2 border-base-300 pb-4 border-dashed'>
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
                        {data?.company?.brand !== ""
                          ? data?.company?.brand
                          : data?.company?.name}
                      </span>
                    </div>
                    <div className='text-xs leading-4 font-semibold text-base-content/70'>
                      Entity:{" "}
                      <span className='text-base-content'>
                        {data?.company?.entities}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className='grid grid-cols-2 lg:grid-cols-4 divide-x divide-base-300 border-b-2 border-base-300 pb-2 border-dashed'>
                <div className='text-xs font-semibold leading-4 px-2'>
                  <div className='text-base-content/70'>Bid Amount:</div>
                  <div className='text-base-content'>
                    {currencyFormat(data?.price, true, "IDR ")}
                  </div>
                </div>
                <div className='text-xs font-semibold leading-4 px-2'>
                  <div className='text-base-content/70'>Terms of Payment:</div>
                  <div className='text-base-content'>
                    {(data?.company?.terms_of_payment as number) > 0
                      ? `${data?.company?.terms_of_payment} days`
                      : "Instant"}
                  </div>
                </div>
                <div className='text-xs font-semibold leading-4 px-2'>
                  <div className='text-base-content/70'>Delivery:</div>
                  <div className='text-base-content'>
                    {data?.request?.delivery_type}
                  </div>
                </div>
                <div className='text-xs font-semibold leading-4 px-2'>
                  <div className='text-base-content/70'>SLA:</div>
                  <div className='text-base-content'>
                    {(data?.sla as number) > 0
                      ? `${data?.sla} days`
                      : "Instant"}
                  </div>
                </div>
              </div>

              <div>
                <div className='text-xs font-semibold leading-4 px-2'>
                  <div className='text-base-content/70'>Carrier Note:</div>
                  <div className='text-base-content whitespace-pre-line pt-2 font-normal'>
                    {data?.note || "-"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {requestActive && (
        <div className='px-6 gap-4 border-t border-t-base-200 flex place-items-center place-content-center min-h-8 py-4'>
          {isAccepted && (
            <Button
                styleType='outline'
                variant='error'
                className='flex-1'
                onClick={() =>
                  makeAction({
                    id: data?.id as string,
                    action: "cancel",
                    fallback: () => {
                      onSuccess()
                      onClose()
                    },
                  })
                }
              >
                Cancel Bid
              </Button>
          )}

          {(isActive && !selectedCarrir) && (
            <>
              <Button
                className='flex-1'
                variant='primary'
                onClick={() =>
                  makeAction({
                    id: data?.id as string,
                    action: "accept",
                    fallback: () => {
                      onSuccess()
                      onClose()
                    },
                  })
                }
              >
                Select Offer
              </Button>

              <Button
                styleType='outline'
                variant='error'
                className='flex-1'
                onClick={() =>
                  makeAction({
                    id: data?.id as string,
                    action: "reject",
                    fallback: () => {
                      onSuccess()
                      onClose()
                    },
                  })
                }
              >
                Reject Bid
              </Button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

const DetailOffer: FC<DetailOfferProps> = ({ id, onClose, onSuccess }) => {
  const { showOrderOffer, showOrderOfferResult } = useOrderOffer();

  useEffect(() => {
    if (id) {
      showOrderOffer(id??'')
    }
  }, [id])

  return (
    <Drawer
      className="lg:w-xl w-full"
      open={true}
      onClose={onClose}
      closeOnOutsideClick={false}
    >
      <Button
        size="sm"
        styleType="link"
        onClick={onClose}
        className='mt-2 !text-primary'
      >
        <HiArrowLeft /> Back
      </Button>
      <div className="flex flex-col h-[calc(100vh-40px)] text-xs ">
        <OfferDetail data={showOrderOfferResult?.data?.data} onClose={onClose} onSuccess={onSuccess} />
      </div>
    </Drawer>
  );
};

export default DetailOffer;
