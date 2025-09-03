import { useFormActions } from "@/services/form/hooks";
import { useDispatch } from "react-redux";
import { setCompany } from "../user/profile/slice";
import {
  useCreateCompaniesMutation,
  useLazyGetCompaniesMeQuery,
  useLazyGetCompaniesQuery,
  useLazyShowCompaniesQuery,
  useRemoveCompaniesMutation,
  useUpdateCompaniesMeMutation,
  useUpdateCompaniesMutation,
  useVerifyCompaniesMutation,
} from "./api";

export const useCompany = () => {
  const dispatch = useDispatch();
  const { failureWithTimeout } = useFormActions();

  const [triggerGetCompaniesMe, getCompaniesMeResult] =
    useLazyGetCompaniesMeQuery();

  const getCompaniesMe = async (params?: object) => {
    try {
      const res = await triggerGetCompaniesMe(params).unwrap();
      if (res?.success) {
        dispatch(setCompany(res?.data));
      }
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };

  const [updateCompaniesMeMutation, updateCompaniesMeResult] =
    useUpdateCompaniesMeMutation();

  const updateCompaniesMe = async (payload: object) => {
    try {
      await updateCompaniesMeMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const [updateCompaniesMutation, updateCompaniesResult] =
    useUpdateCompaniesMutation();

  const updateCompanies = async (payload: object) => {
    try {
      await updateCompaniesMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const [verifyCompanniesMutation, verifyCompaniesResult] =
    useVerifyCompaniesMutation();

  const verifyCompanies = async (payload: object) => {
    try {
      await verifyCompanniesMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const [removeCompaniesMutation, removeCompaniesResult] =
    useRemoveCompaniesMutation();

  const removeCompanies = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload?: object;
  }) => {
    try {
      await removeCompaniesMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const [createCompaniesMutation, createCompaniesResult] =
    useCreateCompaniesMutation();

  const createCompanies = async (payload: object) => {
    try {
      await createCompaniesMutation(payload).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const [triggerShowCompanies, showCompaniesResult] =
    useLazyShowCompaniesQuery();

  const showCompanies = async ({
    id,
    params,
  }: {
    id: string | number;
    params?: object;
  }) => {
    try {
      await triggerShowCompanies({ id, params }).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };

  const [triggerGetCompanies, getCompaniesResult] = useLazyGetCompaniesQuery();

  const getCompanies = async ({ params }: { params?: object }) => {
    try {
      await triggerGetCompanies(params).unwrap();
    } catch (err) {
      if (import.meta.env.DEV) console.error("error:", err);
    }
  };

  return {
    getCompaniesMe,
    getCompaniesMeResult,
    updateCompaniesMe,
    updateCompaniesMeResult,
    updateCompanies,
    updateCompaniesResult,
    removeCompanies,
    removeCompaniesResult,
    createCompanies,
    createCompaniesResult,
    showCompanies,
    showCompaniesResult,
    getCompanies,
    getCompaniesResult,
    verifyCompanies,
    verifyCompaniesResult,
  };
};
