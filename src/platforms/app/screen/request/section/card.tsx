import { useEffect, type FC } from "react";
import clsx from "clsx";

import { fieldType } from "./helper";

import type { OrderRequest, Route } from "@/services/types";
import { useOrderRequest } from "@/services/order/request/hooks";

import { Button, Modal, useEnigmaUI } from "@/components";
import { currencyFormat, postedAgo } from "@/utils/common";

import { useDrawerDetail } from "@/platforms/app/components/drawer";
import RouteLine from "@/platforms/landing/components/ui/routeLine";
import { modaIcon, statusBadge } from "@/platforms/app/components/utils";
import { useOrderBid } from "@/services/order/bid/hooks";
import { HiChatBubbleLeftRight } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
import FormBank from "../form/bank";

interface CardRequestProps {
  data: OrderRequest;
  type?: string;
  reload?: () => void;
  view?: string;
}

const ActiveFooter: FC<CardRequestProps> = ({ data, reload }) => {
  const { openModal, closeModal } = useEnigmaUI();

  const {
    updateOrderRequestClose,
    updateOrderRequestCloseResult,
    updateOrderRequestReopen,
    updateOrderRequestReopenResult,
  } = useOrderRequest();

  const { show } = useDrawerDetail();
  const handleClose = () => {
    updateOrderRequestClose({ id: data.id as string });
  };

  const handleReopen = () => {
    updateOrderRequestReopen({ id: data.id as string });
  };

  const handleCloseModal = () => {
    openModal({
      id: "close-request",
      content: (
        <Modal.Wrapper
          open
          onClose={() =>
            updateOrderRequestCloseResult?.isLoading
              ? null
              : closeModal("close-request")
          }
          closeOnOutsideClick={false}
        >
          <Modal.Header className="text-red-900 !font-bold leading-7">
            Close this request?
          </Modal.Header>
          <Modal.Body className="text-sm font-normal leading-5">
            Once you close this request, it will disappear from the Request
            List.
          </Modal.Body>
          <Modal.Footer className="flex-1">
            <Button
              className="flex-1 rounded-xl"
              variant="error"
              onClick={() => handleClose()}
              isLoading={updateOrderRequestCloseResult?.isLoading}
            >
              Yes
            </Button>
            <Button
              className="flex-1 rounded-xl"
              variant="error"
              styleType="outline"
              onClick={() => closeModal("close-request")}
              disabled={updateOrderRequestCloseResult?.isLoading}
            >
              No
            </Button>
          </Modal.Footer>
        </Modal.Wrapper>
      ),
    });
  };

  const handleOpenModal = () => {
    openModal({
      id: "reopen-request",
      content: (
        <Modal.Wrapper
          open
          onClose={() =>
            updateOrderRequestReopenResult?.isLoading
              ? null
              : closeModal("reopen-request")
          }
          closeOnOutsideClick={false}
        >
          <Modal.Header className="text-secondary !font-bold leading-7">
            Reopen this request?
          </Modal.Header>
          <Modal.Body className="text-sm font-normal leading-5">
            Once you reopen this request, it will reappear in the Request List.
          </Modal.Body>
          <Modal.Footer className="flex-1">
            <Button
              className="flex-1 rounded-xl"
              variant="secondary"
              onClick={() => handleReopen()}
              isLoading={updateOrderRequestReopenResult?.isLoading}
            >
              Yes
            </Button>
            <Button
              className="flex-1 rounded-xl"
              variant="secondary"
              styleType="outline"
              onClick={() => closeModal("reopen-request")}
              disabled={updateOrderRequestReopenResult?.isLoading}
            >
              No
            </Button>
          </Modal.Footer>
        </Modal.Wrapper>
      ),
    });
  };

  useEffect(() => {
    if (updateOrderRequestCloseResult?.isSuccess) {
      closeModal("close-request");
      reload?.();
    }
  }, [updateOrderRequestCloseResult]);

  useEffect(() => {
    if (updateOrderRequestReopenResult?.isSuccess) {
      closeModal("reopen-request");
      reload?.();
    }
  }, [updateOrderRequestReopenResult]);

  return (
    <div className="px-4 py-2 border-t border-base-200 bg-base-200 grid grid-cols-1 lg:grid-cols-3 items-center gap-3 lg:gap-0">
      <div>
        <div className="text-xs font-semibold leading-4 text-base-content/50">
          Bid Offer:
        </div>
        <div className="text-xs font-bold leading-4 text-base-content">
          {data?.total_offers} Offer(s)
        </div>
      </div>

      <div className="col-span-2 flex gap-3 place-content-end">
        <Button
          size="sm"
          className="flex-1 btn-block lg:btn-wide rounded-full"
          styleType="outline"
          variant="error"
          onClick={handleCloseModal}
          hidden={data.status === "closed"}
        >
          Closed Request
        </Button>
        <Button
          size="sm"
          className="flex-1 btn-block lg:btn-wide rounded-full"
          styleType="outline"
          variant="info"
          onClick={handleOpenModal}
          hidden={data.status !== "closed"}
        >
          Open Request
        </Button>
        <Button
          size="sm"
          className="flex-1 btn-block lg:btn-wide rounded-full"
          styleType="outline"
          variant="primary"
          onClick={() => show({ id: data.id as string, type: "request" })}
        >
          See detail
        </Button>
      </div>
    </div>
  );
};

