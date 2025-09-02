import { Button, Input } from "@/components";
import { useOrderBid } from "@/services/order/bid/hooks";
import type { RootState } from "@/services/store";
import type { PricingOffer } from "@/services/types";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const FormBids = ({
  id,
  data,
  cancel,
  reload,
}: {
  id: string;
  data?: PricingOffer;
  cancel?: () => void;
  reload?: () => void;
}) => {
  const FormState = useSelector((state: RootState) => state.form);

  const {
    createOrderRequestBid,
    createOrderRequestBidResult,
    updateBid,
    updateBidResult,
  } = useOrderBid();

  const [price, setPrice] = useState<string>(data?.price?.toString() || "");
  const [sla, setSLA] = useState<string>(data?.sla?.toString() || "");
  const [note, setNote] = useState<string>(data?.note || "");

  const handleSubmit = () => {
    const payload = {
      price: Number(price),
      sla: Number(sla),
      note,
    };

    if (data) {
      updateBid({ id: data?.id as string, payload });
    } else {
      createOrderRequestBid({ id, payload });
    }
  };

  useEffect(() => {
    if (createOrderRequestBidResult.isSuccess) {
      setPrice("");
      setSLA("");
      setNote("");
      reload?.();
    }
  }, [createOrderRequestBidResult]);

  useEffect(() => {
    if (updateBidResult.isSuccess) {
      reload?.();
    }
  }, [updateBidResult]);

  return (
    <div className="p-6 flex flex-col gap-4 bg-base-200 shadow-[0_-4px_6px_rgba(0,0,0,0.1)]">
      <div className="font-bold text-base leading-6 text-primary">
        Your Offer Form
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          label="Bid Amount"
          type="currency"
          prefix="IDR"
          placeholder="e.g., 1500000"
          hint="Total price you offer for shipment"
          error={FormState.errors?.price as string}
        />
        <Input
          value={sla}
          onChange={(e) => setSLA(e.target.value)}
          label="SLA"
          placeholder="e.g., 20"
          suffix="Days"
          hint="Estimated delivery time in days"
          error={FormState.errors?.sla as string}
        />
        <div className="col-span-2">
          <Input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            label="Notes to Shipper"
            type="textarea"
            placeholder="Add details about your service (optional)"
            hint="Mention special conditions, terms, or additional services you provide."
            error={FormState.errors?.note as string}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {!data ? (
          <div></div>
        ) : (
          <Button
            variant="primary"
            styleType="outline"
            onClick={cancel}
            isLoading={createOrderRequestBidResult.isLoading}
          >
            Back
          </Button>
        )}
        <Button
          variant="primary"
          onClick={handleSubmit}
          isLoading={createOrderRequestBidResult.isLoading}
        >
          Submit
        </Button>
      </div>
    </div>
  );
};

export default FormBids;
