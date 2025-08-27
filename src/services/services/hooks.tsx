import { useLazyGetServicesQuery, useLazyGetServicesDetailQuery } from "./api";

export const useServices = () => {
  const [triggerGetServices, getServicesResult] = useLazyGetServicesQuery();
  const [triggerGetServicesDetail, getServicesDetailResult] =
    useLazyGetServicesDetailQuery();

  const getServices = async (params: object) => {
    try {
      await triggerGetServices(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  const getServicesDetail = async (params: object) => {
    try {
      await triggerGetServicesDetail(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };
  return {
    getServices,
    getServicesResult,
    getServicesDetail,
    getServicesDetailResult,
  };
};
