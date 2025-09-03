import type { OrderRequest, PricingOffer } from "@/services/types";

export interface TabContentProps<T = OrderRequest | PricingOffer> {
  data: T[];
  result: {
    isLoading: boolean;
    isFetching: boolean;
    isSuccess: boolean;
    isError: boolean;
  };
  onMouseEnter?: (item: T) => void;
  onClick?: (item: T) => void;
}
