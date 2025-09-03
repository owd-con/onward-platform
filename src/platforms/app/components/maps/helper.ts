import type { OrderRequest, PricingOffer } from "@/services/types";

export type MapContentProps = {
  data: OrderRequest[] | PricingOffer[] | null;
  render?: string;
  result: {
    isLoading: boolean;
    isFetching: boolean;
    isSuccess: boolean;
  };
  selectedData: OrderRequest | PricingOffer | null;
};

export type CardOrderRequestProps = {
  data: OrderRequest | PricingOffer;
};
