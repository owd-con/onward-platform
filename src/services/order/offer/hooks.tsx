import { useFormActions } from "@/services/form/hooks";
import {
  useLazyShowOrderRequestOfferQuery,
  useCreateOrderRequestOfferMutation,
  useLazyShowOfferDetailQuery,
  useUpdateOrderRequestOfferMutation,
  useUpdateOrderRequestOfferAcceptMutation,
  useUpdateOrderRequestOfferRejectMutation,
  useUpdateOrderRequestOfferResponseMutation,
  useRemoveOrderRequestOfferMutation,
  useUpdateOrderRequestOfferCancelMutation,
  useLazyGetOrderRequestOfferQuery,
} from "./api";

export const useOrderOffer = () => {
  const { failureWithTimeout } = useFormActions();

  const [triggerShowOrderRequestOffer, showOrderRequestOfferResult] =
    useLazyShowOrderRequestOfferQuery();

  const showOrderRequestOffer = async ({
    id,
    params,
  }: {
    id: string | number;
    params?: object;
  }) => {
    try {
      await triggerShowOrderRequestOffer({ id, params }).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };

  const [createOrderRequestOfferMutation, createOrderRequestOfferResult] =
    useCreateOrderRequestOfferMutation();

  const createOrderRequestOffer = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload?: object;
  }) => {
    try {
      await createOrderRequestOfferMutation({ id, ...payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const [triggerShowOfferDetail, showOfferDetailResult] =
    useLazyShowOfferDetailQuery();

  const showOfferDetail = async ({ id }: { id: string | number }) => {
    try {
      await triggerShowOfferDetail({ id }).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };

  const [updateOrderRequestOfferMutation, updateOrderRequestOfferResult] =
    useUpdateOrderRequestOfferMutation();

  const updateOrderRequestOffer = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload?: object;
  }) => {
    try {
      await updateOrderRequestOfferMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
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
      await updateOrderRequestOfferAcceptMutation({ id, payload }).unwrap();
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

  const [
    updateOrderRequestOfferResponseMutation,
    updateOrderRequestOfferResponseResult,
  ] = useUpdateOrderRequestOfferResponseMutation();

  const updateOrderRequestOfferResponse = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload?: object;
  }) => {
    try {
      await updateOrderRequestOfferResponseMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const [removeOrderRequestOfferMutation, removeOrderRequestOfferResult] =
    useRemoveOrderRequestOfferMutation();

  const removeOrderRequestOffer = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload?: object;
  }) => {
    try {
      await removeOrderRequestOfferMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const [
    updateOrderRequestOfferCancelMutation,
    updateOrderRequestOfferCancelResult,
  ] = useUpdateOrderRequestOfferCancelMutation();

  const updateOrderRequestOfferCancel = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload?: object;
  }) => {
    try {
      await updateOrderRequestOfferCancelMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const [triggerGetOrderRequestOffer, getOrderRequestOfferResult] =
    useLazyGetOrderRequestOfferQuery();

  const getOrderRequestOffer = async (params?: object) => {
    try {
      await triggerGetOrderRequestOffer(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };
  return {
    showOrderRequestOffer,
    showOrderRequestOfferResult,
    createOrderRequestOffer,
    createOrderRequestOfferResult,
    showOfferDetail,
    showOfferDetailResult,
    updateOrderRequestOffer,
    updateOrderRequestOfferResult,
    updateOrderRequestOfferAccept,
    updateOrderRequestOfferAcceptResult,
    updateOrderRequestOfferReject,
    updateOrderRequestOfferRejectResult,
    updateOrderRequestOfferResponse,
    updateOrderRequestOfferResponseResult,
    removeOrderRequestOffer,
    removeOrderRequestOfferResult,
    updateOrderRequestOfferCancel,
    updateOrderRequestOfferCancelResult,
    getOrderRequestOffer,
    getOrderRequestOfferResult,
  };
};
