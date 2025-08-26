import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import {
  useCreateAuthLoginMutation,
  usePatchAuthSocialMutation,
  usePatchAuthVerifyMutation,
  useCreateAuthPasswordLostMutation,
  useCreateAuthPasswordResetMutation,
} from "./api";
import { signin } from "./slice";

export const useAuth = () => {
  const dispatch = useDispatch();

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

  const createAuthLogin = async (payload: object) => {
    try {
      const res = await createAuthLoginMutation(payload).unwrap();
      if (res) {
        dispatch(signin(res?.data));
      }
    } catch (err) {
      failureWithTimeout(err);
    }
  };
  const patchAuthSocial = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await patchAuthSocialMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };
  const patchAuthVerify = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await patchAuthVerifyMutation({ id, payload }).unwrap();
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
  };
};
