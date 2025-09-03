import type { OrderRequest, PricingOffer } from "@/services/types";
import type { ReactNode } from "react";

export type FooterRenderCtx = {
  data: OrderRequest | PricingOffer;
  asShipper?: boolean;
  onConfirm?: () => void;
};

export type FooterAction = ((ctx: FooterRenderCtx) => ReactNode) | ReactNode;

export type MapContentProps = {
  data: OrderRequest[] | PricingOffer[] | null;
  render?: string;
  result: {
    isLoading: boolean;
    isFetching: boolean;
    isSuccess: boolean;
  };
  selectedData: OrderRequest | PricingOffer | null;
  footer?: FooterAction;
};

export type CardOrderRequestProps = {
  data: OrderRequest | PricingOffer;
  footer?: FooterAction;
};
