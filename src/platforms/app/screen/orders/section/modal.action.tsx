import { useEnigmaUI } from "@/components";
import type { Leg } from "@/services/types";
import SimpleConfirmLegModal from "./action.confirm";
import DeliveredLegModal from "./action.delivered"; // new
import DisputedLegModal from "./action.disputed";
import TrackingModal from "./action.tracking";

export type LegAction =
  | "depart"
  | "arrive"
  | "delivered"
  | "disputed"
  | "tracking";

export type ConfirmArgs = {
  orderId: string;
  legId: string;
  action: LegAction;
  proofUrls?: string[];
  receivedBy?: string;
  reason?: string;
};

const useLegAction = () => {
  const { openModal, closeModal } = useEnigmaUI();

  const handleClose = (id: string, fallback?: () => void) => {
    closeModal(id);
    fallback?.();
  };

  const makeLegAction = ({
    orderId,
    leg,
    action,
    fallback,
    onConfirm,
  }: {
    orderId: string;
    leg: Leg;
    action: LegAction;
    fallback?: () => void;
    onConfirm?: (args: ConfirmArgs) => Promise<void> | void;
  }) => {
    const modalId = `leg_${leg.id}_${action}_modal`;

    let content;
    if (action === "depart" || action === "arrive") {
      content = (
        <SimpleConfirmLegModal
          orderId={orderId}
          leg={leg}
          action={action}
          onClose={() => handleClose(modalId, fallback)}
          onConfirm={onConfirm}
        />
      );
    } else if (action === "delivered") {
      content = (
        <DeliveredLegModal
          orderId={orderId}
          leg={leg}
          onClose={() => handleClose(modalId, fallback)}
          onConfirm={onConfirm}
        />
      );
    } else if (action === "disputed") {
      content = (
        <DisputedLegModal
          orderId={orderId}
          leg={leg}
          onClose={() => handleClose(modalId, fallback)}
          onConfirm={onConfirm}
        />
      );
    } else {
      content = (
        <TrackingModal
          orderId={orderId}
          onClose={() => handleClose(modalId, fallback)}
        />
      );
    }

    if (content) {
      openModal({ id: modalId, content });
    }
  };

  return { makeLegAction };
};

export default useLegAction;
