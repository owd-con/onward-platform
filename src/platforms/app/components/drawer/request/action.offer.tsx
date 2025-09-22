/* eslint-disable react-refresh/only-export-components */
import { Button, Modal, useEnigmaUI } from "@/components";
import EmptySection from "../../empty";
import { MessageEmpty } from "@/assets/icons";
import { useOrderBid } from "@/services/order/bid/hooks";
import { useEffect } from "react";
import { setFallback } from "@/services/utils/slice";
import { useDispatch } from "react-redux";

type ActionType = "accept" | "reject" | "cancel";

const SuccessBox = ({
  title,
  message,
  action,
  onClose,
}: {
  title: string;
  message: string;
  action: string;
  onClose: () => void;
}) => (
  <>
    <Modal.Body className="text-sm font-normal leading-5">
      <EmptySection
        title=""
        action={
          <div className="text-center">
            <h1 className="text-primary font-semibold">{title}</h1>
            <p className="text-xs py-4 whitespace-pre-line">{message}</p>
            <Button variant="success" size="xs" onClick={onClose}>
              {action}
            </Button>
          </div>
        }
        icon={<MessageEmpty className="w-34 h-34 opacity-40" />}
      />
    </Modal.Body>
  </>
);

const AcceptOfferModal = ({
  id,
  onClose,
  onSuccess,
}: {
  id: string;
  onClose: () => void;
  onSuccess: () => void;
}) => {
  const dispatch = useDispatch();
  const { updateBidAccept, updateBidAcceptResult } = useOrderBid();

  const handleOnSucced = () => {
    dispatch(setFallback("approve"));
    onSuccess();
  };

  useEffect(() => {
    dispatch(setFallback(""));
  }, []);

  return (
    <Modal.Wrapper
      open
      onClose={() => (updateBidAcceptResult.isLoading ? null : onClose())}
      closeOnOutsideClick={false}
    >
      {updateBidAcceptResult.isSuccess ? (
        <SuccessBox
          title="Offer selected!"
          message="We’ve notified the carrier. Waiting for their approval before moving to the next step."
          action="Back to Offer list"
          onClose={handleOnSucced}
        />
      ) : (
        <>
          <Modal.Header className="text-green-900 !font-bold leading-7">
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
              onClick={() => updateBidAccept({ id })}
              isLoading={updateBidAcceptResult.isLoading}
            >
              Select Offer
            </Button>
            <Button
              className="flex-1 rounded-xl"
              variant="secondary"
              styleType="outline"
              onClick={onClose}
              disabled={updateBidAcceptResult.isLoading}
            >
              Cancel
            </Button>
          </Modal.Footer>
        </>
      )}
    </Modal.Wrapper>
  );
};

const RejectOfferModal = ({
  id,
  onClose,
  onSuccess,
}: {
  id: string;
  onClose: () => void;
  onSuccess: () => void;
}) => {
  const { updateBidReject, updateBidRejectResult } = useOrderBid();

  const handleOnSucced = () => {
    onSuccess();
  };

  return (
    <Modal.Wrapper
      open
      onClose={() => (updateBidRejectResult.isLoading ? null : onClose())}
      closeOnOutsideClick={false}
    >
      {updateBidRejectResult.isSuccess ? (
        <SuccessBox
          title="Offer rejected!"
          message="We’ve notified the carrier about this rejected."
          action="Back to Offer list"
          onClose={handleOnSucced}
        />
      ) : (
        <>
          <Modal.Header className="text-red-900 !font-bold leading-7">
            Reject this bid offer?
          </Modal.Header>
          <Modal.Body className="text-sm font-normal leading-5">
            Once you reject this bid offer, this offer will disappeared from
            Offer List
          </Modal.Body>
          <Modal.Footer className="flex-1">
            <Button
              className="flex-1 rounded-xl"
              variant="error"
              onClick={() => updateBidReject({ id })}
              isLoading={updateBidRejectResult.isLoading}
            >
              Yes
            </Button>
            <Button
              className="flex-1 rounded-xl"
              variant="error"
              styleType="outline"
              onClick={onClose}
              disabled={updateBidRejectResult.isLoading}
            >
              No
            </Button>
          </Modal.Footer>
        </>
      )}
    </Modal.Wrapper>
  );
};

const CancelOfferModal = ({
  id,
  onClose,
  onSuccess,
}: {
  id: string;
  onClose: () => void;
  onSuccess: () => void;
}) => {
  const dispatch = useDispatch();

  const { updateBidCancel, updateBidCancelResult } = useOrderBid();

  const handleOnSucced = () => {
    dispatch(setFallback("accept"));

    onSuccess();
  };

  useEffect(() => {
    dispatch(setFallback(""));
  }, []);

  return (
    <Modal.Wrapper
      open
      onClose={() => (updateBidCancelResult.isLoading ? null : onClose())}
      closeOnOutsideClick={false}
    >
      {updateBidCancelResult.isSuccess ? (
        <SuccessBox
          title="Offer cancelled!"
          message="We’ve notified the carrier about this cancelation."
          action="Back to Offer list"
          onClose={handleOnSucced}
        />
      ) : (
        <>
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
              onClick={() => updateBidCancel({ id })}
              isLoading={updateBidCancelResult.isLoading}
            >
              Yes
            </Button>
            <Button
              className="flex-1 rounded-xl"
              variant="error"
              styleType="outline"
              onClick={onClose}
              disabled={updateBidCancelResult.isLoading}
            >
              No
            </Button>
          </Modal.Footer>
        </>
      )}
    </Modal.Wrapper>
  );
};

const useOfferAction = () => {
  const { openModal, closeModal } = useEnigmaUI();

  const handleSuccess = (modal_name: string, fallback?: () => void) => {
    closeModal(modal_name);
    fallback?.();
  };

  const handleClose = (modal_name: string) => {
    closeModal(modal_name);
  };

  const makeAction = ({
    id,
    action,
    fallback,
  }: {
    id: string;
    action: ActionType;
    fallback?: () => void;
  }) => {
    const contentFactory: Record<ActionType, () => React.ReactElement> = {
      accept: () => (
        <AcceptOfferModal
          id={id}
          onSuccess={() => handleSuccess("accept-offer", fallback)}
          onClose={() => handleClose("accept-offer")}
        />
      ),
      reject: () => (
        <RejectOfferModal
          id={id}
          onSuccess={() => handleSuccess("reject-offer", fallback)}
          onClose={() => handleClose("reject-offer")}
        />
      ),
      cancel: () => (
        <CancelOfferModal
          id={id}
          onSuccess={() => handleSuccess("cancel-offer", fallback)}
          onClose={() => handleClose("cancel-offer")}
        />
      ),
    };

    openModal({
      id: action,
      content: contentFactory[action](),
    });
  };

  return { makeAction };
};

export default useOfferAction;
