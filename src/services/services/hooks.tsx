import { useDispatch } from "react-redux";
import { useFormActions } from "../form/hooks";
import { useLazyGetServicesQuery, useLazyGetServicesDetailQuery } from "./api";

export const useServices = () => {
  const dispatch = useDispatch();

  const { failureWithTimeout } = useFormActions();
  const [triggerGetServices, getServicesResult] = useLazyGetServicesQuery();
  const [triggerGetServicesDetail, getServicesDetailResult] = useLazyGetServicesDetailQuery();

  const getServices = async (params: object) => {
    try {
      await triggerGetServices(params).unwrap();
    } catch(err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      };
    }
  };

  const getServicesDetail = async (params: object) => {
    try {
      await triggerGetServicesDetail(params).unwrap();
    } catch(err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      };
    }
  };
  return {
    getServices, getServicesResult,
    getServicesDetail, getServicesDetailResult,
  };
};
