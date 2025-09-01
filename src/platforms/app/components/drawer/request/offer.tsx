import { type FC, useEffect } from "react";
import { HiCheck, HiXMark } from "react-icons/hi2";

import { useOrderOffer } from "@/services/order/offer/hooks";
import type { OrderRequest, PricingOffer } from "@/services/types";

import { Button, Modal, useEnigmaUI } from "@/components";
import { currencyFormat } from "@/utils/common";

import { statusBadge } from "../../utils";
import LoadingDock from "../../loading";

type Props = {
  data: OrderRequest;
  reload?: () => void;
  onDetailView?: (v: string) => void;
};

export const RequestOffersList = ({
  offers,
  status,
  reload,
  onDetailView,
}: {
  offers: PricingOffer[];
  status: string;
  reload?: () => void;
  onDetailView?: (v: string) => void;
}) => {
  const { openModal, closeModal } = useEnigmaUI();

  const {
    updateOrderRequestOfferAccept,
    updateOrderRequestOfferAcceptResult,
    updateOrderRequestOfferReject,
    updateOrderRequestOfferRejectResult,
  } = useOrderOffer();

  const handleAccept = (id: string) => {
    updateOrderRequestOfferAccept({ id });
  };

  const handleReject = (id: string) => {
    updateOrderRequestOfferReject({ id });
  };

  const handleRejectModal = (id: string) => {
    openModal({
      id: "reject-modal",
      content: (
        <Modal.Wrapper
          open
          onClose={() =>
            updateOrderRequestOfferRejectResult?.isLoading
              ? null
              : closeModal("reject-modal")
          }
          closeOnOutsideClick={false}
        >
          <Modal.Header className="text-red-900 !font-bold leading-7">
            Cancel this bid offer?
          </Modal.Header>
          <Modal.Body className="text-sm font-normal leading-5">
            Once you cancel this bid offer, this offer will disappeared from
            Offer List
          </Modal.Body>
          <Modal.Footer className="flex-1">
            <Button
              className="flex-1 rounded-xl"
              variant="error"
              onClick={() => handleReject(id)}
              isLoading={updateOrderRequestOfferRejectResult?.isLoading}
            >
              Yes
            </Button>
            <Button
              className="flex-1 rounded-xl"
              variant="error"
              styleType="outline"
              onClick={() => closeModal("reject-modal")}
              disabled={updateOrderRequestOfferRejectResult?.isLoading}
            >
              No
            </Button>
          </Modal.Footer>
        </Modal.Wrapper>
      ),
    });
  };

  const handleAcceptModal = (id: string) => {
    openModal({
      id: "accept-modal",
      content: (
        <Modal.Wrapper
          open
          onClose={() =>
            updateOrderRequestOfferAcceptResult?.isLoading
              ? null
              : closeModal("accept-modal")
          }
          closeOnOutsideClick={false}
        >
          <Modal.Header className="text-secondary !font-bold leading-7">
            Confirm this bid selection?
          </Modal.Header>
          <Modal.Body className="text-sm font-normal leading-5">
            This carrier must approve your selection. If rejected, you can
            select another offer.
          </Modal.Body>
          <Modal.Footer className="flex-1">
            <Button
              className="flex-1 rounded-xl"
              variant="secondary"
              onClick={() => handleAccept(id)}
              isLoading={updateOrderRequestOfferAcceptResult?.isLoading}
            >
              Select Offer
            </Button>
            <Button
              className="flex-1 rounded-xl"
              variant="secondary"
              styleType="outline"
              onClick={() => closeModal("accept-modal")}
              disabled={updateOrderRequestOfferAcceptResult?.isLoading}
            >
              Cancel
            </Button>
          </Modal.Footer>
        </Modal.Wrapper>
      ),
    });
  };

  const handleAcceptedModal = () => {
    openModal({
      id: "accepted-modal",
      content: (
        <Modal.Wrapper
          open
          onClose={() => closeModal("accepted-modal")}
          closeOnOutsideClick={false}
        >
          <Modal.Body className="flex place-items-center flex-col">
            <img src="/images/icons-accepted.png" className="h-40 w-auto" />
            <h1 className="text-xl font-bold leading-7 text-primary">
              Offer selected!
            </h1>
            <p className="text-sm font-normal leading-5">
              This carrier must approve your selection. If rejected, you can
              select another offer.
            </p>
          </Modal.Body>
          <Modal.Footer className="flex-1">
            <Button
              className="flex-1 rounded-xl"
              variant="secondary"
              onClick={() => closeModal("accepted-modal")}
            >
              Back to Offer list
            </Button>
          </Modal.Footer>
        </Modal.Wrapper>
      ),
    });
  };

  const handleRejectedModal = () => {
    openModal({
      id: "rejected-modal",
      content: (
        <Modal.Wrapper
          open
          onClose={() => closeModal("rejected-modal")}
          closeOnOutsideClick={false}
        >
          <Modal.Body className="flex place-items-center flex-col">
            <img src="/images/icons-rejected.png" className="h-40 w-auto" />
            <h1 className="text-xl font-bold leading-7 text-secondary">
              Offer cancelled!
            </h1>
            <p className="text-sm font-normal leading-5">
              We’ve notified the carrier about this cancelation.
            </p>
          </Modal.Body>
          <Modal.Footer className="flex-1">
            <Button
              className="flex-1 rounded-xl"
              variant="secondary"
              onClick={() => closeModal("rejected-modal")}
            >
              Back to Offer list
            </Button>
          </Modal.Footer>
        </Modal.Wrapper>
      ),
    });
  };

  useEffect(() => {
    if (
      updateOrderRequestOfferAcceptResult.isSuccess ||
      updateOrderRequestOfferRejectResult.isSuccess
    ) {
      reload?.();
      closeModal("reject-modal");
      closeModal("accept-modal");

      if (updateOrderRequestOfferAcceptResult.isSuccess) {
        handleAcceptedModal();
      }

      if (updateOrderRequestOfferRejectResult.isSuccess) {
        handleRejectedModal();
      }
    }
  }, [
    updateOrderRequestOfferAcceptResult,
    updateOrderRequestOfferRejectResult,
  ]);

  if (!offers?.length) {
    return (
      <div className="text-sm text-neutral-500">No offers submitted yet.</div>
    );
  }

  return (
    <div className="space-y-4">
      {offers.map((offer) => (
        <div
          key={offer.id}
          className="border border-base-300 rounded-xl p-4 shadow-xs bg-white flex flex-col gap-2"
        >
          <div className="flex place-items-center place-content-between border-b-2 border-base-200 pb-4 border-dashed">
            <div className="flex place-items-center gap-3">
              <div className="h-9 w-9">
                <img
                  src={
                    offer?.company?.logo !== ""
                      ? `url(${offer?.company?.logo})`
                      : "/images/no-image.png"
                  }
                  className="object-center"
                />
              </div>
              <div>
                <div className="text-xs leading-4 font-semibold text-base-content/70">
                  Carrier:{" "}
                  <span className="text-primary">
                    {offer?.company?.brand !== ""
                      ? offer?.company?.brand
                      : offer?.company?.name}
                  </span>
                </div>
                <div className="text-xs leading-4 font-semibold text-base-content/70">
                  Entity:{" "}
                  <span className="text-base-content">
                    {offer?.company?.entities}
                  </span>
                </div>
              </div>
            </div>
            <div className="gap-2 flex">
              <Button
                styleType="outline"
                variant="error"
                className="rounded-xl h-8 w-8 !p-0"
                onClick={() => handleRejectModal(offer.id as string)}
                disabled={
                  status === "waiting carrier approval" ||
                  offer.status === "rejected" ||
                  offer.status === "accepted"
                }
              >
                <HiXMark />
              </Button>
              <Button
                variant="primary"
                className="rounded-xl h-8 w-8 !p-0"
                onClick={() => handleAcceptModal(offer.id as string)}
                disabled={
                  status === "waiting carrier approval" ||
                  offer.status !== "active"
                }
              >
                <HiCheck />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-base-300 border-b-2 border-base-200 pb-2 border-dashed">
            <div className="text-xs font-semibold leading-4 px-2">
              <div className="text-base-content/70">Bid Amount:</div>
              <div className="text-base-content">
                {currencyFormat(offer?.price, true, "IDR ")}
              </div>
            </div>
            <div className="text-xs font-semibold leading-4 px-2">
              <div className="text-base-content/70">Terms of Payment:</div>
              <div className="text-base-content">
                {(offer?.company?.terms_of_payment as number) > 0
                  ? `${offer?.company?.terms_of_payment} days`
                  : "Instant"}
              </div>
            </div>
            <div className="text-xs font-semibold leading-4 px-2">
              <div className="text-base-content/70">Delivery:</div>
              <div className="text-base-content">
                {offer?.request?.delivery_type}
              </div>
            </div>
            <div className="text-xs font-semibold leading-4 px-2">
              <div className="text-base-content/70">SLA:</div>
              <div className="text-base-content">
                {(offer?.sla as number) > 0 ? `${offer?.sla} days` : "Instant"}
              </div>
            </div>
          </div>

          <div className="flex flex-1 items-center">
            {offer.status !== "active" && (
              <div className="text-xs font-semibold leading-4 px-2">
                <div className="text-base-content/70">Bid Status:</div>
                <div className="text-base-content mt-1">
                  {statusBadge(
                    offer.status === "accepted" &&
                      !offer.request?.is_carrier_accepted
                      ? "waiting for approval"
                      : (offer.status as string)
                  )}
                </div>
              </div>
            )}
            <div className="flex gap-2 ml-auto items-center">
              {offer.status !== "active" && offer.status !== "rejected" && (
                <Button
                  variant="primary"
                  styleType="outline"
                  size="sm"
                  className="rounded-2xl px-8"
                >
                  Message Carrier
                </Button>
              )}
              <Button
                variant="primary"
                styleType="outline"
                size="sm"
                className="rounded-2xl px-8"
                onClick={() => onDetailView?.(offer.id as string)}
              >
                See detail
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const RequestOffer: FC<Props> = ({ data, reload, onDetailView }) => {
  const { showOrderRequestOffer, showOrderRequestOfferResult } =
    useOrderOffer();

  // const lastFetchedId = useRef<string | null>(null);

  // useEffect(() => {
  //   if (id && lastFetchedId.current !== id) {
  //     showOrderRequestOffer({ id });
  //     lastFetchedId.current = id;
  //   }
  // }, [id]);

  useEffect(() => {
    if (data.id) {
      showOrderRequestOffer({ id: data.id });
    }
  }, [data]);

  const { isLoading, isError, data: detail } = showOrderRequestOfferResult;

  return (
    <div className="px-6 space-y-6">
      {isLoading && <LoadingDock />}

      {!isLoading && !detail?.data && (
        <div className="text-info text-xs border border-info bg-info/10 px-4 py-3 rounded">
          No offer submitted yet
        </div>
      )}

      {!isLoading && !isError && detail?.data?.length > 0 && (
        <RequestOffersList
          offers={detail.data}
          status={
            data.status === "accepted" && !data.is_carrier_accepted
              ? "waiting carrier approval"
              : (data.status as string)
          }
          reload={() => {
            reload?.();
            showOrderRequestOffer({ id: data.id as string });
          }}
          onDetailView={onDetailView}
        />
      )}
    </div>
  );
};

export default RequestOffer;
