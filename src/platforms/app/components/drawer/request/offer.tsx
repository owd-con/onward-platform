import { type FC, useEffect, useRef } from "react";

import { dateFormat } from "@/utils/common";
import { useOrderRequest } from "@/services/order/request/hooks";

type Props = {
  id: string;
};

const RequestOffer: FC<Props> = ({ id }) => {
  const { showOrderRequestOffer, showOrderRequestOfferResult } =
    useOrderRequest();
  const lastFetchedId = useRef<string | null>(null);

  useEffect(() => {
    if (id && lastFetchedId.current !== id) {
      showOrderRequestOffer({ id });
      lastFetchedId.current = id;
    }
  }, [id]);

  const { isLoading, isError, data } = showOrderRequestOfferResult;

  return (
    <div className="px-6 space-y-6">
      {isLoading && (
        <div className="text-xs text-base-content/60">Loading offers...</div>
      )}

      {!isLoading && !data?.data && (
        <div className="text-info text-xs border border-info bg-info/10 px-4 py-3 rounded">
          No offer submitted yet
        </div>
      )}

      {!isLoading && !isError && data?.data?.length > 0 && (
        <RequestOffersList offers={data.data} />
      )}
    </div>
  );
};

interface OfferItem {
  id: string;
  price: number;
  sla: number;
  note: string;
  created_by: string;
  created_at: string;
  company: {
    name: string;
    brand: string;
    entities: string;
    owner_user: {
      display_name: string;
    };
  };
  request: {
    service: {
      mode: string;
      name: string;
      alias_name: string;
    };
    associated_services?: {
      is_insurance?: boolean;
      is_inspection_services?: boolean;
    };
  };
}

export const RequestOffersList = ({ offers }: { offers: OfferItem[] }) => {
  if (!offers?.length) {
    return (
      <div className="text-sm text-neutral-500">No offers submitted yet.</div>
    );
  }

  return (
    <div className="space-y-4">
      {offers.map((offer) => (
        <div
          key={offer.id}
          className="border border-base-300 rounded-xl p-4 shadow-sm bg-white flex flex-col gap-2"
        >
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <div className="text-base font-semibold">
                {offer.company.brand} ({offer.company.entities})
              </div>
              <div className="text-sm text-neutral-500">
                {offer.company.name}
              </div>
            </div>
            <div className="text-right">
              <div className="text-primary font-bold text-lg">
                Rp{offer.price.toLocaleString("id-ID")}
              </div>
              <div className="text-sm text-neutral-500">
                SLA {offer.sla} hari
              </div>
            </div>
          </div>

          {/* Optional Note */}
          {offer.note && (
            <div className="text-sm italic text-neutral-600 mt-2">
              “{offer.note}”
            </div>
          )}

          {/* Footer */}
          <div className="flex justify-between items-center text-xs text-neutral-500 mt-2">
            <div>
              Submitted by: <strong>{offer.created_by}</strong>
            </div>
            <div>{dateFormat(offer.created_at)}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RequestOffer;
