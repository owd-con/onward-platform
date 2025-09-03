import { Button, Input, Radio, Steps } from "@/components";
import { useAuth } from "@/services/auth/hooks";
import type { RootState } from "@/services/store";
import type { Usergroup } from "@/services/types";
import { useUsergroup } from "@/services/usergroup/hooks";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

const SignUpScreen = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const Form = useSelector((state: RootState) => state.form);

  const redirectTo = params.get("fallback") || "/a/dashboard"; // default ke dashboard

  const { getUsergroup } = useUsergroup();
  const {
    createSignup,
    createSignupResult,
    createAuthLogin,
    createAuthLoginResult,
    patchAuthSocial,
    patchAuthSocialResult,
  } = useAuth();

  const usergroupData: Usergroup[] = [
    {
      id: "fd79f296-41c4-443f-a3c1-515c42530c62",
      name: "shipper",
      description: "Send goods and manage shipments easily.",
    },
    {
      id: "16660531-b8a7-4a12-be43-7a528c31ebe3",
      name: "carrier",
      description: "Provide transport capacity and find loads.",
    },
  ];

  const [step, setStep] = useState<number>(0);

  const [fn, setFn] = useState<string>("");
  const [ln, setLn] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [cp, setCp] = useState<string>("");
  const [id, setId] = useState<string>("");
  const [usergroup, setUsergroup] = useState<Usergroup | null>(null);

  const handleSubmit = () => {
    const payload: {
      email: string;
      username: string;
      first_name: string;
      last_name: string;
      phone: string;
      usergroup_id: string | undefined;
      password: string;
      confirm_password: string;
      social_id?: string;
      url?: string;
    } = {
      email,
      username,
      first_name: fn,
      last_name: ln,
      phone,
      usergroup_id: usergroup?.id,
      password,
      confirm_password: cp,
      url: `${import.meta.env.VITE_APP_URL}verification?token=%token%`,
    };
    if (id) {
      payload.social_id = id;
    }

    createSignup(payload);
  };

  const doLogin = async () => {
    if (id) {
      const payload = {
        social_id: id,
      };

      patchAuthSocial(payload);
    } else {
      const payload = {
        identifier: username,
        password,
      };

      createAuthLogin(payload);
    }
  };

  useEffect(() => {
    const state = location.state;

    setFn(state?.name);
    setEmail(state?.email);
    setId(state?.social_id);
  }, [location]);

  useEffect(() => {
    if (step === 1) {
      getUsergroup();
    }
  }, [step]);

  useEffect(() => {
    if (createSignupResult?.isSuccess) {
      doLogin();
    }
  }, [createSignupResult]);

  useEffect(() => {
    if (patchAuthSocialResult?.isSuccess || createAuthLoginResult?.isSuccess) {
      setStep(step + 1);
    }
  }, [patchAuthSocialResult, createAuthLoginResult]);

  return (
    <div className="h-[calc(100vh-70px)] bg-base-200 flex flex-col">
      {/* body */}
      <div className="flex-1 overflow-auto">
        <div className="w-full lg:w-3xl mx-auto py-10 px-4">
          {step !== 2 && (
            <Steps
              className="text-sm"
              activeClassName="!text-primary"
              steps={[{ label: "Choose Role " }, { label: "Setup Profile" }]}
              current={step}
            />
          )}
          {step === 0 && (
            <div className="py-20">
              <div className="text-xl lg:text-4xl text-center font-bold leading-10 mb-3">
                How will you use Onward?
              </div>
              <div className="text-lg text-center font-normal leading-7 mb-5">
                Choose your primary role to customize your experience.
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 ">
                {/* Shipper card */}

                {usergroupData?.map((data: Usergroup, i: number) => (
                  <div
                    key={i}
                    onClick={() => setUsergroup(data)}
                    className={`cursor-pointer bg-base-100 p-6 flex flex-col items-center justify-between rounded-3xl shadow transition
          ${
            usergroup?.id === data?.id
              ? "ring-2 ring-primary"
              : "hover:shadow-md"
          }`}
                  >
                    <img
                      src={
                        data?.name === "shipper"
                          ? "/images/package.png"
                          : "/images/truck.png"
                      }
                      className="h-20 mb-4"
                    />
                    <div className="font-bold mb-2 capitalize">
                      {data?.name}
                    </div>
                    <div className="text-sm text-center opacity-70 mb-4">
                      {data?.description}
                    </div>
                    <Radio
                      variant="primary"
                      size="sm"
                      checked={usergroup?.id === data?.id}
                      onChange={() => setUsergroup(data)}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="py-20">
              <div className="text-xl lg:text-4xl text-center font-bold leading-10 mb-3">
                Let's setup your account
              </div>
              <div className="text-lg text-center font-normal leading-7 mb-5">
                Provide the primary contact and login credentials for your
                account.
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-3">
                <Input
                  required
                  label="first name"
                  value={fn}
                  onChange={(e) => setFn(e.target.value)}
                  error={Form?.errors?.first_name as string}
                />
                <Input
                  required
                  label="last name"
                  value={ln}
                  onChange={(e) => setLn(e.target.value)}
                  error={Form?.errors?.last_name as string}
                />
                <Input
                  required
                  label="email"
                  disabled={!!id}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={Form?.errors?.email as string}
                />
                <Input
                  required
                  label="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  error={Form?.errors?.username as string}
                />
                <Input
                  required
                  label="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  error={Form?.errors?.phone as string}
                />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                <Input
                  label="password"
                  type="password"
                  required={!id}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  error={Form?.errors?.password as string}
                />
                <Input
                  label="confirm password"
                  required={!id}
                  value={cp}
                  type="password"
                  onChange={(e) => setCp(e.target.value)}
                  error={Form?.errors?.confirm_password as string}
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col place-items-center place-content-center py-20">
              <div className="text-xl lg:text-4xl text-center font-bold leading-10 mb-3">
                Your profile is ready!
              </div>
              <div className="text-lg text-center font-normal leading-7 mb-5">
                Now you can start shipping with Onward.
              </div>

              <Button
                variant="primary"
                className="btn-wide lg:btn-block"
                onClick={() => navigate(redirectTo, { replace: true })}
              >
                Start shipping now!
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* action bar */}
      {step !== 2 && (
        <div className="bg-base-100 shadow-[0_-1px_3px_rgba(0,0,0,0.04),0_-1px_2px_rgba(0,0,0,0.03)] p-4">
          <div className="w-full lg:w-3xl mx-auto flex gap-5">
            <div className="flex-1">
              <Button
                shape="block"
                variant="primary"
                styleType="outline"
                disabled={step === 0}
                isLoading={
                  createSignupResult?.isLoading ||
                  patchAuthSocialResult?.isLoading
                }
                onClick={() => setStep(step - 1)}
              >
                Back
              </Button>
            </div>
            <div className="flex-1">
              <Button
                shape="block"
                variant="primary"
                styleType="outline"
                isLoading={
                  createSignupResult?.isLoading ||
                  patchAuthSocialResult?.isLoading
                }
                onClick={() =>
                  step === 0 ? setStep(step + 1) : handleSubmit()
                }
                disabled={step === 0 && !usergroup}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SignUpScreen;
