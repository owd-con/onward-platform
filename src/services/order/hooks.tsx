import { useLazyGetOrderDashboardQuery } from "./api";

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

  return { getOrderDashboard, getOrderDashboardResult };
};
