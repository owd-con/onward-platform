import { Button, Divider, Input, useEnigmaUI } from "@/components";
import { useAuth } from "@/services/auth/hooks";
import type { RootState } from "@/services/store";
import { useEffect, useState } from "react";

import { useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { showToast } = useEnigmaUI();

  const FormState = useSelector((state: RootState) => state.form);
  const [password, setPassword] = useState(String);
  const [confirmPassword, setCpassword] = useState(String);

  const { createAuthPasswordReset, createAuthPasswordResetResult } = useAuth();

  const doLost = async () => {
    const tkn = params.get("token");
    const payload = {
      token: tkn,
      password,
      confirm_password: confirmPassword,
    };

    createAuthPasswordReset(payload);
  };

  useEffect(() => {
    if (createAuthPasswordResetResult.isSuccess) {
      navigate("/auth/login");
      showToast({
        message: createAuthPasswordResetResult?.data?.message,
        type: "success",
        position: "bottom-start",
        duration: 5000,
      });
    }
  }, [createAuthPasswordResetResult]);

  useEffect(() => {
    if (createAuthPasswordResetResult.isError) {
      if (FormState.errors?.token) {
        showToast({
          message: FormState.errors?.token as string,
          type: "error",
          position: "bottom-start",
          duration: 5000,
        });
      }
    }
  }, [createAuthPasswordResetResult]);

  return (
    <div className="mx-auto flex lg:w-6xl w-full h-screen my-8 px-2">
      <div className="w-full lg:w-2/5 h-full flex py-15 flex-col pe-0 lg:pe-8">
        <h3 className="text-4xl font-bold mb-5">Create New Password!</h3>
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
            label="New Password"
            placeholder="Type your password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e?.target?.value)}
            error={FormState.errors.password as string}
          />

          <Input
            label="Confirm New Password"
            placeholder="Type your password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setCpassword(e?.target?.value)}
            error={FormState.errors.confirm_password as string}
          />

          <Button
            shape="block"
            isLoading={createAuthPasswordResetResult?.isLoading}
            type="submit"
          >
            Save
          </Button>
        </form>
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
export default ResetPassword;
