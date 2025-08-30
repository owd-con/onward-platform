import {
  useLazyGetServicesQuery,
  useLazyGetServicesDetailQuery,
  useLazyGetServicesListQuery,
  useLazyShowServicesListQuery,
} from "./api";

export const useServices = () => {
  const [triggerGetServices, getServicesResult] = useLazyGetServicesQuery();
  const [triggerGetServicesDetail, getServicesDetailResult] =
    useLazyGetServicesDetailQuery();

  const getServices = async (params?: object) => {
    try {
      await triggerGetServices(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  const getServicesDetail = async (params?: object) => {
    try {
      await triggerGetServicesDetail(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  const [triggerGetServicesList, getServicesListResult] =
    useLazyGetServicesListQuery();

  const getServicesList = async (params?: object) => {
    try {
      await triggerGetServicesList(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };

  const [triggerShowServicesList, showServicesListResult] =
    useLazyShowServicesListQuery();

  const showServicesList = async ({
    id,
    params,
  }: {
    id: string | number;
    params?: object;
  }) => {
    try {
      await triggerShowServicesList({ id, params }).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };
  return {
    getServices,
    getServicesResult,
    getServicesDetail,
    getServicesDetailResult,
    getServicesList,
    getServicesListResult,
    showServicesList,
    showServicesListResult,
  };
};
