import { useLazyGetUsergroupQuery } from "./api";

export const useUsergroup = () => {
  const [triggerGetUsergroup, getUsergroupResult] = useLazyGetUsergroupQuery();

  const getUsergroup = async (params?: object) => {
    try {
      await triggerGetUsergroup(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }
    }
  };
  return {
    getUsergroup,
    getUsergroupResult,
  };
};
