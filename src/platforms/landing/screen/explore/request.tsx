/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { Button } from "@/components";

import { useOrderRequest } from "@/services/order/request/hooks";

import type { FormRequestRef } from "@/shared/types";
import FormRequest from "@/platforms/app/screen/request/form/request";

const RequestScreen = () => {
  const formRef = useRef<FormRequestRef>(null);

  const navigate = useNavigate();
  const [params] = useSearchParams();
  const empty = params.get("emptyResult");

  const { createOrderRequest, createOrderRequestResult } = useOrderRequest();

  const handleSubmit = () => {
    const payload = formRef.current?.buildPayload();
    createOrderRequest(payload);
  };

  useEffect(() => {
    if (createOrderRequestResult?.isSuccess) {
      navigate("/explore/request/success", { replace: true });
    }
  }, [createOrderRequestResult]);

  return (
    <div className="min-h-screen lg:min-h-[532px] bg-base-200 py-10">
      <div className="mb-5 mx-auto w-full lg:w-5xl h-full flex flex-col place-items-center place-content-center gap-5 ">
        <div className="bg-base-100 p-6 w-full lg:w-3xl shadow-md rounded-lg ">
          {Boolean(empty) && (
            <div className="text-sm font-bold text-warning leading-7 mb-5">
              No tariff found for the selected criteria
            </div>
          )}

          <div className="text-5xl font-bold mb-2">Quick Request</div>
          <div className="text-base font-normal leading-7 mb-5">
            Create a request so that our team can provide you a tailor-made
            offer.
          </div>

          <div>
            <FormRequest className="!h-full" ref={formRef} />

            <div className="mb-5 mt-10 flex space-y-5 flex-col">
              <span className="text-sm leading-5">
                By submitting the form, you agree to our{" "}
                <span
                  onClick={() => window.open("/privacy-policy", "_blank")}
                  className="cursor-pointer underline font-semibold"
                >
                  Terms of service and Privacy Policy
                </span>
                .
              </span>
              <Button
                className="self-end rounded-md"
                variant="primary"
                shape="wide"
                onClick={handleSubmit}
                isLoading={createOrderRequestResult?.isLoading}
              >
                Submit
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default RequestScreen;
