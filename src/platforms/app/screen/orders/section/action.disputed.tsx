/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button, FileInput, Input, Modal } from "@/components";
import { useOrderRoute } from "@/services/order/routes/hooks";
import type { Leg } from "@/services/types";
import { usePresignedUploader } from "@/services/uploader/hooks";
import { useEffect, useMemo, useRef, useState } from "react";
import SuccessBox from "./action.succeed";
import type { ConfirmArgs } from "./modal.action";

const DisputedLegModal = ({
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
  const { markDisputed, markDisputedResult } = useOrderRoute();
  const {
    upload,
    progress,
    isUploading,
    error: uploadError,
    cancel,
  } = usePresignedUploader("dispute");

  const [reason, setReason] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [uploadedUrls, setUploadedUrls] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // previews
  useEffect(() => {
    const urls = files.map((f) => URL.createObjectURL(f));
    setPreviews(urls);
    return () => urls.forEach((u) => URL.revokeObjectURL(u));
  }, [files]);

  const canConfirm = useMemo(() => {
    return reason.trim().length > 0 && !isUploading && !submitting;
  }, [reason, isUploading, submitting]);

  const clickAddPhoto = () => fileInputRef.current?.click();

  const onPickFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const list = Array.from(e.target.files ?? []);
    if (!list.length) return;
    setFiles((prev) => [...prev, ...list]);
  };

  const removeAt = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
    setUploadedUrls((prev) => prev.filter((_, i) => i !== idx)); // best-effort sync
  };

  const extFromName = (name: string) => {
    const i = name.lastIndexOf(".");
    return i > -1 ? name.slice(i) : "";
  };

  const uploadAllIfAny = async (): Promise<string[]> => {
    if (!files.length) return [];
    const urls: string[] = [];
    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      const ext =
        extFromName(f.name) || (f.type === "image/jpeg" ? ".jpg" : "");
      const renamed = `dispute-${orderId}-${leg.id}-${i + 1}${ext}`;
      const res = await upload(f, renamed);
      urls.push(res.downloadUrl);
    }
    setUploadedUrls(urls);
    return urls;
  };

  const handleConfirm = async () => {
    try {
      setSubmitting(true);
      const images = await uploadAllIfAny();

      await markDisputed({
        id: leg.id,
        payload: {
          disputed_note: reason.trim(),
          images,
        },
      });

      await onConfirm?.({
        orderId,
        legId: leg.id,
        action: "disputed",
        reason: reason.trim(),
        proofUrls: images,
      });
    } catch (err) {
      if (import.meta.env.DEV) console.error("Dispute action failed:", err);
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
      {markDisputedResult.isSuccess ? (
        <SuccessBox
          title='Reported as Disputed'
          message={
            "This stop has been marked as disputed.\nOur team will review the issue."
          }
          onClose={onClose}
        />
      ) : (
        <>
          <Modal.Header className='text-error !font-bold leading-7'>
            Report as Disputed
          </Modal.Header>

          <Modal.Body className='text-sm font-normal leading-5 space-y-3'>
            <div className='font-medium text-xs'>
              {leg.type} <br />
              {leg?.area?.alias_name ? `${leg.area.alias_name}` : ""}
            </div>

            <p className='text-xs whitespace-pre-line'>
              This will mark this stop as <strong>disputed</strong>.{"\n"}Please
              provide a reason and optionally attach supporting photo(s).
            </p>

            <Input
              label='Reason'
              placeholder='Describe the issue (e.g., recipient unavailable, address mismatch, damaged goods, etc.)'
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
              className='border-error/20 focus:border-error/40'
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

            {/* (optional) file input line — you can keep hidden if you prefer the + only */}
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
                variant='error'
                styleType='soft' // << color error soft
                size='sm'
                onClick={clickAddPhoto}
                aria-label='Add photo'
                title='Add photo'
                className='w-24 h-24 text-xl'
              >
                +
              </Button>

              {previews.map((src, i) => (
                <div key={i} className='relative'>
                  <img
                    src={src}
                    alt={`Evidence ${i + 1}`}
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
              variant='error'
              onClick={handleConfirm}
              isLoading={
                submitting || isUploading || markDisputedResult.isLoading
              }
              disabled={!canConfirm}
            >
              Yes, Mark Disputed
            </Button>
            <Button
              className='flex-1 rounded-xl'
              variant='error'
              styleType='outline'
              onClick={onClose}
              disabled={
                submitting || isUploading || markDisputedResult.isLoading
              }
            >
              No
            </Button>
          </Modal.Footer>

          {/* (Optional) error box */}
          {markDisputedResult.isError && (
            <div className='px-4 pb-3'>
              <div className='text-xs text-error/90 bg-error/5 border border-error/20 rounded-lg p-2'>
                Failed to submit dispute. Please try again.
              </div>
            </div>
          )}
        </>
      )}
    </Modal.Wrapper>
  );
};

export default DisputedLegModal;
