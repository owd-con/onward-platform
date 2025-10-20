import { useLazyGetInvoicePayableWalletQuery } from "./api";

export const useInvoice = () => {
  const [triggerGetInvoicePayableWallet, getInvoicePayableWalletResult] =
    useLazyGetInvoicePayableWalletQuery();

  const getInvoicePayableWallet = async (params?: object) => {
    try {
      await triggerGetInvoicePayableWallet(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };

  return { getInvoicePayableWallet, getInvoicePayableWalletResult };
};
