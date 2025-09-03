import { Button, Modal } from "@/components";
import { useOrderRoute } from "@/services/order/routes/hooks";
import type { Leg } from "@/services/types";
import SuccessBox from "./action.succeed";
import type { ConfirmArgs, LegAction } from "./modal.action";

const SimpleConfirmLegModal = ({
  orderId,
  leg,
  action,
  onClose,
  onConfirm,
}: {
  orderId: string;
  leg: Leg;
  action: Extract<LegAction, "depart" | "arrive">;
  onClose: () => void;
  onConfirm?: (args: ConfirmArgs) => Promise<void> | void;
}) => {
  const { markDeparture, markDepartureResult, markArrival, markArrivalResult } =
    useOrderRoute();

  const loading =
    action === "depart"
      ? markDepartureResult.isLoading
      : markArrivalResult.isLoading;
  const success =
    action === "depart"
      ? markDepartureResult.isSuccess
      : markArrivalResult.isSuccess;

  const handleConfirm = async () => {
    if (action === "depart") {
      await markDeparture({ id: leg.id, payload: {} });
    } else {
      await markArrival({ id: leg.id, payload: {} });
    }

    if (onConfirm) {
      await onConfirm({ orderId, legId: leg.id, action });
    }
  };

  const headerClass =
    action === "depart"
      ? "text-primary !font-bold leading-7"
      : "text-success !font-bold leading-7";
  const title = action === "depart" ? "Confirm Departure" : "Confirm Arrival";
  const body =
    action === "depart"
      ? "This will confirm that the vehicle has left the loading point.\nOnly continue if the shipment has actually departed."
      : "This will confirm that the vehicle has reached its destination.\nOnly continue if the shipment has actually arrived.";

  const successMsg =
    action === "depart"
      ? "Departure recorded.\nYou can proceed to mark arrival at the next stop."
      : "Arrival recorded.\nProceed to the next action if applicable.";

  return (
    <Modal.Wrapper
      open
      onClose={() => (loading ? null : onClose())}
      closeOnOutsideClick={false}
    >
      {success ? (
        <SuccessBox title={title} message={successMsg} onClose={onClose} />
      ) : (
        <>
          <Modal.Header className={headerClass}>{title}</Modal.Header>
          <Modal.Body className='text-sm font-normal leading-5 space-y-3'>
            <div className='font-medium text-sm'>
              {leg.type} <br />
              {leg?.area?.alias_name ? `${leg.area.alias_name}` : ""}
            </div>
            <p className='text-xs whitespace-pre-line'>{body}</p>
          </Modal.Body>
          <Modal.Footer className='flex-1'>
            <Button
              className='flex-1 rounded-xl'
              variant='primary'
              onClick={handleConfirm}
              isLoading={loading}
              disabled={loading}
            >
              {action === "depart" ? "Yes, Depart" : "Yes, Arrive"}
            </Button>
            <Button
              className='flex-1 rounded-xl'
              variant='primary'
              styleType='outline'
              onClick={onClose}
              disabled={loading}
            >
              No
            </Button>
          </Modal.Footer>
        </>
      )}
    </Modal.Wrapper>
  );
};

export default SimpleConfirmLegModal;
