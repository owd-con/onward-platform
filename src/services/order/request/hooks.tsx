import { useFormActions } from "@/services/form/hooks";
import { useCreateOrderRequestMutation } from "./api";

export const useOrderRequest = () => {
  const { failureWithTimeout } = useFormActions();

  const [createOrderRequestMutation, createOrderRequestResult] =
    useCreateOrderRequestMutation();

  const createOrderRequest = async (payload: object) => {
    try {
      await createOrderRequestMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  return { createOrderRequest, createOrderRequestResult };
};
