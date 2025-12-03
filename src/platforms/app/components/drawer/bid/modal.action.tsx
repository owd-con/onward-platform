/* eslint-disable react-refresh/only-export-components */
import { MessageEmpty } from "@/assets/icons";
import { Button, Modal, useEnigmaUI } from "@/components";
import { useOrderBid } from "@/services/order/bid/hooks";
import { setFallback } from "@/services/utils/slice";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import EmptySection from "../../empty";

type ActionType = "cancel" | "approve" | "reject";

const SuccessBox = ({
  title,
  message,
  onClose,
}: {
  title: string;
  message: string;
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
              Go to back to bids
            </Button>
          </div>
        }
        icon={<MessageEmpty className="w-34 h-34 opacity-40" />}
      />
    </Modal.Body>
  </>
);

/** Owns the removeBid mutation so it re-renders on success */
const CancelBidModal = ({
  id,
  onClose,
}: {
  id: string;
  onClose: () => void;
}) => {
  const { removeBid, removeBidResult } = useOrderBid();
  const dispatch = useDispatch();

  const handleOnSucced = () => {
    dispatch(setFallback("submitted"));
    onClose();
  };

  useEffect(() => {
    dispatch(setFallback(""));
  }, []);

  return (
    <Modal.Wrapper
      open
      onClose={() => (removeBidResult.isLoading ? null : onClose())}
      closeOnOutsideClick={false}
    >
      {removeBidResult.isSuccess ? (
        <SuccessBox
          title="Bid canceled"
          message="Your bid offer has been cancelled"
          onClose={handleOnSucced}
        />
      ) : (
        <>
          <Modal.Header className="text-red-900 !font-bold leading-7">
            Cancel this bid offer?
          </Modal.Header>
          <Modal.Body className="text-sm font-normal leading-5">
            Once you cancel this bid offer, the shipper cannot see and choose
            your previous offer.
          </Modal.Body>
          <Modal.Footer className="flex-1">
            <Button
              className="flex-1 rounded-xl"
              variant="error"
              onClick={() => removeBid({ id })}
              isLoading={removeBidResult.isLoading}
            >
              Yes
            </Button>
            <Button
              className="flex-1 rounded-xl"
              variant="error"
              styleType="outline"
              onClick={onClose}
              disabled={removeBidResult.isLoading}
            >
              No
            </Button>
          </Modal.Footer>
        </>
      )}
    </Modal.Wrapper>
  );
};

/** Approve/Reject share the same response mutation; success view toggles after success */
const ResponseModal = ({
  id,
  variant, // "approve" | "reject"
  onClose,
}: {
  id: string;
  variant: "approve" | "reject";
  onClose: () => void;
}) => {
  const dispatch = useDispatch();

  const { updateBidResponse, updateBidResponseResult } = useOrderBid();
  const isApprove = variant === "approve";
  const title = isApprove ? "Approve this request?" : "Reject this request?";
  const successTitle = isApprove
    ? "You've approved the request"
    : "You've rejected the request";
  const successMessage = isApprove
    ? `The request is waiting for shipper’s payment. \nYou’ll see it in Orders as soon as payment is made.`
    : "We will notify the shipper that you've cancelled this request.";
  const status = isApprove ? "accepted" : "rejected";
  const headerClass = isApprove
    ? "text-primary !font-bold leading-7"
    : "text-red-900 !font-bold leading-7";

  const handleOnSucced = () => {
    dispatch(setFallback("completed"));
    onClose();
  };

  useEffect(() => {
    dispatch(setFallback(""));
  }, []);

  return (
    <Modal.Wrapper
      open
      onClose={() => (updateBidResponseResult.isLoading ? null : onClose())}
      closeOnOutsideClick={false}
    >
      {updateBidResponseResult.isSuccess ? (
        <SuccessBox
          title={successTitle}
          message={successMessage}
          onClose={handleOnSucced}
        />
      ) : (
        <>
          <Modal.Header className={headerClass}>{title}</Modal.Header>
          <Modal.Body className="text-sm font-normal leading-5">
            {isApprove ? (
              <>
                After your approval, the shipper will pay first, then it will
                show up as an active order in your <strong>Orders Menu</strong>.
              </>
            ) : (
              <>
                Once you reject this request, the request will disappear from
                your
                <strong> Winning List</strong>.
              </>
            )}
          </Modal.Body>
          <Modal.Footer className="flex-1">
            <Button
              className="flex-1 rounded-xl"
              variant={isApprove ? "success" : "error"}
              onClick={() => updateBidResponse({ id, payload: { status } })}
              isLoading={updateBidResponseResult.isLoading}
            >
              Yes
            </Button>
            <Button
              className="flex-1 rounded-xl"
              variant={isApprove ? "success" : "error"}
              styleType="outline"
              onClick={onClose}
              disabled={updateBidResponseResult.isLoading}
            >
              No
            </Button>
          </Modal.Footer>
        </>
      )}
    </Modal.Wrapper>
  );
};

const useBiddingAction = () => {
  const { openModal, closeModal } = useEnigmaUI();

  const handleClose = (modal_name: string, fallback?: () => void) => {
    closeModal(modal_name);
    fallback?.();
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
      cancel: () => (
        <CancelBidModal
          id={id}
          onClose={() => handleClose("cancel_modal", fallback)}
        />
      ),
      approve: () => (
        <ResponseModal
          id={id}
          variant="approve"
          onClose={() => handleClose("response_modal", fallback)}
        />
      ),
      reject: () => (
        <ResponseModal
          id={id}
          variant="reject"
          onClose={() => handleClose("response_modal", fallback)}
        />
      ),
    };

    const modalId = action === "cancel" ? "cancel_modal" : "response_modal";

    openModal({
      id: modalId,
      content: contentFactory[action](),
    });
  };

  return { makeAction };
};

export default useBiddingAction;
