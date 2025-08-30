import { useFormActions } from "@/services/form/hooks";
import {
  useLazyGetServicesCategoryQuery,
  useLazyShowServicesCategoryQuery,
  useUpdateServicesCategoryMutation,
  useRemoveServicesCategoryMutation,
  useCreateServicesCategoryMutation,
} from "./api";

export const useServicesCategory = () => {
  const { failureWithTimeout } = useFormActions();

  const [triggerGetServicesCategory, getServicesCategoryResult] =
    useLazyGetServicesCategoryQuery();

  const getServicesCategory = async (params?: object) => {
    try {
      await triggerGetServicesCategory(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };

  const [triggerShowServicesCategory, showServicesCategoryResult] =
    useLazyShowServicesCategoryQuery();

  const showServicesCategory = async ({
    id,
    params,
  }: {
    id: string | number;
    params?: object;
  }) => {
    try {
      await triggerShowServicesCategory({ id, params }).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };

  const [updateServicesCategoryMutation, updateServicesCategoryResult] =
    useUpdateServicesCategoryMutation();

  const updateServicesCategory = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await updateServicesCategoryMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const [removeServicesCategoryMutation, removeServicesCategoryResult] =
    useRemoveServicesCategoryMutation();

  const removeServicesCategory = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload?: object;
  }) => {
    try {
      await removeServicesCategoryMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const [createServicesCategoryMutation, createServicesCategoryResult] =
    useCreateServicesCategoryMutation();

  const createServicesCategory = async (payload: object) => {
    try {
      await createServicesCategoryMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };
  return {
    getServicesCategory,
    getServicesCategoryResult,
    showServicesCategory,
    showServicesCategoryResult,
    updateServicesCategory,
    updateServicesCategoryResult,
    removeServicesCategory,
    removeServicesCategoryResult,
    createServicesCategory,
    createServicesCategoryResult,
  };
};
