import { useFormActions } from "@/services/form/hooks";
import {
  useCreateOrderRequestBidMutation,
  useLazyGetAcceptedQuery,
  useLazyGetActiveQuery,
  useLazyGetApproveQuery,
  useLazyGetCompletedQuery,
  useLazyGetPoolQuery,
  useLazyGetSubmittedQuery,
  useLazyGetWinningQuery,
  useLazyShowBidCountQuery,
  useLazyShowBidDetailQuery,
  useLazyShowOrderRequestBidQuery,
  useRemoveBidMutation,
  useUpdateBidAcceptMutation,
  useUpdateBidCancelMutation,
  useUpdateBidMutation,
  useUpdateBidRejectMutation,
  useUpdateBidResponseMutation,
  useUpdateOrderBidPinMutation,
} from "./api";

export const useOrderBid = () => {
  const { failureWithTimeout } = useFormActions();

  // ===== Lists (lazy) =====
  const [triggerGetPool, getPoolResult] = useLazyGetPoolQuery();
  const [triggerGetSubmitted, getSubmittedResult] = useLazyGetSubmittedQuery();
  const [triggerGetWinning, getWinningResult] = useLazyGetWinningQuery();
  const [triggerGetActive, getActiveResult] = useLazyGetActiveQuery();
  const [triggerGetApprove, getApproveResult] = useLazyGetApproveQuery();
  const [triggerGetAccepted, getAcceptedResult] = useLazyGetAcceptedQuery();
  const [triggerGetCompleted, getCompletedResult] = useLazyGetCompletedQuery();

  const getPool = async (params?: object) => {
    try {
      await triggerGetPool(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("getPool error:", err);
    }
  };
  const getSubmitted = async (params?: object) => {
    try {
      await triggerGetSubmitted(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("getSubmitted error:", err);
    }
  };
  const getWinning = async (params?: object) => {
    try {
      await triggerGetWinning(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("getWinning error:", err);
    }
  };
  const getActive = async (params?: object) => {
    try {
      await triggerGetActive(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("getActive error:", err);
    }
  };
  const getApprove = async (params?: object) => {
    try {
      await triggerGetApprove(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("getApprove error:", err);
    }
  };
  const getAccepted = async (params?: object) => {
    try {
      await triggerGetAccepted(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("getAccepted error:", err);
    }
  };
  const getCompleted = async (params?: object) => {
    try {
      await triggerGetCompleted(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("getCompleted error:", err);
    }
  };

  // ===== Request-scoped (lazy + create) =====
  const [triggerShowOrderRequestBid, showOrderRequestBidResult] =
    useLazyShowOrderRequestBidQuery();
  const [createOrderRequestBidMutation, createOrderRequestBidResult] =
    useCreateOrderRequestBidMutation();

  const showOrderRequestBid = async ({
    id,
    params,
  }: {
    id: string | number;
    params?: object;
  }) => {
    try {
      await triggerShowOrderRequestBid({ id, params }).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("showOrderRequestBid error:", err);
    }
  };

  const createOrderRequestBid = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload?: object;
  }) => {
    try {
      await createOrderRequestBidMutation({ id, ...payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  // ===== Bid-scoped (lazy + mutations) =====
  const [triggerShowBidDetail, showBidDetailResult] =
    useLazyShowBidDetailQuery();
  const [triggerShowBidCount, showBidCountResult] = useLazyShowBidCountQuery();
  const [updateBidMutation, updateBidResult] = useUpdateBidMutation();
  const [updateBidAcceptMutation, updateBidAcceptResult] =
    useUpdateBidAcceptMutation();
  const [updateBidRejectMutation, updateBidRejectResult] =
    useUpdateBidRejectMutation();
  const [updateBidCancelMutation, updateBidCancelResult] =
    useUpdateBidCancelMutation();
  const [updateBidResponseMutation, updateBidResponseResult] =
    useUpdateBidResponseMutation();
  const [removeBidMutation, removeBidResult] = useRemoveBidMutation();

  const showBidDetail = async ({ id }: { id: string | number }) => {
    try {
      await triggerShowBidDetail({ id }).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("showBidDetail error:", err);
    }
  };

  const showBidCount = async () => {
    try {
      await triggerShowBidCount({}).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("showBidDetail error:", err);
    }
  };

  const updateBid = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload?: object;
  }) => {
    try {
      await updateBidMutation({ id, ...payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const updateBidAccept = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload?: object;
  }) => {
    try {
      await updateBidAcceptMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const updateBidReject = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload?: object;
  }) => {
    try {
      await updateBidRejectMutation({ id, ...payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const updateBidCancel = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload?: object;
  }) => {
    try {
      await updateBidCancelMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const updateBidResponse = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload?: object;
  }) => {
    try {
      await updateBidResponseMutation({ id, ...payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const removeBid = async ({ id }: { id: string | number }) => {
    try {
      await removeBidMutation({ id }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const [updateOrderBidPinMutation, updateOrderBidPinResult] =
    useUpdateOrderBidPinMutation();

  const updateOrderBidPin = async ({
    id,
    payload,
  }: {
    id?: string | number;
    payload?: object;
  }) => {
    try {
      await updateOrderBidPinMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };
  return {
    // lists
    getPool,
    getPoolResult,
    getSubmitted,
    getSubmittedResult,
    getWinning,
    getWinningResult,
    getActive,
    getActiveResult,
    getApprove,
    getApproveResult,
    getAccepted,
    getAcceptedResult,
    getCompleted,
    getCompletedResult, // request-scoped
    showOrderRequestBid,
    showOrderRequestBidResult, // carrier
    createOrderRequestBid,
    createOrderRequestBidResult, // bid-scoped
    showBidDetail,
    showBidDetailResult,
    showBidCount,
    showBidCountResult,
    updateBid,
    updateBidResult, // shipper
    updateBidAccept,
    updateBidAcceptResult,
    updateBidReject,
    updateBidRejectResult,
    updateBidCancel,
    updateBidCancelResult, // carrier
    updateBidResponse,
    updateBidResponseResult,
    removeBid,
    removeBidResult,
    updateOrderBidPin,
    updateOrderBidPinResult,
  };
};
