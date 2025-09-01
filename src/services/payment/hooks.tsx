import { useFormActions } from "@/services/form/hooks";
import {
  useLazyShowPaymentQuery,
  useUpdatePaymentPayMutation,
  useLazyGetPaymentQuery,
} from "./api";

export const usePayment = () => {
  const { failureWithTimeout } = useFormActions();

  const [triggerShowPayment, showPaymentResult] = useLazyShowPaymentQuery();

  const showPayment = async ({
    id,
    params,
  }: {
    id: string | number;
    params?: object;
  }) => {
    try {
      await triggerShowPayment({ id, ...params }).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };

  const [updatePaymentPayMutation, updatePaymentPayResult] =
    useUpdatePaymentPayMutation();

  const updatePaymentPay = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload?: object;
  }) => {
    try {
      await updatePaymentPayMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const [triggerGetPayment, getPaymentResult] = useLazyGetPaymentQuery();

  const getPayment = async (params?: object) => {
    try {
      await triggerGetPayment(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };
  return {
    showPayment,
    showPaymentResult,
    updatePaymentPay,
    updatePaymentPayResult,
    getPayment,
    getPaymentResult,
  };
};
