import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import {
  useCreateAuthLoginMutation,
  usePatchAuthSocialMutation,
  usePatchAuthVerifyMutation,
  useCreateAuthPasswordLostMutation,
  useCreateAuthPasswordResetMutation,
  useCreateSignupMutation,
} from "./api";
import { signin } from "./slice";
import { useUserProfile } from "../user/profile/hooks";
import { useCompany } from "../company/hooks";

export const useAuth = () => {
  const dispatch = useDispatch();

  const { getMe } = useUserProfile();
  const { getCompaniesMe } = useCompany();

  const { failureWithTimeout } = useFormActions();
  const [createAuthLoginMutation, createAuthLoginResult] =
    useCreateAuthLoginMutation();
  const [patchAuthSocialMutation, patchAuthSocialResult] =
    usePatchAuthSocialMutation();
  const [patchAuthVerifyMutation, patchAuthVerifyResult] =
    usePatchAuthVerifyMutation();
  const [createAuthPasswordLostMutation, createAuthPasswordLostResult] =
    useCreateAuthPasswordLostMutation();
  const [createAuthPasswordResetMutation, createAuthPasswordResetResult] =
    useCreateAuthPasswordResetMutation();
  const [createSignupMutation, createSignupResult] = useCreateSignupMutation();
  const createAuthLogin = async (payload: object) => {
    try {
      const res = await createAuthLoginMutation(payload).unwrap();
      if (res?.success) {
        dispatch(signin(res?.data));
        getMe();
        getCompaniesMe();
      }
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const patchAuthSocial = async (payload: object) => {
    try {
      const res = await patchAuthSocialMutation(payload).unwrap();
      if (res?.success) {
        dispatch(signin(res?.data));
        getMe();
        getCompaniesMe();
      }
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const patchAuthVerify = async (payload: object) => {
    try {
      const res = await patchAuthVerifyMutation(payload).unwrap();
      if (res?.success) {
        getMe();
        getCompaniesMe();
      }
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const createAuthPasswordLost = async (payload: object) => {
    try {
      await createAuthPasswordLostMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const createAuthPasswordReset = async (payload: object) => {
    try {
      await createAuthPasswordResetMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const createSignup = async (payload: object) => {
    try {
      await createSignupMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  return {
    createAuthLogin,
    createAuthLoginResult,
    patchAuthSocial,
    patchAuthSocialResult,
    patchAuthVerify,
    patchAuthVerifyResult,
    createAuthPasswordLost,
    createAuthPasswordLostResult,
    createAuthPasswordReset,
    createAuthPasswordResetResult,
    createSignup,
    createSignupResult,
  };
};
