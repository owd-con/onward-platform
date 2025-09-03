import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { Button } from "@/components";
import LoadingDock from "@/platforms/app/components/loading";
import { useAuth } from "@/services/auth/hooks";

const VerifyScreen = () => {
  const navigate = useNavigate();
  const { patchAuthVerify, patchAuthVerifyResult } = useAuth();
  const [params] = useSearchParams();

  const handleVerify = () => {
    const tkn = params.get("token");
    const payload = {
      token: tkn,
    };

    patchAuthVerify(payload);
  };

  useEffect(() => {
    handleVerify();
  }, []);

  if (patchAuthVerifyResult?.isLoading) {
    return (
      <div className="min-h-screen lg:min-h-[532px] bg-base-200 py-10 flex place-items-center place-content-center">
        <LoadingDock />
      </div>
    );
  }

  if (patchAuthVerifyResult?.isError) {
    return (
      <div className="min-h-screen lg:min-h-[532px] bg-base-200 py-10">
        <div className="mb-5 mx-auto w-full lg:w-5xl h-full flex flex-col place-items-center place-content-center gap-5">
          <div className="bg-base-100 p-6 w-full lg:w-3xl shadow-md rounded-lg text-center py-20 flex flex-col place-items-center place-content-center">
            <img src="/images/error.png" className="h-56" />

            <div className="text-base font-normal leading-7 whitespace-pre-wrap text-error mt-5">
              token is invalid or expired
            </div>

            <div className="flex gap-5 place-items-center place-content-center mt-5">
              <Button
                onClick={() => navigate("/a/dashboard")}
                variant="primary"
              >
                Go to Dashboard
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen lg:min-h-[532px] bg-base-200 py-10">
      <div className="mb-5 mx-auto w-full lg:w-5xl h-full flex flex-col place-items-center place-content-center gap-5">
        <div className="bg-base-100 p-6 w-full lg:w-3xl shadow-md rounded-lg text-center py-20 flex flex-col place-items-center place-content-center">
          <div className="text-5xl font-bold mb-5">
            Your email address is verified
          </div>
          <div className="text-base font-normal leading-7 whitespace-pre-wrap">
            Your account is now active.
          </div>

          <div className="flex gap-5 place-items-center place-content-center mt-5">
            <Button onClick={() => navigate("/a/dashboard")} variant="primary">
              Go to Dashboard
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default VerifyScreen;
