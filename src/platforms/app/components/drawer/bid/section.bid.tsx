import { Button, Input } from "@/components";
import type { OrderRequest, PricingOffer } from "@/services/types";
import { useState } from "react";
import FormBids from "./form.bid";
import useBiddingAction from "./modal.action";

const SectionMyBid = ({
  data,
  reload,
}: {
  data: OrderRequest;
  reload: () => void;
}) => {
  const [view, setView] = useState<string>("");
  const { makeAction } = useBiddingAction();

  const my_offer = data?.offer || null;
  if (!my_offer) return;

  const needResponse =
    data?.offer?.status === "accepted" && !data?.is_carrier_accepted;

  return view === "" ? (
    <div className='flex flex-col'>
      <div className='p-6 flex flex-col'>
        <div className='border shadow-xs rounded-xl border-base-300 overflow-hidden p-4'>
          <div className='font-bold text-base leading-6 text-primary mb-4'>
            Your Submitted Bid
          </div>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
            <Input
              value={my_offer?.price}
              label='Bid Amount'
              type='currency'
              prefix='IDR'
              hint='Total price you offer for shipment'
              size='xs'
              disabled
            />
            <Input
              value={my_offer?.sla}
              label='SLA'
              placeholder='e.g., 20'
              suffix='Days'
              hint='Estimated delivery time in days'
              size='xs'
              disabled
            />
            <div className='col-span-2'>
              <Input
                value={my_offer?.note || "-"}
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
      {!needResponse && (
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
            onClick={() => makeAction({ id: my_offer?.id, action: "cancel" })}
          >
            Cancel Bid
          </Button>
        </div>
      )}
      {needResponse && (
        <div className='grid grid-cols-2 gap-6 bg-base-200 border-t border-base-300 p-6'>
          <Button
            variant='success'
            onClick={() => makeAction({ id: my_offer?.id, action: "approve" })}
          >
            Approve Request
          </Button>
          <Button
            variant='error'
            styleType='outline'
            onClick={() => makeAction({ id: my_offer?.id, action: "reject" })}
          >
            Reject Request
          </Button>
        </div>
      )}
    </div>
  ) : (
    <FormBids
      id={data.id as string}
      data={data?.offer as PricingOffer}
      cancel={() => setView("")}
      reload={() => reload?.()}
    />
  );
};

export default SectionMyBid;