const ApproveFooter: FC<CardRequestProps> = ({ data, reload }) => {
  const { openModal, closeModal } = useEnigmaUI();
  const { show } = useDrawerDetail();

  const { updateBidCancel, updateBidCancelResult } = useOrderBid();

  const handleCancel = () => {
    updateBidCancel({ id: data?.offer?.id as string });
  };

  const handleCancelModal = () => {
    openModal({
      id: "cancel-bid",
      content: (
        <Modal.Wrapper
          open
          onClose={() =>
            updateBidCancelResult?.isLoading
              ? null
              : closeModal("cancel-bid")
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
              onClick={() => handleCancel()}
              isLoading={updateBidCancelResult?.isLoading}
            >
              Yes
            </Button>
            <Button
              className="flex-1 rounded-xl"
              variant="error"
              styleType="outline"
              onClick={() => closeModal("cancel-bid")}
              disabled={updateBidCancelResult?.isLoading}
            >
              No
            </Button>
          </Modal.Footer>
        </Modal.Wrapper>
      ),
    });
  };

  useEffect(() => {
    if (updateBidCancelResult?.isSuccess) {
      closeModal("cancel-bid");
      reload?.();
    }
  }, [updateBidCancelResult]);

  const statusLabel =
    data?.status === "offered" && data?.is_shipper_accepted
      ? "waiting for approval"
      : data?.status;

  return (
    <div className="px-4 py-2 border-t border-base-200 bg-base-200 grid grid-cols-1 lg:grid-cols-3 items-center gap-3 lg:gap-0">
      <div>
        <div className="text-xs font-semibold leading-4 text-base-content/50">
          Bid Status:
        </div>
        <div>{statusBadge(statusLabel as string)}</div>
      </div>

      <div
        className={clsx(
          "flex gap-3 place-content-end",
          data.is_carrier_accepted ? "col-span-3" : "col-span-2"
        )}
      >
        <Button
          size="sm"
          className="flex-1 btn-block  rounded-full"
          styleType="outline"
          variant="error"
          onClick={handleCancelModal}
        >
          Cancel Bid Offer
        </Button>
        <Button
          size="sm"
          className="flex-1 btn-block rounded-full"
          styleType="outline"
          variant="primary"
          onClick={() => show({ id: data?.offer?.id as string, type: "offer" })}
        >
          See Detail Offer
        </Button>
      </div>
    </div>
  );
};

const AcceptedFooter: FC<CardRequestProps> = ({ data, reload }) => {
  const { openModal, closeModal } = useEnigmaUI();

  const { updateBidCancel, updateBidCancelResult } = useOrderBid();

  const handleCancel = () => {
    updateBidCancel({ id: data?.offer?.id as string });
  };

  const handleCancelModal = () => {
    openModal({
      id: "cancel-bid",
      content: (
        <Modal.Wrapper
          open
          onClose={() =>
            updateBidCancelResult?.isLoading
              ? null
              : closeModal("cancel-bid")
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
              onClick={() => handleCancel()}
              isLoading={updateBidCancelResult?.isLoading}
            >
              Yes
            </Button>
            <Button
              className="flex-1 rounded-xl"
              variant="error"
              styleType="outline"
              onClick={() => closeModal("cancel-bid")}
              disabled={updateBidCancelResult?.isLoading}
            >
              No
            </Button>
          </Modal.Footer>
        </Modal.Wrapper>
      ),
    });
  };

  const handlePaymentModal = () => {
    openModal({
      id: "payment-request",
      content: (
        <FormBank
          data={data}
          onClose={() => closeModal("payment-request")}
        />
      ),
    });
  };

  useEffect(() => {
    if (updateBidCancelResult?.isSuccess) {
      closeModal("cancel-bid");
      reload?.();
    }
  }, [updateBidCancelResult]);

  return (
    <div className="px-4 py-2 border-t border-base-200 bg-base-200 grid grid-cols-1 lg:grid-cols-3 items-center gap-3 lg:gap-0">
      <div
        className={clsx(
          "flex gap-3 place-content-end",
          data.is_carrier_accepted ? "col-span-3" : "col-span-2"
        )}
      >
        <Button
          size="sm"
          className="flex-1 btn-block rounded-full"
          variant="primary"
          onClick={handlePaymentModal}
        >
          Pay Offer
        </Button>
        <Button
          size="sm"
          className="flex-1 btn-block  rounded-full"
          styleType="outline"
          variant="error"
          onClick={handleCancelModal}
        >
          Cancel Offer
        </Button>
      </div>
    </div>
  );
};

const CompletedFooter: FC<CardRequestProps> = ({ data }) => {
  const navigate = useNavigate();

  const { show } = useDrawerDetail();

  return (
    <div className="px-4 py-2 border-t border-base-200 bg-base-200 grid grid-cols-1 lg:grid-cols-3 items-center gap-3 lg:gap-0">
      <div
        className={clsx(
          "flex gap-3 place-content-end",
          data.is_carrier_accepted ? "col-span-3" : "col-span-2"
        )}
      >
        <Button
          size="sm"
          className="flex-1 btn-block rounded-full"
          variant="primary"
          onClick={() => {
            navigate(`/a/message?user_id=${data?.offer?.company?.owner_user?.id}`);
          }}
        >
          <HiChatBubbleLeftRight /> Message Carrier
        </Button>
        <Button
          size="sm"
          className="flex-1 btn-block rounded-full"
          styleType="outline"
          variant="primary"
          onClick={() => show({ id: data.id as string, type: "request" })}
        >
          See Detail Offer
        </Button>
      </div>
    </div>
  );
};

const CardRequest: FC<CardRequestProps> = ({ type, data, reload }) => {
  return (
    <div className="border shadow-xs rounded-xl border-base-300 overflow-hidden">
      <div className="p-4 flex flex-col gap-4">
        <div className="flex place-items-center place-content-between">
          <div className="text-xs font-semibold leading-4 text-base-content/70">
            {postedAgo(data?.created_at as string)}
          </div>
          <div>{statusBadge(data?.status as string)}</div>
        </div>

        <div className="grid grid-cols-8 items-center ">
          <div className="row-span-2 hidden lg:block ">
            {modaIcon(data?.service?.mode as string, "lg")}
          </div>
          <div className="col-span-8 lg:col-span-7 grid lg:grid-cols-3 grid-cols-2">
            {fieldType(data).map((field, ix) => (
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
                { area: { ...data.origin } },
                { area: { ...data.destination } },
              ] as Route[]
            }
          />
        </div>

        {(type === "approve" || type === "accepted" || type === 'completed') && (
          <div className="border-t-2 border-base-300 pt-2 border-dashed">
            <div className="text-sm font-semibold leading-4 mb-2">
              Offered by
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-5 divide-x divide-base-300 p-4 shadow-2xs bg-base-200 border border-base-300 rounded-xl">
              <div className="flex place-items-center gap-3">
                <div className="h-9 w-9">
                  <img
                    src={
                      data?.offer?.company?.logo !== ""
                        ? `url(${data?.offer?.company?.logo})`
                        : "/images/no-image.png"
                    }
                    className="object-center"
                  />
                </div>
                <div>
                  <div className="text-xs leading-4 font-semibold text-base-content/70">
                    Carrier:{" "}
                    <span className="text-primary">
                      {data?.offer?.company?.brand !== ""
                        ? data?.offer?.company?.brand
                        : data?.offer?.company?.name}
                    </span>
                  </div>
                  <div className="text-xs leading-4 font-semibold text-base-content/70">
                    Entity:{" "}
                    <span className="text-base-content">
                      {data?.offer?.company?.entities}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-xs font-semibold leading-4 px-2">
                <div className="text-base-content/70">Bid Amount:</div>
                <div className="text-base-content">
                  {currencyFormat(data?.offer?.price, true, "IDR ")}
                </div>
              </div>
              <div className="text-xs font-semibold leading-4 px-2">
                <div className="text-base-content/70">Terms of Payment:</div>
                <div className="text-base-content">
                  {(data?.offer?.company?.terms_of_payment as number) > 0
                    ? `${data?.offer?.company?.terms_of_payment} days`
                    : "Instant"}
                </div>
              </div>
              <div className="text-xs font-semibold leading-4 px-2">
                <div className="text-base-content/70">Delivery:</div>
                <div className="text-base-content">{data?.delivery_type}</div>
              </div>
              <div className="text-xs font-semibold leading-4 px-2">
                <div className="text-base-content/70">SLA:</div>
                <div className="text-base-content">
                  {`${data?.offer?.sla} Days`}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      {type === 'active' && <ActiveFooter data={data} reload={reload} />}
      {type === 'approve' && <ApproveFooter data={data} reload={reload} />}
      {type === 'accepted' && <AcceptedFooter data={data} reload={reload} />}
      {type === 'completed' && <CompletedFooter data={data} reload={reload} />}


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
