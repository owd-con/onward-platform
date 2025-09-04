import { Button, Input } from "@/components";
import type { OrderRequest, PricingOffer } from "@/services/types";
import { memo, useState } from "react";
import FormBids from "./form.bid";
import useBiddingAction from "./modal.action";

type Props = {
  data: OrderRequest;
  reload: () => void;
  onClose: () => void;
};

const SectionMyBid = ({ data, reload, onClose }: Props) => {
  const [view, setView] = useState<"" | "update">("");
  const { makeAction } = useBiddingAction();

  const myOffer = data?.offer ?? null;
  if (!myOffer) return null;

  const isCompleted = Boolean(
    data?.is_carrier_accepted && data?.is_shipper_accepted
  );
  const needResponse = Boolean(
    data?.offer?.status === "accepted" && !data?.is_carrier_accepted
  );
  const showEditCancel = !isCompleted && !needResponse;

  if (view === "update") {
    return (
      <FormBids
        id={String(data.id)}
        data={myOffer as PricingOffer}
        cancel={() => setView("")}
        reload={reload}
      />
    );
  }

  return (
    <div className='flex flex-col'>
      <div className='p-6 flex flex-col'>
        <div className='border shadow-xs rounded-xl border-base-300 overflow-hidden p-4'>
          <div className='font-bold text-base leading-6 text-primary mb-4'>
            Your Submitted Bid
          </div>

          <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
            <Input
              value={myOffer.price}
              label='Bid Amount'
              type='currency'
              prefix='IDR'
              hint='Total price you offer for shipment'
              size='xs'
              disabled
            />
            <Input
              value={myOffer.sla}
              label='SLA'
              placeholder='e.g., 20'
              suffix='Days'
              hint='Estimated delivery time in days'
              size='xs'
              disabled
            />
            <div className='col-span-2'>
              <Input
                value={myOffer.note || "-"}
                label='Notes to Shipper'
                type='textarea'
                placeholder='Add details about your service (optional)'
                hint='Mention special conditions, terms, or additional services you provide.'
                size='xs'
                disabled
              />
            </div>
          </div>
        </div>
      </div>

      {isCompleted  && (
        <div className='flex flex-col items-center bg-base-200 border-t border-base-300 p-6 text-center'>
          <span className='badge badge-success badge-sm py-3 px-6 text-center capitalize'>
           {data?.status === 'accepted' ? 'Waiting Shipper Payment': data?.status}
          </span>
        </div>
      )}

      {needResponse && !isCompleted && (
        <div className='grid grid-cols-2 gap-6 bg-base-200 border-t border-base-300 p-6'>
          <Button
            variant='success'
            onClick={() =>
              makeAction({
                id: String(myOffer.id),
                action: "approve",
                // adapt to (e: string) => void if your hook expects it
                fallback: () => onClose(),
              })
            }
          >
            Approve Request
          </Button>

          <Button
            variant='error'
            styleType='outline'
            onClick={() =>
              makeAction({
                id: String(myOffer.id),
                action: "reject",
                fallback: () => onClose(),
              })
            }
          >
            Reject Request
          </Button>
        </div>
      )}

      {showEditCancel && (
        <div className='grid grid-cols-2 gap-6 bg-base-200 border-t border-base-300 p-6'>
          <Button
            variant='success'
            styleType='outline'
            onClick={() => setView("update")}
          >
            Update Bid
          </Button>

          <Button
            variant='error'
            styleType='outline'
            onClick={() =>
              makeAction({
                id: String(myOffer.id),
                action: "cancel",
                fallback: () => onClose(),
              })
            }
          >
            Cancel Bid
          </Button>
        </div>
      )}
    </div>
  );
};

export default memo(SectionMyBid);
