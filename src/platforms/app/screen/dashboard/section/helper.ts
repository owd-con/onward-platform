import type { OrderRequest } from "@/services/types";

export interface TabContentProps {
  data: OrderRequest[] | [];
  result: {
    isLoading: boolean;
    isFetching: boolean;
    isSuccess: boolean;
    isError: boolean;
  };
  onMouseEnter?: (item: OrderRequest) => void;
  onClick?: (item: OrderRequest) => void;
}

