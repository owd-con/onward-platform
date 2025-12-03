import { useEffect, type FC, useRef } from "react";

import type { OrderRequest, Route } from "@/services/types";
import { useOrderRequest } from "@/services/order/request/hooks";

import { Badge, Button, Modal, useEnigmaUI } from "@/components";
import { currencyFormat, postedAgo } from "@/utils/common";

import { useDrawerDetail } from "@/platforms/app/components/drawer";
import { modaIcon, statusBadge } from "@/platforms/app/components/utils";
import { HiChatBubbleLeftRight } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
import FormBank from "../form/bank";
import { setFallback } from "@/services/utils/slice";
import { useDispatch } from "react-redux";
import useOfferAction from "@/platforms/app/components/drawer/request/action.offer";
import { RouteLine } from "@/shared/components";
import AssociatedServices from "@/shared/components/associated";
import FormRequest from "../form/request";
import type { FormRequestRef } from "@/shared/types";

interface CardRequestProps {
  data: OrderRequest;
  type?: string;
  view?: string;
}

const ActiveFooter: FC<CardRequestProps> = ({ data }) => {
  const dispatch = useDispatch();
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
      dispatch(setFallback("active"));
    }
  }, [updateOrderRequestCloseResult]);

  useEffect(() => {
    if (updateOrderRequestReopenResult?.isSuccess) {
      closeModal("reopen-request");
      dispatch(setFallback("active"));
    }
  }, [updateOrderRequestReopenResult]);

  useEffect(() => {
    dispatch(setFallback(""));
  }, []);

  return (
    <div className="col-span-2 flex gap-3 place-content-end">
      <Button
        size="sm"
        className="flex-1 btn-block lg:btn-wide rounded-full"
        styleType="outline"
        variant="error"
        onClick={handleCloseModal}
        hidden={data.status === "closed"}
      >
        Close Request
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
  );
};

const ApproveFooter: FC<CardRequestProps> = ({ data }) => {
  const { makeAction } = useOfferAction();

  const { show } = useDrawerDetail();

  return (
    <div className="col-span-2 flex gap-3 place-content-end">
      <Button
        size="sm"
        className="flex-1 btn-block  rounded-full"
        styleType="outline"
        variant="error"
        onClick={() =>
          makeAction({
            id: data?.offer?.id as string,
            action: "cancel",
          })
        }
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
  );
};

const AcceptedFooter: FC<CardRequestProps> = ({ data }) => {
  const { makeAction } = useOfferAction();

  const { openModal, closeModal } = useEnigmaUI();

  const handlePaymentModal = () => {
    openModal({
      id: "payment-request",
      content: (
        <FormBank data={data} onClose={() => closeModal("payment-request")} />
      ),
    });
  };

  return (
    <div className="col-span-2 flex gap-3 place-content-end">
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
        onClick={() =>
          makeAction({
            id: data?.offer?.id as string,
            action: "cancel",
          })
        }
      >
        Cancel Offer
      </Button>
    </div>
  );
};

