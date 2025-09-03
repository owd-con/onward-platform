import { useFormActions } from "@/services/form/hooks";
import {
  useLazyGetNotificationQuery,
  usePatchNotificationReadMutation,
  usePatchNotificationMutation,
} from "./api";

export const useNotification = () => {
  const { failureWithTimeout } = useFormActions();

  const [triggerGetNotification, getNotificationResult] =
    useLazyGetNotificationQuery();

  const getNotification = async (params?: object) => {
    try {
      await triggerGetNotification(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };

  const [patchNotificationMutation, patchNotificationResult] =
    usePatchNotificationMutation();

  const patchNotification = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload?: object;
  }) => {
    try {
      await patchNotificationMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const [patchNotificationReadMutation, patchNotificationReadResult] =
    usePatchNotificationReadMutation();

  const patchNotificationRead = async (payload?: object) => {
    try {
      await patchNotificationReadMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  return {
    getNotification,
    getNotificationResult,
    patchNotification,
    patchNotificationResult,
    patchNotificationRead,
    patchNotificationReadResult,
  };
};
