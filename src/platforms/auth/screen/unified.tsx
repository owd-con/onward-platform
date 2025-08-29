import { Button, Divider } from "@/components";
import { makeUrl } from "@/utils/url";
import { useNavigate, useSearchParams } from "react-router-dom";
import GoogleButton from "../components/googleButton";
import type { GoogleUser } from "@/services/types";
import { useAuth } from "@/services/auth/hooks";
import { useEffect, useState } from "react";

const UnifiedScreen = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const { patchAuthSocial, patchAuthSocialResult } = useAuth();
  const [user, setUser] = useState<GoogleUser | null>(null);

  const redirectTo = params.get("fallback") || "/a/dashboard"; // default ke dashboard

  const handleLoginSuccess = (user: GoogleUser) => {
    setUser(user);
    const payload = {
      social_id: user?.social_id,
    };

    patchAuthSocial(payload);
  };

  useEffect(() => {
    if (patchAuthSocialResult?.isError) {
      navigate(makeUrl("/auth/signup", { fallback: redirectTo }), {
        state: user,
      });
    }

    if (patchAuthSocialResult?.isSuccess) {
      navigate(redirectTo, { replace: true });
    }
  }, [patchAuthSocialResult]);

  return (
    <div className="mx-auto flex lg:w-6xl w-full h-screen my-8 px-2">
      <div className="w-full lg:w-1/3 h-full flex place-content-center flex-col pe-0 lg:pe-8">
        <h3 className="text-4xl font-bold mb-5">Start to get quote now!</h3>
        <p className="text-lg">
          Ship to over 35 country globally with our trusted Carriers.
        </p>
        <Divider />
        <div>
          <Button
            shape="block"
            onClick={() =>
              navigate(
                makeUrl("/auth/signup", {
                  fallback: redirectTo,
                })
              )
            }
          >
            Register
          </Button>
          <Divider>OR</Divider>
          <GoogleButton
            clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}
            onSuccess={handleLoginSuccess}
            onError={(err) => console.error(err)}
          />
          <div className="flex items-center text-sm mt-3">
            Already have an account?{" "}
            <Button
              styleType="link"
              onClick={() =>
                navigate(
                  makeUrl("/auth/login", {
                    fallback: redirectTo,
                  })
                )
              }
            >
              Sign in here
            </Button>
          </div>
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
export default UnifiedScreen;
