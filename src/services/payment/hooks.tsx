import { useFormActions } from "@/services/form/hooks";
import {
  useLazyGetBankQuery,
  useLazyShowPaymentQuery,
  usePayPaymentMutation,
} from "./api";

export const usePayment = () => {
  const { failureWithTimeout } = useFormActions();

  const [triggerGetBank, getBankResult] = useLazyGetBankQuery();
  const [triggerShowPayment, showPaymentResult] = useLazyShowPaymentQuery();

  const getBank = async (params?: object) => {
    try {
      await triggerGetBank(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  const showPayment = async (id: string) => {
    try {
      await triggerShowPayment({ id}).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };

  const [payPaymentMutation, payPaymentResult] = usePayPaymentMutation();

  const payPayment = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload?: object;
  }) => {
    try {
      await payPaymentMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  return {
    getBank,
    getBankResult,
    showPayment,
    showPaymentResult,
    payPayment,
    payPaymentResult,
  };
};
