import { useDispatch } from "react-redux";
import { useFormActions } from "@/services/form/hooks";
import { useLazyGetMeQuery, usePatchMeVerificationMutation } from "./api";
import { setUser } from "./slice";

export const useUserProfile = () => {
  const dispatch = useDispatch();
  const { failureWithTimeout } = useFormActions();

  const [triggerGetMe, getMeResult] = useLazyGetMeQuery();

  const getMe = async (params?: object) => {
    try {
      const res = await triggerGetMe(params).unwrap();
      if (res?.success) {
        dispatch(setUser(res.data));
      }
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };

  const [patchMeVerificationMutation, patchMeVerificationResult] =
    usePatchMeVerificationMutation();

  const patchMeVerification = async (payload: object) => {
    try {
      await patchMeVerificationMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };
  return { getMe, getMeResult, patchMeVerification, patchMeVerificationResult };
};
