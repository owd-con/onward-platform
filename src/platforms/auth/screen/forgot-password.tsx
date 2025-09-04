import { Button, Divider, Input, useEnigmaUI } from "@/components";
import { useAuth } from "@/services/auth/hooks";
import type { RootState } from "@/services/store";
import { useEffect, useState } from "react";

import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const { showToast } = useEnigmaUI();

  const FormState = useSelector((state: RootState) => state.form);
  const [email, setEmail] = useState(String);
  const { createAuthPasswordLost, createAuthPasswordLostResult } = useAuth();

  const doLost = async () => {
    const payload = {
      email: email,
      url: `${import.meta.env.VITE_APP_URL}auth/reset-password?token=%token%`,
    };

    createAuthPasswordLost(payload);
  };

  useEffect(() => {
    if (createAuthPasswordLostResult.isSuccess) {
      //   navigate(redirectTo, { replace: true });
      showToast({
        message: createAuthPasswordLostResult?.data?.message,
        type: "success",
        position: "bottom-start",
        duration: 5000,
      });
    }
  }, [createAuthPasswordLostResult]);

  return (
    <div className="mx-auto flex lg:w-6xl w-full h-screen my-8 px-2">
      <div className="w-full lg:w-2/5 h-full flex py-15 flex-col pe-0 lg:pe-8">
        <h3 className="text-4xl font-bold mb-5">Reset Password!</h3>
        <p className="text-lg">
          Ship to over 35 country globally with our trusted Carriers.
        </p>
        <Divider />
        <form
          className="space-y-5 mb-3"
          onSubmit={(e) => {
            e.preventDefault();
            doLost();
          }}
        >
          <Input
            label="Email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e?.target?.value)}
            error={FormState?.errors?.email as string}
          />

          <Button
            shape="block"
            isLoading={createAuthPasswordLostResult?.isLoading}
            type="submit"
          >
            Send Verification
          </Button>
        </form>

        <div className="flex items-center text-sm place-content-between">
          <Button
            className="!p-0"
            styleType="link"
            onClick={() => navigate(-1)}
          >
            Back to Login
          </Button>
        </div>
      </div>
      <div className="w-2/3 hidden lg:block h-full bg-[url('/images/signin.png')] bg-no-repeat bg-center bg-cover rounded-4xl">
        <div className="p-12 space-y-5 max-w-xl">
          <h1 className="text-7xl text-white">Trusted by 50+ Shippers</h1>
          <p className="text-white text-lg">
            Onward is a non-linear B2B logistics marketplace connects Indonesian
            shippers with trusted carriers and freight forwarders
          </p>
        </div>
      </div>
    </div>
  );
};
export default ForgotPassword;
