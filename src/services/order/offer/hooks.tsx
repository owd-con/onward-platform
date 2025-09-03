import {
  useLazyShowOrderOfferQuery,
} from "./api";

export const useOrderOffer = () => {
  const [triggerShowOrderOffer, showOrderOfferResult] =
    useLazyShowOrderOfferQuery();

  const showOrderOffer = async (id: string) => {
    try {
      await triggerShowOrderOffer({ id }).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };

  return {
    showOrderOffer,
    showOrderOfferResult,
  };
};
