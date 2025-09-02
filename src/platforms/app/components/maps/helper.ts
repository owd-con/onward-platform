import type { OrderRequest } from "@/services/types";

export type MapContentProps = {
  data: OrderRequest[] | null;
  render?: string;
  result: {
    isLoading: boolean;
    isFetching: boolean;
    isSuccess: boolean;
  };
  selectedData: OrderRequest | null;
};

export type CardOrderRequestProps = {
  data: OrderRequest;
};
