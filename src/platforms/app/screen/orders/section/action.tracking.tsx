import { Button, Modal } from "@/components";
import { useOrder } from "@/services/order/hooks";
import { dateFormat } from "@/utils/common";
import { useEffect, useMemo } from "react";
import PodImages from "./pod";

type TrackingLog = {
  id: string;
  order_id: string;
  route_id: string;
  code: string;
  ref_code: string;
  lat: number;
  long: number;
  action:
    | "created"
    | "departed"
    | "arrived"
    | "delivered"
    | "disputed"
    | string;
  message: string;
  recorded_at: string; // ISO
};

const actionStyle = (action: string) => {
  switch (action) {
    case "created":
      return {
        dot: "bg-info",
        line: "border-info/30",
        text: "text-info",
      };
    case "departed":
      return {
        dot: "bg-primary",
        line: "border-primary/30",
        text: "text-primary",
      };
    case "arrived":
      return {
        dot: "bg-success",
        line: "border-success/30",
        text: "text-success",
      };
    case "delivered":
      return {
        dot: "bg-success",
        line: "border-success/30",
        text: "text-success",
      };
    case "disputed":
      return {
        dot: "bg-error",
        line: "border-error/30",
        text: "text-error",
      };
    default:
      return {
        dot: "bg-base-300",
        line: "border-base-300",
        text: "text-base-content/70",
      };
  }
};

const TrackingModal = ({
  orderId,
  onClose,
}: {
  orderId: string;
  onClose: () => void;
}) => {
  const { getOrderTracking, getOrderTrackingResult } = useOrder();

  useEffect(() => {
    getOrderTracking({ order_id: orderId });
  }, [orderId]);

  const items = useMemo<TrackingLog[]>(() => {
    const raw = (getOrderTrackingResult?.data?.data as TrackingLog[]) ?? [];
    // sort oldest → newest (change to .reverse() for newest first)
    return [...raw].sort(
      (a, b) =>
        new Date(a.recorded_at).getTime() - new Date(b.recorded_at).getTime()
    );
  }, [getOrderTrackingResult?.data]);

  const isLoading =
    getOrderTrackingResult.isLoading || getOrderTrackingResult.isFetching;
  const isError = getOrderTrackingResult.isError;
  const errorMsg =
    (getOrderTrackingResult.error as any)?.data?.message ||
    (getOrderTrackingResult.error as any)?.message ||
    "Failed to load tracking.";

  return (
    <Modal.Wrapper open onClose={onClose} closeOnOutsideClick={false}>
      <Modal.Header className='font-bold'>Order Tracking</Modal.Header>

      <Modal.Body className='text-sm leading-5'>
        {isLoading && (
          <div className='flex items-center justify-center py-8'>
            {/* <Spinner size='sm' /> */}
            <span className='ms-2 text-base-content/70'>Loading timeline…</span>
          </div>
        )}

        {isError && (
          <div className='bg-error/5 border border-error/20 text-error rounded-lg p-3 text-xs'>
            {errorMsg}
          </div>
        )}

        {!isLoading && !isError && items.length === 0 && (
          <div className='text-center text-xs text-base-content/60 py-8'>
            No tracking events yet.
          </div>
        )}

        {!isLoading && !isError && items.length > 0 && (
          <>
            <PodImages orderId={orderId} />

            <div className='max-h-[30vh] overflow-auto pe-2 pt-5'>
              <ul className='relative'>
                {items.map((it, idx) => {
                  const style = actionStyle(it.action);
                  const last = idx === items.length - 1;
                  return (
                    <li key={it.id} className='relative pl-8 pb-5 text-xs'>
                      {/* vertical line */}
                      {!last && (
                        <span
                          className={`absolute left-3 top-5 bottom-0 border-l ${style.line}`}
                          aria-hidden
                        />
                      )}

                      {/* dot */}
                      <span
                        className={`absolute left-2 top-1.5 h-3 w-3 rounded-full ${style.dot}`}
                        aria-hidden
                      />

                      {/* content */}
                      <div className='grid grid-cols-5'>
                        <div className='col-span-4'>
                          <span
                            className={`font-semibold ${style.text} capitalize`}
                          >
                            {it.action}
                          </span>
                          <p className='text-base-content/60'>{it.message}</p>
                        </div>
                        <div className='col-span-1 text-base-content/60 text-right text-[11px]'>
                          {dateFormat(it.recorded_at)}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </>
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button
          className='flex-1 rounded-xl max-w-50'
          variant='success'
          styleType='outline'
          onClick={onClose}
        >
          Close
        </Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default TrackingModal;
