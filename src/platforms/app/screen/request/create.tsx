import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import { useOrderRequest } from "@/services/order/request/hooks";

import type { FormRequestRef } from "@/shared/types";

import { Button, useEnigmaUI } from "@/components";

import { Page } from "../../components/layout";
import FormRequest from "./form/request";

const CreateScreen = () => {
  const navigate = useNavigate();
  const { showToast } = useEnigmaUI();
  const formRef = useRef<FormRequestRef>(null);

  const { createOrderRequest, createOrderRequestResult } = useOrderRequest();

  const handleSubmit = () => {
    const payload = formRef.current?.buildPayload();
    createOrderRequest(payload);
  };

  useEffect(() => {
    if (createOrderRequestResult?.isSuccess) {
      showToast({
        message: "Data saved successfully",
        type: "success",
        position: "top-end",
        duration: 5000,
      });
      navigate("/a/request", { replace: true });
    }
  }, [createOrderRequestResult]);

  return (
    <Page className="h-full flex flex-col min-h-0">
      <Page.Header
        title="Quick Request"
        subtitle="Create a request so that our team can provide you a tailor-made offer."
        actionDisabled={false}
      />
      <Page.Body className="flex flex-col flex-1 space-y-6 lg:space-y-0 min-h-0 lg:gap-5">
        <div className="bg-base-100 rounded-xl p-4 shadow-sm flex-1 flex flex-col min-h-0 gap-5 ">
          <div className="flex-1 flex flex-col min-h-0 gap-5 overflow-y-auto">
            <FormRequest ref={formRef} />
          </div>
          <div className="mb-5 flex flex-col border-t border-base-300 pt-5 gap-5 lg:gap-0">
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
              className="self-end rounded-md btn-block lg:btn-wide"
              variant="primary"
              onClick={handleSubmit}
              isLoading={createOrderRequestResult?.isLoading}
            >
              Submit
            </Button>
          </div>
        </div>
      </Page.Body>
    </Page>
  );
};
export default CreateScreen;
