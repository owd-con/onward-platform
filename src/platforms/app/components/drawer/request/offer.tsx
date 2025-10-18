import { type FC, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/services/store";
import { setOfferReload } from "@/services/order/offer/slice";

import { HiChatBubbleLeftRight, HiCheck, HiXMark } from "react-icons/hi2";

import type { OrderRequest, PricingOffer } from "@/services/types";

import { Button } from "@/components";
import { currencyFormat } from "@/utils/common";

import { statusBadge } from "../../utils";
import LoadingDock from "../../loading";
import { useOrderBid } from "@/services/order/bid/hooks";
import { useNavigate } from "react-router-dom";
import useOfferAction from "./action.offer";
import OfferDetail from "./detail.offer";

import { FaRegStar, FaStar } from "react-icons/fa";

type Props = {
  data: OrderRequest;
  onClose: () => void;
};

const Swap = ({
  pinned,
  onChange,
}: {
  pinned?: boolean;
  onChange: () => void;
}) => {
  return (
    <label className="swap swap-rotate cursor-pointer">
      <input type="checkbox" checked={pinned} onChange={onChange} />
      <FaRegStar className="swap-off fill-current" size={20} />
      <FaStar className="swap-on fill-warning" size={20} />
    </label>
  );
};

export const RequestOffersList = ({
  data,
  onReload,
}: {
  data?: PricingOffer;
  onReload: () => void;
}) => {
  const navigate = useNavigate();
  const { makeAction } = useOfferAction();

  const [view, setView] = useState<"" | "detailOffer">("");
  const { updateOrderBidPin, updateOrderBidPinResult } = useOrderBid();

  useEffect(() => {
    if (updateOrderBidPinResult.isSuccess) {
      onReload();
    }
  }, [updateOrderBidPinResult.isSuccess]);

  if (view === "detailOffer") {
    return (
      <OfferDetail
        id={data?.id ?? ""}
        onClose={() => setView("")}
        onSuccess={onReload}
      />
    );
  }

  const requestActive = Boolean(
    !data?.request?.is_shipper_accepted || !data?.request?.is_carrier_accepted
  );

  const selectedCarrir = Boolean(data?.request?.is_shipper_accepted);

  const isActive = Boolean(data?.status === "active");

  const isAccepted = Boolean(data?.status === "accepted");

  return (
    <div
      key={data?.id}
      className="border border-base-300 rounded-xl p-4 shadow-xs bg-white flex flex-col gap-2"
    >
      <div className="flex place-items-center place-content-between border-b-2 border-base-200 pb-4 border-dashed">
        <div className="flex place-items-center gap-3">
          <div className="h-9 w-9">
            <img
              src={
                data?.company?.logo !== ""
                  ? `url(${data?.company?.logo})`
                  : "/images/no-image.png"
              }
              className="object-center"
            />
          </div>
          <div>
            <div className="text-xs leading-4 font-semibold text-base-content/70">
              Carrier:{" "}
              <span className="text-primary">
                {data?.company?.brand !== ""
                  ? data?.company?.brand
                  : data?.company?.name}
              </span>
            </div>
            <div className="text-xs leading-4 font-semibold text-base-content/70">
              Entity:{" "}
              <span className="text-base-content">
                {data?.company?.entities}
              </span>
            </div>
          </div>
        </div>
        {requestActive && (
          <div className="gap-2 flex">
            {isAccepted && (
              <Button
                styleType="outline"
                variant="error"
                className="rounded-xl h-8 w-8 !p-0"
                onClick={() =>
                  makeAction({
                    id: data?.id as string,
                    action: "cancel",
                    fallback: () => onReload(),
                  })
                }
              >
                <HiXMark title="Cancel Bid" />
              </Button>
            )}

            {isActive && (
              <>
                <Swap
                  pinned={data?.is_pinned}
                  onChange={() => {
                    updateOrderBidPin({ id: data?.id });
                  }}
                />
                <Button
                  styleType="outline"
                  variant="error"
                  className="rounded-xl h-8 w-8 !p-0"
                  onClick={() =>
                    makeAction({
                      id: data?.id as string,
                      action: "reject",
                      fallback: () => onReload(),
                    })
                  }
                  disabled={selectedCarrir}
                >
                  <HiXMark title="Reject Bid" />
                </Button>
                <Button
                  variant="primary"
                  className="rounded-xl h-8 w-8 !p-0"
                  onClick={() =>
                    makeAction({
                      id: data?.id as string,
                      action: "accept",
                      fallback: () => onReload(),
                    })
                  }
                  disabled={selectedCarrir}
                >
                  <HiCheck title="Select Offer" />
                </Button>
              </>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-base-300 border-b-2 border-base-200 pb-2 border-dashed">
        <div className="text-xs font-semibold leading-4 px-2">
          <div className="text-base-content/70">Bid Amount:</div>
          <div className="text-base-content">
            {currencyFormat(data?.price, true, "IDR ")}
          </div>
        </div>
        <div className="text-xs font-semibold leading-4 px-2">
          <div className="text-base-content/70">Terms of Payment:</div>
          <div className="text-base-content">
            {(data?.company?.terms_of_payment as number) > 0
              ? `${data?.company?.terms_of_payment} days`
              : "Instant"}
          </div>
        </div>
        <div className="text-xs font-semibold leading-4 px-2">
          <div className="text-base-content/70">Delivery:</div>
          <div className="text-base-content">
            {data?.request?.delivery_type}
          </div>
        </div>
        <div className="text-xs font-semibold leading-4 px-2">
          <div className="text-base-content/70">SLA:</div>
          <div className="text-base-content">
            {(data?.sla as number) > 0 ? `${data?.sla} days` : "Instant"}
          </div>
        </div>
      </div>

      <div className="flex flex-1 items-center">
        {data?.status !== "active" && (
          <div className="text-xs font-semibold leading-4 px-2">
            <div className="text-base-content/70">Bid Status:</div>
            <div className="text-base-content mt-1">
              {statusBadge(
                data?.status === "accepted" &&
                  !data?.request?.is_carrier_accepted
                  ? "waiting for approval"
                  : (data?.status as string)
              )}
            </div>
          </div>
        )}
        <div className="flex gap-2 ml-auto items-center">
          {isAccepted && (
            <Button
              size="sm"
              className="flex-1 btn-block rounded-full"
              variant="primary"
              onClick={() => {
                navigate(`/a/message?user_id=${data?.company?.owner_user?.id}`);
              }}
            >
              <HiChatBubbleLeftRight /> Message Carrier
            </Button>
          )}

          <Button
            variant="primary"
            styleType="outline"
            size="sm"
            className="rounded-2xl px-8"
            onClick={() => setView("detailOffer")}
          >
            See detail
          </Button>
        </div>
      </div>
    </div>
  );
};

const RequestOffer: FC<Props> = ({ data }) => {
  const dispatch = useDispatch();

  const reloadOffer = useSelector((state: RootState) => state.offer?.reload);

  const { showOrderRequestBid, showOrderRequestBidResult } = useOrderBid();

  const onLoad = () => {
    showOrderRequestBid({ id: data.id ?? "" });
  };

  useEffect(() => {
    if (data.id) {
      onLoad();
    }
  }, []);

  useEffect(() => {
    if (reloadOffer) {
      onLoad();

      dispatch(setOfferReload(false));
    }
  }, [reloadOffer]);



  const { isLoading, isError, data: detail } = showOrderRequestBidResult;

  return (
    <div className="px-6 space-y-6">
      {isLoading && <LoadingDock />}

      {!isLoading && !detail?.data && (
        <div className="text-info text-xs border border-info bg-info/10 px-4 py-3 rounded">
          No offer submitted yet
        </div>
      )}

      {!isLoading && !isError && detail?.data?.length > 0 && (
        <div className="space-y-4">
          {detail?.data.map((offer: PricingOffer) => (
            <RequestOffersList data={offer} onReload={onLoad} />
          ))}
        </div>
      )}
    </div>
  );
};

export default RequestOffer;
