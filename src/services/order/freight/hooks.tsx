import { useLazyGetOrderFreightTermsQuery } from "./api";

export const useOrderFreight = () => {
  const [triggerGetOrderFreightTerms, getOrderFreightTermsResult] =
    useLazyGetOrderFreightTermsQuery();

  const getOrderFreightTerms = async (params?: object) => {
    try {
      await triggerGetOrderFreightTerms(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };

  return { getOrderFreightTerms, getOrderFreightTermsResult };
};
