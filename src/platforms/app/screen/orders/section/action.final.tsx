import { Button, FileInput, Input, Modal } from "@/components";
import { useOrderRoute } from "@/services/order/routes/hooks";
import type { Leg } from "@/services/types";
import { usePresignedUploader } from "@/services/uploader/hooks";
import { useEffect, useMemo, useState } from "react";
import SuccessBox from "./action.succeed";
import type { ConfirmArgs, LegAction } from "./modal.action";

const FinalLegModal = ({
  orderId,
  leg,
  action,
  onClose,
  onConfirm,
}: {
  orderId: string;
  leg: Leg;
  action: Extract<LegAction, "delivered" | "disputed">;
  onClose: () => void;
  onConfirm?: (args: ConfirmArgs) => Promise<void> | void;
}) => {
  const { markDisputed, markDisputedResult } = useOrderRoute();

  const isDelivered = action === "delivered";
  const isDisputed = action === "disputed";

  // uploader (for delivered only)
  const {
    upload,
    progress,
    isUploading,
    error: uploadError,
    cancel,
  } = usePresignedUploader("delivery-proof");

  // delivered: multiple images
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [uploadedUrls, setUploadedUrls] = useState<string[]>([]);
  const [receivedBy, setReceivedBy] = useState<string>("");

  // disputed: reason
  const [reason, setReason] = useState<string>("");

  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const headerClass = isDisputed
    ? "text-error !font-bold leading-7"
    : "text-success !font-bold leading-7";
  const title = isDisputed ? "Report as Disputed" : "Confirm Delivered";

  const body = isDisputed
    ? "This will mark this stop as disputed.\nTell us the reason below."
    : "This will mark the delivery as complete at this destination.\nProvide recipient name and upload one or more photos as proof.";

  // previews
  useEffect(() => {
    if (!files.length) {
      setPreviews([]);
      return;
    }
    const urls = files.map((f) => URL.createObjectURL(f));
    setPreviews(urls);
    return () => urls.forEach((u) => URL.revokeObjectURL(u));
  }, [files]);

  const canConfirm = useMemo(() => {
    if (isDelivered) {
      // need receivedBy & at least one file (we'll upload on confirm)
      return (
        Boolean(receivedBy.trim()) &&
        (files.length > 0 || uploadedUrls.length > 0) &&
        !isUploading
      );
    }
    if (isDisputed) {
      return Boolean(reason.trim()) && !isUploading;
    }
    return !isUploading;
  }, [
    isDelivered,
    isDisputed,
    receivedBy,
    reason,
    files.length,
    uploadedUrls.length,
    isUploading,
  ]);

  const handleSelectFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const list = Array.from(e.target.files ?? []);
    if (!list.length) return;
    setUploadedUrls([]); // reset previous results
    setFiles(list);
  };

  const removeFileAt = (i: number) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== i));
    setUploadedUrls((prev) => prev.filter((_, idx) => idx !== i));
  };

  const extFromName = (name: string) => {
    const idx = name.lastIndexOf(".");
    return idx > -1 ? name.substring(idx) : "";
  };

  const uploadAllProofs = async (): Promise<string[]> => {
    const urls: string[] = [];
    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      const ext =
        extFromName(f.name) || (f.type === "image/jpeg" ? ".jpg" : "");
      const renamed = `proof-${orderId}-${leg.id}-${i + 1}${ext}`;
      const res = await upload(f, renamed);
      urls.push(res.downloadUrl);
    }
    setUploadedUrls(urls);
    return urls;
  };

  const handleConfirm = async () => {
    try {
      setSubmitting(true);

      let proofUrls: string[] | undefined = uploadedUrls;

      if (isDelivered) {
        if (!proofUrls || proofUrls.length < files.length) {
          proofUrls = await uploadAllProofs();
        }
      }

      if (onConfirm) {
        await onConfirm({
          orderId,
          legId: leg.id,
          action,
          proofUrls,
          receivedBy: isDelivered ? receivedBy.trim() : undefined,
          reason: isDisputed ? reason.trim() : undefined,
        });
      } else {
        console.log("Final leg action:", {
          orderId,
          legId: leg.id,
          action,
          proofUrls,
          receivedBy,
          reason,
        });
      }

      setSuccess(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal.Wrapper
      open
      onClose={() => (submitting || isUploading ? null : onClose())}
      closeOnOutsideClick={false}
    >
      {success ? (
        <SuccessBox
          title={title}
          message={
            isDelivered
              ? "Delivery marked as completed.\nYour proof image(s) and recipient have been saved."
              : "This stop has been marked as disputed.\nOur team will review the issue."
          }
          onClose={onClose}
        />
      ) : (
        <>
          <Modal.Header className={headerClass}>{title}</Modal.Header>
          <Modal.Body className='text-sm font-normal leading-5 space-y-3'>
            <div>
              <div className='text-xs text-base-content/70'>Stop</div>
              <div className='font-medium text-sm'>
                {leg.type}
                {leg?.area?.alias_name ? ` — ${leg.area.alias_name}` : ""}
              </div>
            </div>

            <p className='text-xs whitespace-pre-line'>{body}</p>

            {isDelivered && (
              <>
                <Input
                  label='Received by'
                  placeholder='Person who received the goods'
                  value={receivedBy}
                  onChange={(e) => setReceivedBy(e.target.value)}
                  required
                />

                <div className='space-y-2'>
                  <FileInput
                    label='Delivery photos'
                    accept='image/*'
                    multiple
                    hint={
                      isUploading ? `Uploading… ${progress}%` : "JPG/PNG/WebP"
                    }
                    onChange={handleSelectFiles}
                  />

                  {/* Preview grid */}
                  {previews.length > 0 && (
                    <div className='grid grid-cols-4 gap-2'>
                      {previews.map((src, i) => (
                        <div key={i} className='relative'>
                          <img
                            src={src}
                            className='w-24 h-24 object-cover rounded-lg border border-base-300'
                          />
                          <Button
                            size='xs'
                            variant='error'
                            styleType='outline'
                            className='absolute top-1 right-1'
                            onClick={() => removeFileAt(i)}
                          >
                            Remove
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}

                  {uploadError && (
                    <div className='text-xs text-error'>
                      {String(uploadError)}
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
              </>
            )}

            {isDisputed && (
              <Input
                label='Reason'
                placeholder='Describe the issue (e.g., recipient unavailable, address mismatch, damaged goods, etc.)'
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                required
              />
            )}
          </Modal.Body>

          <Modal.Footer className='flex-1'>
            <Button
              className='flex-1 rounded-xl'
              variant={isDisputed ? "error" : "success"}
              onClick={handleConfirm}
              isLoading={submitting || isUploading}
              disabled={!canConfirm}
            >
              {isDelivered ? "Yes, Mark Delivered" : "Yes, Mark Disputed"}
            </Button>
            <Button
              className='flex-1 rounded-xl'
              variant={isDisputed ? "error" : "success"}
              styleType='outline'
              onClick={onClose}
              disabled={submitting || isUploading}
            >
              No
            </Button>
          </Modal.Footer>
        </>
      )}
    </Modal.Wrapper>
  );
};

export default FinalLegModal;
