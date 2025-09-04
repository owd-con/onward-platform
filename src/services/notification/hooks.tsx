// services/notification/hooks.ts
import { useFormActions } from "@/services/form/hooks";
import { useDispatch } from "react-redux";
import {
  useLazyGetNotificationQuery,
  usePatchNotificationMutation,
  usePatchNotificationReadMutation,
} from "./api";
import { markAllReadLocal, markReadLocal, setNotifications } from "./slice";

export const useNotification = () => {
  const dispatch = useDispatch();
  const { failureWithTimeout } = useFormActions();

  const [triggerGetNotification, getNotificationResult] =
    useLazyGetNotificationQuery();

  const getNotification = async (params?: object) => {
    try {
      const res = await triggerGetNotification(params).unwrap();
      // assuming REST shape { success, message, data: NotificationItem[] }
      dispatch(setNotifications(res?.data ?? []));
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
      // optimistically mark read if payload indicates so
      if ((payload as any)?.status === "read") {
        dispatch(markReadLocal(String(id)));
      }
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const [patchNotificationReadMutation, patchNotificationReadResult] =
    usePatchNotificationReadMutation();

  const patchNotificationRead = async (payload?: object) => {
    try {
      await patchNotificationReadMutation(payload).unwrap();
      // mark all read locally
      dispatch(markAllReadLocal());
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
