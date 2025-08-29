import type { OrderRequest } from "@/services/types";

export interface TabContentProps {
  data: OrderRequest[] | [];
  result: {
    isFetching: boolean;
    isSuccess: boolean;
  };
}
