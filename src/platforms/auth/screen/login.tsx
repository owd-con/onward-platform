import { Button, Divider, Input } from "@/components";
import { useAuth } from "@/services/auth/hooks";
import type { RootState } from "@/services/store";
import { makeUrl } from "@/utils/url";
import { useEffect, useState } from "react";

import { useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const FormState = useSelector((state: RootState) => state.form);
  const [username, setUsername] = useState(String);
  const [password, setPassword] = useState(String);
  const { createAuthLogin, createAuthLoginResult } = useAuth();

  const redirectTo = params.get("fallback") || "/a/dashboard"; // default ke dashboard

  const doLogin = async () => {
    const payload = {
      identifier: username,
      password,
    };

    createAuthLogin(payload);
  };

  useEffect(() => {
    if (createAuthLoginResult.isSuccess) {
      navigate(redirectTo, { replace: true });
    }
  }, [createAuthLoginResult]);

  return (
    <div className="mx-auto flex lg:w-6xl w-full h-screen my-8 px-2">
      <div className="w-full lg:w-2/5 h-full flex py-15 flex-col pe-0 lg:pe-8">
        <h3 className="text-4xl font-bold mb-5">Welcome back!</h3>
        <p className="text-lg">
          Ship to over 35 country globally with our trusted Carriers.
        </p>
        <Divider />
        <form
          className="space-y-5 mb-3"
          onSubmit={(e) => {
            e.preventDefault();
            doLogin();
          }}
        >
          <Input
            label="Email"
            placeholder="your@email.com"
            value={username}
            onChange={(e) => setUsername(e?.target?.value)}
            error={
              typeof FormState?.errors?.identifier === "string"
                ? FormState.errors.identifier
                : undefined
            }
          />

          <Input
            label="Password"
            placeholder="Type your password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e?.target?.value)}
            error={
              typeof FormState?.errors?.password === "string"
                ? FormState.errors.password
                : undefined
            }
          />
          <Button
            shape="block"
            isLoading={createAuthLoginResult?.isLoading}
            type="submit"
          >
            Login
          </Button>
        </form>
        <div className="flex items-center text-sm place-content-between">
          <Button
            className="!p-0"
            styleType="link"
            onClick={() =>
              navigate(
                makeUrl("/auth/lost-password", {
                  fallback: redirectTo,
                })
              )
            }
          >
            Forgot password?
          </Button>
          <Button
            className="!p-0"
            styleType="link"
            onClick={() =>
              navigate(
                makeUrl("/auth/unified", {
                  fallback: redirectTo,
                })
              )
            }
          >
            Register Now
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
export default LoginPage;
