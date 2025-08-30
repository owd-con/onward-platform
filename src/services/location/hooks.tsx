import { useLazyGetLocationAreaFindQuery } from "./api";

export const useLocation = () => {
  const [triggerGetLocationAreaFind, getLocationAreaFindResult] =
    useLazyGetLocationAreaFindQuery();

  const getLocationAreaFind = async (params?: object) => {
    try {
      await triggerGetLocationAreaFind(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };

  return {
    getLocationAreaFind,
    getLocationAreaFindResult,
  };
};
