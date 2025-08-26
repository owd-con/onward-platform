import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import { useCreateSubscribeMutation } from "./api";
import { joined } from "./slice";

export const useSubscribe = () => {
  const dispatch = useDispatch();

  const { failureWithTimeout } = useFormActions();
  const [createSubscribeMutation, createSubscribeResult] =
    useCreateSubscribeMutation();

  const createSubscribe = async (payload: object) => {
    try {
      const res = await createSubscribeMutation(payload).unwrap();

      if (res?.success) {
        dispatch(joined(res?.data));
      }
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  return {
    createSubscribe,
    createSubscribeResult,
  };
};
