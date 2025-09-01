import type { OrderRequest } from "@/services/types";

export interface TabContentProps {
  data: OrderRequest[] | [];
  result: {
    isLoading: boolean;
    isFetching: boolean;
    isSuccess: boolean;
  };
  onMouseEnter: (item: OrderRequest) => void;
}

export type MapContentProps = {
  data: OrderRequest[];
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