const CompletedFooter: FC<CardRequestProps> = ({ data }) => {
  const formRef = useRef<FormRequestRef>(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { openModal, closeModal } = useEnigmaUI();

  const {
    updateOrderRequestReopen,
    updateOrderRequestReopenResult,
    updateOrderRequest,
    updateOrderRequestResult,
  } = useOrderRequest();

  const { show } = useDrawerDetail();

  const handleReopen = () => {
    updateOrderRequestReopen({ id: data.id as string });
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
              Resubmit
            </Button>
            <Button
              className="flex-1 rounded-xl"
              variant="secondary"
              styleType="outline"
              onClick={handleOpenUpdateModal}
              disabled={updateOrderRequestReopenResult?.isLoading}
            >
              Update Request
            </Button>
          </Modal.Footer>
        </Modal.Wrapper>
      ),
    });
  };

  const handleUpdate = () => {
    const payload = formRef.current?.buildPayload();
    updateOrderRequest({ id: data.id as string, payload });
  };

  const handleOpenUpdateModal = () => {
    openModal({
      id: "update-request",
      content: (
        <Modal.Wrapper
          open
          onClose={() =>
            updateOrderRequestResult?.isLoading
              ? null
              : closeModal("update-request")
          }
          closeOnOutsideClick={false}
          className="!max-w-full !w-3xl"
        >
          <Modal.Body className="text-sm font-normal leading-5 overflow-auto">
            <FormRequest ref={formRef} data={data} />
          </Modal.Body>
          <Modal.Footer className="flex-1">
            <Button
              className="flex-1 rounded-xl"
              variant="secondary"
              onClick={handleUpdate}
              isLoading={updateOrderRequestResult?.isLoading}
            >
              Resubmit
            </Button>
            <Button
              className="flex-1 rounded-xl"
              variant="secondary"
              styleType="outline"
              onClick={() => closeModal("update-request")}
              disabled={updateOrderRequestResult?.isLoading}
            >
              Cancel
            </Button>
          </Modal.Footer>
        </Modal.Wrapper>
      ),
    });
  };

  useEffect(() => {
    if (updateOrderRequestResult?.isSuccess) {
      handleReopen();
    }
  }, [updateOrderRequestResult]);

  useEffect(() => {
    if (updateOrderRequestReopenResult?.isSuccess) {
      closeModal("reopen-request");
      dispatch(setFallback("active"));
    }
  }, [updateOrderRequestReopenResult]);

  return (
    <div className="col-span-2 flex gap-3 place-content-end">
      <Button
        size="sm"
        className="flex-1 btn-block rounded-full"
        variant="primary"
        onClick={() => {
          navigate(
            `/a/message?user_id=${data?.offer?.company?.owner_user?.id}`
          );
        }}
        hidden={!data.carrier}
      >
        <HiChatBubbleLeftRight /> Message Carrier
      </Button>

      <Button
        size="sm"
        className="flex-1 btn-block lg:btn-wide rounded-full"
        styleType="outline"
        variant="info"
        onClick={handleOpenModal}
        hidden={data.status !== "closed"}
      >
        Resubmit
      </Button>
      <Button
        size="sm"
        className="flex-1 btn-block rounded-full"
        styleType="outline"
        variant="primary"
        onClick={() => show({ id: data.id as string, type: "request" })}
      >
        See Detail
      </Button>
    </div>
  );
};

const CardRequest: FC<CardRequestProps> = ({ type, data }) => {
  return (
    <div className="border shadow-xs rounded-xl border-base-300 overflow-hidden p-4 flex flex-row">
      <div className="w-2/3 pe-2">
        <div className="flex">
          <div className="">
            {modaIcon(data?.service?.mode as string, "lg")}
          </div>
          <div className="w-full px-4 flex flex-col gap-1">
            <div className="text-xl font-bold leading-7 text-primary">
              #{data?.code}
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
            <AssociatedServices services={data?.associated_services} />
          </div>
          <div className="">
            <div className="flex flex-col place-items-center place-content-center h-14 w-14 border border-sky-300 bg-sky-50 rounded text-sky-400 uppercase font-bold">
              <div className="text-xs leading-4">offer</div>
              <div className="text-base">{data?.total_offers}</div>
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
      <div className="w-1/3 ps-2 ">
        <div className="w-full flex flex-col place-content-between h-full">
          <div className="flex gap-2 place-items-center place-content-end">
            <span className="text-xs font-semibold leading-4">
              {postedAgo(data?.created_at as string)}
            </span>
            &#x2022;
            {statusBadge(data?.status as string)}
          </div>

          <div className="text-end">
            <span className="text-xs font-semibold leading-4">Target buy</span>
            <div className="text-xl font-bold leading-7">
              {currencyFormat(data?.price_quote, true, "IDR ")}
            </div>
          </div>

          {type === "active" && <ActiveFooter data={data} />}
          {type === "approve" && <ApproveFooter data={data} />}
          {type === "accepted" && <AcceptedFooter data={data} />}
          {type === "completed" && <CompletedFooter data={data} />}
        </div>
      </div>
    </div>
  );
};

export default CardRequest;
