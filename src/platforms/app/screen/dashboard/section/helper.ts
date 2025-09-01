import type { OrderRequest } from "@/services/types";

export interface TabContentProps {
  data: OrderRequest[] | [];
  result: {
    isLoading: boolean;
    isFetching: boolean;
    isSuccess: boolean;
  };
}
