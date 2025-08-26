import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import { useLazyGetPricingQuery } from "./api";

export const usePricing = () => {
  const dispatch = useDispatch();

  const { failureWithTimeout } = useFormActions();
  const [triggerGetPricing, getPricingResult] = useLazyGetPricingQuery();

  const getPricing = async (params: object) => {
    try {
      await triggerGetPricing(params).unwrap();
    } catch(err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      };
    }
  };
  return {
    getPricing, getPricingResult,
  };
};
