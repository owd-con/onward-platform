import { useEffect, type FC, type JSX } from "react";

import {
  Badge,
  Button,
  Modal,
  useEnigmaUI,
  type BadgeVariant,
} from "@/components";

import type { OrderRequest, Route } from "@/services/types";
import { IconPlane, IconShipFill, IconShippingFast } from "@/assets/icons";
import { fieldType } from "./helper";
import clsx from "clsx";
import { postedAgo } from "@/utils/common";
import { useOrderRequest } from "@/services/order/request/hooks";
import { useDrawerDetail } from "@/platforms/app/components/drawer";
import RouteLine from "@/platforms/landing/components/ui/routeLine";

interface CardRequestProps {
  data: OrderRequest;
  reload?: () => void;
}

const CardRequest: FC<CardRequestProps> = ({ data, reload }) => {
  const { openModal, closeModal } = useEnigmaUI();
  const { show } = useDrawerDetail();

  const {
    updateOrderRequestClose,
    updateOrderRequestCloseResult,
    updateOrderRequestReopen,
    updateOrderRequestReopenResult,
  } = useOrderRequest();

  const icon: Record<string, JSX.Element> = {
    ROAD: <IconShippingFast className="h-8 w-8" />,
    SEA: <IconShipFill className="h-8 w-8" />,
    AIR: <IconPlane className="h-8 w-8" />,
  };

  const iconBadge: Record<string, string> = {
    ROAD: "bg-primary",
    AIR: "bg-accent",
    SEA: "bg-info",
  };

  const badge: Record<string, string> = {
    submitted: "info",
    offered: "accent",
    accepted: "primary",
    "waiting carrier approval": "warning",
  };

  const statusLabel =
    data?.status === "offered" && data?.is_shipper_accepted
      ? "waiting carrier approval"
      : data?.status;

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
            updateOrderRequestCloseResult?.isLoading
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
              isLoading={updateOrderRequestCloseResult?.isLoading}
            >
              Yes
            </Button>
            <Button
              className="flex-1 rounded-xl"
              variant="secondary"
              styleType="outline"
              onClick={() => closeModal("reopen-request")}
              disabled={updateOrderRequestCloseResult?.isLoading}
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
      closeModal("close-reqeust");
      reload?.();
    }
  }, [updateOrderRequestCloseResult]);

  useEffect(() => {
    if (updateOrderRequestReopenResult?.isSuccess) {
      closeModal("reopen-reqeust");
      reload?.();
    }
  }, [updateOrderRequestReopenResult]);

  return (
    <div className="border shadow-xs rounded-xl border-base-300 overflow-hidden">
      <div className="p-4 flex flex-col gap-4">
        <div className="flex place-items-center place-content-between">
          <div className="text-xs font-semibold leading-4 text-base-content/70">
            {postedAgo(data?.created_at as string)}
          </div>
          <div>
            <Badge
              variant={badge[statusLabel ?? "submitted"] as BadgeVariant}
              appearance="soft"
              className="capitalize"
              size="sm"
            >
              {statusLabel}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-8 items-center ">
          <div className="row-span-2 hidden lg:block">
            <div
              className={clsx(
                "h-19 w-19 flex place-items-center place-content-center text-base-100 rounded",
                iconBadge[data?.service?.mode ?? "ROAD"]
              )}
            >
              {icon[data?.service?.mode ?? "ROAD"]}
            </div>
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
      </div>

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
    </div>
  );
};

export default CardRequest;
