/* eslint-disable @typescript-eslint/no-explicit-any */
import { MessageEmpty } from "@/assets/icons";
import { Button, FileInput, Modal, useEnigmaUI } from "@/components";
import EmptySection from "@/platforms/app/components/empty";
import { usePresignedUploader } from "@/services/uploader/hooks";
import { useEffect, useMemo, useState } from "react";

// -------------------- Types --------------------

export type LegStatus = "new" | "departed" | "arrived" | "delivered" | string;

export interface Leg {
  id: string;
  order_id: string;
  type: string; // "Place of loading" | "Place of discharge" | ...
  area?: { alias_name?: string };
  actual_arrived: string;
  actual_departed: string;
  status: LegStatus;
  received_by: string;
  disputed_note: string;
}

export type LegAction = "depart" | "arrive" | "delivered" | "disputed";

// extend onConfirm to optionally receive a proof URL
type ConfirmArgs = {
  orderId: string;
  legId: string;
  action: LegAction;
  proofUrl?: string;
};

// -------------------- UI helpers --------------------

const SuccessBox = ({
  title,
  message,
  onClose,
}: {
  title: string;
  message: string;
  onClose: () => void;
}) => (
  <Modal.Body className='text-sm font-normal leading-5'>
    <EmptySection
      title=''
      action={
        <div className='text-center'>
          <h1 className='text-primary font-semibold'>{title}</h1>
          <p className='text-xs py-4 whitespace-pre-line'>{message}</p>
          <Button variant='success' size='xs' onClick={onClose}>
            Close
          </Button>
        </div>
      }
      icon={<MessageEmpty className='w-34 h-34 opacity-40' />}
    />
  </Modal.Body>
);

// -------------------- Modal --------------------

