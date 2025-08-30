import { useFormActions } from "@/services/form/hooks";
import {
  useCreateOrderRequestMutation,
  useLazyGetOrderRequestQuery,
  useLazyShowOrderRequestQuery,
  useUpdateOrderRequestMutation,
  useRemoveOrderRequestMutation,
  useUpdateOrderRequestCloseMutation,
  useUpdateOrderRequestReopenMutation,
  useLazyShowOrderRequestOfferQuery,
  useUpdateOrderRequestOfferAcceptMutation,
  useUpdateOrderRequestOfferRejectMutation,
} from "./api";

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

  const [triggerGetOrderRequest, getOrderRequestResult] =
    useLazyGetOrderRequestQuery();

  const getOrderRequest = async (params?: object) => {
    try {
      await triggerGetOrderRequest(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };

  const [triggerShowOrderRequest, showOrderRequestResult] =
    useLazyShowOrderRequestQuery();

  const showOrderRequest = async ({
    id,
    params,
  }: {
    id: string | number;
    params?: object;
  }) => {
    try {
      await triggerShowOrderRequest({ id, params }).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };

  const [updateOrderRequestMutation, updateOrderRequestResult] =
    useUpdateOrderRequestMutation();

  const updateOrderRequest = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await updateOrderRequestMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const [removeOrderRequestMutation, removeOrderRequestResult] =
    useRemoveOrderRequestMutation();

  const removeOrderRequest = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload?: object;
  }) => {
    try {
      await removeOrderRequestMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const [updateOrderRequestCloseMutation, updateOrderRequestCloseResult] =
    useUpdateOrderRequestCloseMutation();

  const updateOrderRequestClose = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload?: object;
  }) => {
    try {
      await updateOrderRequestCloseMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const [updateOrderRequestReopenMutation, updateOrderRequestReopenResult] =
    useUpdateOrderRequestReopenMutation();

  const updateOrderRequestReopen = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload?: object;
  }) => {
    try {
      await updateOrderRequestReopenMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const [triggerShowOrderRequestOffer, showOrderRequestOfferResult] =
    useLazyShowOrderRequestOfferQuery();

  const showOrderRequestOffer = async ({ id }: { id: string | number }) => {
    try {
      await triggerShowOrderRequestOffer({ id }).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };

  const [
    updateOrderRequestOfferAcceptMutation,
    updateOrderRequestOfferAcceptResult,
  ] = useUpdateOrderRequestOfferAcceptMutation();

  const updateOrderRequestOfferAccept = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload?: object;
  }) => {
    try {
      await updateOrderRequestOfferAcceptMutation({ id, ...payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const [
    updateOrderRequestOfferRejectMutation,
    updateOrderRequestOfferRejectResult,
  ] = useUpdateOrderRequestOfferRejectMutation();

  const updateOrderRequestOfferReject = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload?: object;
  }) => {
    try {
      await updateOrderRequestOfferRejectMutation({ id, ...payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };
  return {
    createOrderRequest,
    createOrderRequestResult,
    getOrderRequest,
    getOrderRequestResult,
    showOrderRequest,
    showOrderRequestResult,
    updateOrderRequest,
    updateOrderRequestResult,
    removeOrderRequest,
    removeOrderRequestResult,
    updateOrderRequestClose,
    updateOrderRequestCloseResult,
    updateOrderRequestReopen,
    updateOrderRequestReopenResult,
    showOrderRequestOffer,
    showOrderRequestOfferResult,
    updateOrderRequestOfferAccept,
    updateOrderRequestOfferAcceptResult,
    updateOrderRequestOfferReject,
    updateOrderRequestOfferRejectResult,
  };
};
