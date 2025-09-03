/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button, FileInput, Input, Modal } from "@/components";
import { useOrderRoute } from "@/services/order/routes/hooks";
import type { Leg } from "@/services/types";
import { usePresignedUploader } from "@/services/uploader/hooks";
import { useEffect, useMemo, useRef, useState } from "react";
import SuccessBox from "./action.succeed";
import type { ConfirmArgs } from "./modal.action";

const DeliveredLegModal = ({
  orderId,
  leg,
  onClose,
  onConfirm,
}: {
  orderId: string;
  leg: Leg;
  onClose: () => void;
  onConfirm?: (args: ConfirmArgs) => Promise<void> | void;
}) => {
  const { markDelivered, markDeliveredResult } = useOrderRoute();
  // uploader (single instance; we’ll upload sequentially)
  const {
    upload,
    progress,
    isUploading,
    error: uploadError,
    cancel,
  } = usePresignedUploader("pod");

  const [receivedBy, setReceivedBy] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [uploadedUrls, setUploadedUrls] = useState<string[]>([]);
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Build/revoke previews
  useEffect(() => {
    const urls = files.map((f) => URL.createObjectURL(f));
    setPreviews(urls);
    return () => urls.forEach((u) => URL.revokeObjectURL(u));
  }, [files]);

  const canConfirm = useMemo(() => {
    return (
      Boolean(receivedBy.trim()) &&
      (files.length > 0 || uploadedUrls.length > 0) &&
      !isUploading &&
      !submitting
    );
  }, [receivedBy, files.length, uploadedUrls.length, isUploading, submitting]);

  const clickAddPhoto = () => fileInputRef.current?.click();

  const onPickFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const list = Array.from(e.target.files ?? []);
    if (!list.length) return;
    // append to existing
    setFiles((prev) => [...prev, ...list]);
  };

  const removeAt = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
    setUploadedUrls((prev) => prev.filter((_, i) => i !== idx)); // best-effort keep in sync
  };

  const extFromName = (name: string) => {
    const i = name.lastIndexOf(".");
    return i > -1 ? name.slice(i) : "";
  };

  const uploadAll = async (): Promise<string[]> => {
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
      const proofUrls = await uploadAll(); // uploads sequentially

      markDelivered({
        id: leg?.id,
        payload: {
          received_by: receivedBy,
          images: proofUrls,
        },
      });

      await onConfirm?.({
        orderId,
        legId: leg.id,
        action: "delivered",
        proofUrls,
        receivedBy: receivedBy.trim(),
      });

      setSuccess(true);
    } catch (err) {
      if (import.meta.env.DEV) console.error("Delivered action failed:", err);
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
      {markDeliveredResult.isSuccess ? (
        <SuccessBox
          title='Confirm Delivered'
          message={
            "Delivery marked as completed.\nYour proof image(s) and recipient have been saved."
          }
          onClose={onClose}
        />
      ) : (
        <>
          <Modal.Header className='text-success !font-bold leading-7'>
            Confirm Delivered
          </Modal.Header>

          <Modal.Body className='text-sm font-normal leading-5 space-y-3'>
            <div className='font-medium text-sm'>
              {leg.type} <br />
              {leg?.area?.alias_name ? `${leg.area.alias_name}` : ""}
            </div>

            <p className='text-xs whitespace-pre-line'>
              This will mark the delivery as complete at this destination.
              {"\n"}Provide the recipient name and upload one or more delivery
              photos as proof.
            </p>

            <Input
              label='Received by'
              placeholder='Person who received the goods'
              value={receivedBy}
              onChange={(e) => setReceivedBy(e.target.value)}
              required
            />

            {/* Hidden input for the + button */}
            <input
              ref={fileInputRef}
              type='file'
              accept='image/*'
              multiple
              className='hidden'
              onChange={onPickFiles}
            />

            {/* Action row: FileInput OR ‘+ Add photo’ button */}
            <div className='flex items-center gap-2 hidden'>
              <FileInput
                label='Add photos'
                accept='image/*'
                multiple
                hint={isUploading ? `Uploading… ${progress}%` : "JPG/PNG/WebP"}
                onChange={onPickFiles}
              />
            </div>

            <div className='grid grid-cols-4 gap-4'>
              <Button
                variant='primary'
                size='sm'
                styleType='soft'
                onClick={clickAddPhoto}
                aria-label='Add another photo'
                title='Add another photo'
                className='w-24 h-24 text-xl'
              >
                +
              </Button>

              {/* Preview grid */}
              {previews.length > 0 && (
                <>
                  {previews.map((src, i) => (
                    <div key={i} className='relative'>
                      <img
                        src={src}
                        alt={`Proof ${i + 1}`}
                        className='w-24 h-24 object-cover rounded-lg border border-base-300'
                      />
                      <Button
                        size='xs'
                        variant='error'
                        shape='circle'
                        className='absolute top-1 right-5'
                        onClick={() => removeAt(i)}
                      >
                        x
                      </Button>
                    </div>
                  ))}
                </>
              )}
            </div>

            {uploadError && (
              <div className='text-xs text-error'>{String(uploadError)}</div>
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
          </Modal.Body>

          <Modal.Footer className='flex-1'>
            <Button
              className='flex-1 rounded-xl'
              variant='success'
              onClick={handleConfirm}
              isLoading={submitting || isUploading}
              disabled={!canConfirm}
            >
              Yes, Mark Delivered
            </Button>
            <Button
              className='flex-1 rounded-xl'
              variant='success'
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

export default DeliveredLegModal;