const LegActionModal = ({
  orderId,
  leg,
  action,
  onClose,
  onConfirm,
}: {
  orderId: string;
  leg: Leg;
  action: LegAction;
  onClose: () => void;
  onConfirm?: (args: ConfirmArgs) => Promise<void> | void;
}) => {
  const isDelivered = action === "delivered";
  const isDisputed = action === "disputed";

  // uploader for delivered proof images
  const {
    upload,
    progress,
    isUploading,
    error: uploadError,
    cancel,
  } = usePresignedUploader("delivery-proof");

  // local file state
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [proofUrl, setProofUrl] = useState<string | undefined>(undefined);
  const [didConfirm, setDidConfirm] = useState(false);

  // simple success state — you can wire this to your real mutation result if needed
  const [success, setSuccess] = useState(false);

  const titleMap: Record<LegAction, string> = {
    depart: "Confirm Departure",
    arrive: "Confirm Arrival",
    delivered: "Confirm Delivered",
    disputed: "Report as Disputed",
  };

  const bodyMap: Record<LegAction, string> = {
    depart:
      "This will confirm that the vehicle has left the loading point.\nOnly continue if the shipment has actually departed.",
    arrive:
      "This will confirm that the vehicle has reached its destination.\nOnly continue if the shipment has actually arrived.",
    delivered:
      "This will mark the delivery as complete at this destination.\nUpload a delivery photo as proof and continue.",
    disputed:
      "This will mark this stop as disputed.\nOnly continue if there is an issue with delivery.",
  };

  const headerClass = isDisputed
    ? "text-error !font-bold leading-7"
    : isDelivered
    ? "text-success !font-bold leading-7"
    : action === "depart"
    ? "text-primary !font-bold leading-7"
    : "text-success !font-bold leading-7";

  // preview cleanup
  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  // derive button disabled state
  const canConfirm = useMemo(() => {
    if (isDelivered) {
      // need a successful uploaded proof
      return Boolean(proofUrl) && !isUploading;
    }
    // others: can confirm immediately
    return !isUploading;
  }, [isDelivered, proofUrl, isUploading]);

  const handleSelectFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] || null;
    setFile(f);
    setProofUrl(undefined); // reset previous result
  };

  const extFromName = (name: string) => {
    const idx = name.lastIndexOf(".");
    return idx > -1 ? name.substring(idx) : "";
  };

  const uploadIfNeeded = async () => {
    if (!isDelivered) return undefined;
    if (!file) throw new Error("Please select an image first.");

    // optional: rename uploaded file to a deterministic name
    const ext =
      extFromName(file.name) || (file.type === "image/jpeg" ? ".jpg" : "");
    const renamed = `proof-${orderId}-${leg.id}${ext}`;

    const res = await upload(file, renamed);
    setProofUrl(res.downloadUrl);
    return res.downloadUrl;
  };

  const handleConfirm = async () => {
    try {
      setDidConfirm(true);

      let url: string | undefined = proofUrl;
      if (isDelivered && !url) {
        url = await uploadIfNeeded();
      }

      if (onConfirm) {
        await onConfirm({ orderId, legId: leg.id, action, proofUrl: url });
      } else {
        // fallback log if no handler hooked up
        // eslint-disable-next-line no-console
        console.log("Leg action confirmed:", {
          orderId,
          legId: leg.id,
          action,
          proofUrl: url,
          leg,
        });
      }

      setSuccess(true);
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("Confirm failed:", err);
    } finally {
      setDidConfirm(false);
    }
  };

  return (
    <Modal.Wrapper
      open
      onClose={() => (didConfirm || isUploading ? null : onClose())}
      closeOnOutsideClick={false}
    >
      {success ? (
        <SuccessBox
          title={titleMap[action]}
          message={
            action === "depart"
              ? "Departure recorded.\nYou can proceed to mark arrival at the next stop."
              : action === "arrive"
              ? "Arrival recorded.\nProceed to the next action if applicable."
              : action === "delivered"
              ? "Delivery marked as completed.\nYour proof image has been saved."
              : "This stop has been marked as disputed.\nOur team will review the issue."
          }
          onClose={onClose}
        />
      ) : (
        <>
          <Modal.Header className={headerClass}>
            {titleMap[action]}
          </Modal.Header>

          <Modal.Body className='text-sm font-normal leading-5 space-y-3'>
            {/* Leg info */}
            <div>
              <div className='text-xs text-base-content/70'>Stop</div>
              <div className='font-medium text-sm'>
                {leg.type}
                {leg?.area?.alias_name ? ` — ${leg.area.alias_name}` : ""}
              </div>
            </div>

            {/* Instruction */}
            <p className='text-xs whitespace-pre-line'>{bodyMap[action]}</p>

            {/* Proof uploader for delivered */}
            {isDelivered && (
              <div className='space-y-2'>
                <FileInput
                  label='Delivery photo'
                  accept='image/*'
                  hint={
                    isUploading
                      ? `Uploading… ${progress}%`
                      : "JPG/PNG/WebP, max a few MB"
                  }
                  onChange={handleSelectFile}
                />
                {preview && (
                  <img
                    src={preview}
                    alt='Preview'
                    className='w-32 h-32 object-cover rounded-lg border border-base-300'
                  />
                )}
                {uploadError && (
                  <div className='text-xs text-error'>
                    {String(uploadError)}
                  </div>
                )}
                {proofUrl && (
                  <div className='text-[10px] text-success'>
                    Proof uploaded ✓
                  </div>
                )}
                {isUploading && (
                  <Button
                    size='xs'
                    variant='warning'
                    styleType='outline'
                    onClick={() => cancel()}
                  >
                    Cancel upload
                  </Button>
                )}
              </div>
            )}
          </Modal.Body>

          <Modal.Footer className='flex-1'>
            <Button
              className='flex-1 rounded-xl'
              variant={isDisputed ? "error" : "primary"}
              onClick={handleConfirm}
              isLoading={didConfirm || isUploading}
              disabled={!canConfirm}
            >
              {action === "depart" && "Yes, Depart"}
              {action === "arrive" && "Yes, Arrive"}
              {action === "delivered" && "Yes, Mark Delivered"}
              {action === "disputed" && "Yes, Mark Disputed"}
            </Button>

            <Button
              className='flex-1 rounded-xl'
              variant={isDisputed ? "error" : "primary"}
              styleType='outline'
              onClick={onClose}
              disabled={didConfirm || isUploading}
            >
              No
            </Button>
          </Modal.Footer>
        </>
      )}
    </Modal.Wrapper>
  );
};

// -------------------- Hook --------------------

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
    const modalId = "leg_action_modal";
    openModal({
      id: modalId,
      content: (
        <LegActionModal
          orderId={orderId}
          leg={leg}
          action={action}
          onClose={() => handleClose(modalId, fallback)}
          onConfirm={onConfirm}
        />
      ),
    });
  };

  return { makeLegAction };
};

export default useLegAction;
