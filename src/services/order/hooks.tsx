import {
  useLazyGetOrderBidCountQuery,
  useLazyGetOrderDashboardQuery,
  useLazyGetOrderQuery,
  useLazyShowOrderQuery,
} from "./api";

export const useOrder = () => {
  const [triggerGetOrderDashboard, getOrderDashboardResult] =
    useLazyGetOrderDashboardQuery();

  const getOrderDashboard = async (params?: object) => {
    try {
      await triggerGetOrderDashboard(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };

  const [triggerGetOrder, getOrderResult] = useLazyGetOrderQuery();

  const getOrder = async (params?: object) => {
    try {
      await triggerGetOrder(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };

  const [triggerShowOrder, showOrderResult] = useLazyShowOrderQuery();

  const showOrder = async ({
    id,
    params,
  }: {
    id: string | number;
    params?: object;
  }) => {
    try {
      await triggerShowOrder({ id, params }).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };

  const [triggerGetOrderBidCount, getOrderBidCountResult] =
    useLazyGetOrderBidCountQuery();

  const getOrderBidCount = async (params?: object) => {
    try {
      await triggerGetOrderBidCount(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };
  return {
    getOrderDashboard,
    getOrderDashboardResult,
    getOrder,
    getOrderResult,
    getOrderBidCount,
    getOrderBidCountResult,
    showOrderResult,
    showOrder,
  };
};
