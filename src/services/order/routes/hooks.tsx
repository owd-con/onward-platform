import { useFormActions } from "@/services/form/hooks";
import {
  useMarkArrivalMutation,
  useMarkDeliveredMutation,
  useMarkDepartureMutation,
  useMarkDisputedMutation,
} from "./api";

export const useOrderRoute = () => {
  const { failureWithTimeout } = useFormActions();

  const [markArrivalMutation, markArrivalResult] = useMarkArrivalMutation();
  const [markDepartureMutation, markDepartureResult] =
    useMarkDepartureMutation();
  const [markDeliveredMutation, markDeliveredResult] =
    useMarkDeliveredMutation();
  const [markDisputedMutation, markDisputedResult] = useMarkDisputedMutation();

  const markArrival = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await markArrivalMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const markDeparture = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await markDepartureMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const markDelivered = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await markDeliveredMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  const markDisputed = async ({
    id,
    payload,
  }: {
    id: string | number;
    payload: object;
  }) => {
    try {
      await markDisputedMutation({ id, payload }).unwrap();
    } catch (err) {
      failureWithTimeout(err);
    }
  };

  return {
    markArrival,
    markArrivalResult,
    markDeparture,
    markDepartureResult,
    markDelivered,
    markDeliveredResult,
    markDisputed,
    markDisputedResult,
  };
};
