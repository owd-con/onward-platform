import { useEffect, useState, type FC } from "react";

import { useOrderOffer } from "@/services/order/offer/hooks";
import type { PricingOffer } from "@/services/types";
import { currencyFormat, postedAgo } from "@/utils/common";
import { Button, Modal, useEnigmaUI } from "@/components";
import { statusBadge } from "../../utils";
import LoadingDock from "../../loading";

interface OfferDetailProps {
  id: string;
}

const OfferDetail: FC<OfferDetailProps> = ({ id }) => {
  const { openModal, closeModal } = useEnigmaUI();

  const {
    showOfferDetail,
    showOfferDetailResult,
    updateOrderRequestOfferAccept,
    updateOrderRequestOfferAcceptResult,
    updateOrderRequestOfferCancel,
    updateOrderRequestOfferCancelResult,
    updateOrderRequestOfferReject,
    updateOrderRequestOfferRejectResult,
  } = useOrderOffer();
  const [data, setData] = useState<PricingOffer | null>(null);

  const handleAccept = (id: string) => {
    updateOrderRequestOfferAccept({ id });
  };

  const handleReject = (id: string) => {
    if (data?.request?.is_carrier_accepted) {
      updateOrderRequestOfferCancel({ id });
    } else {
      updateOrderRequestOfferReject({ id });
    }
  };

  const handleRejectModal = (id: string) => {
    openModal({
      id: "reject-modal",
      content: (
        <Modal.Wrapper
          open
          onClose={() =>
            updateOrderRequestOfferCancelResult?.isLoading ||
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
              isLoading={
                updateOrderRequestOfferCancelResult?.isLoading ||
                updateOrderRequestOfferRejectResult?.isLoading
              }
            >
              Yes
            </Button>
            <Button
              className="flex-1 rounded-xl"
              variant="error"
              styleType="outline"
              onClick={() => closeModal("reject-modal")}
              disabled={
                updateOrderRequestOfferCancelResult?.isLoading ||
                updateOrderRequestOfferRejectResult?.isLoading
              }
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
              Cancel Bid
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
      updateOrderRequestOfferCancelResult.isSuccess ||
      updateOrderRequestOfferRejectResult?.isSuccess
    ) {
      showOfferDetail({ id });
      closeModal("reject-modal");
      closeModal("accept-modal");

      if (updateOrderRequestOfferAcceptResult.isSuccess) {
        handleAcceptedModal();
      }

      if (
        updateOrderRequestOfferCancelResult.isSuccess ||
        updateOrderRequestOfferRejectResult?.isSuccess
      ) {
        handleRejectedModal();
      }
    }
  }, [
    updateOrderRequestOfferAcceptResult,
    updateOrderRequestOfferCancelResult,
    updateOrderRequestOfferRejectResult,
  ]);

  useEffect(() => {
    showOfferDetail({ id });
  }, [id]);

  useEffect(() => {
    if (showOfferDetailResult?.isSuccess) {
      setData(showOfferDetailResult?.data?.data);
    }
  }, [showOfferDetailResult]);

  if (showOfferDetailResult?.isFetching) {
    return <LoadingDock />;
  }

  if (!data) return null;

  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="p-6 flex flex-col gap-4 flex-1 h-full min-h-0">
        <div className="font-bold text-base leading-6 text-primary">
          Bid Offer Information
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          <div className="space-y-4">
            <div className="border border-base-300 rounded-xl p-4 shadow-2xs bg-base-200 flex flex-col gap-2">
              <div className="flex place-items-center place-content-between">
                <div className="text-xs font-semibold leading-4 text-base-content/70">
                  {postedAgo(data?.created_at as string)}
                </div>
                <div>
                  {statusBadge(
                    data.status === "accepted" &&
                      !data.request?.is_carrier_accepted
                      ? "waiting carrier approval"
                      : (data.status as string)
                  )}
                </div>
              </div>
              <div className="flex place-items-center place-content-between border-b-2 border-base-300 pb-4 border-dashed">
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
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-base-300 border-b-2 border-base-300 pb-2 border-dashed">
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
                    {(data?.sla as number) > 0
                      ? `${data?.sla} days`
                      : "Instant"}
                  </div>
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold leading-4 px-2">
                  <div className="text-base-content/70">Carrier Note:</div>
                  <div className="text-base-content whitespace-pre-line pt-2 font-normal">
                    {data.note || "-"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {!data.request?.is_carrier_accepted && (
        <div className="px-6 gap-4 border-t border-t-base-200 flex place-items-center place-content-center min-h-8 py-4">
          {data.status === "active" && (
            <Button
              className="flex-1"
              variant="primary"
              onClick={() => handleAcceptModal(data.id as string)}
            >
              Select Offer
            </Button>
          )}

          {(data.status === "accepted" || data.status === "rejected") && (
            <Button
              styleType="outline"
              variant="error"
              className="flex-1"
              onClick={() => handleRejectModal(data.id as string)}
            >
              Cancel Bid
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default OfferDetail;
