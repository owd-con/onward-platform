import { useLazyGetOrderDashboardQuery, useLazyGetOrderQuery } from "./api";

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

  return {
    getOrderDashboard,
    getOrderDashboardResult,
    getOrder,
    getOrderResult,
  };
};
