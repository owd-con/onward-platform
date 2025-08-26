import { Button, Input } from "@/components";
import type { RootState } from "@/services/store";
import { useSubscribe } from "@/services/subscribe/hooks";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import SuccessSection from "./section/success";

const ConnectRequestScreen = () => {
  const { t } = useTranslation("connect");
  const FormState = useSelector((state: RootState) => state.form);
  const SubscribeState = useSelector((state: RootState) => state.subscribe);

  const { createSubscribe, createSubscribeResult } = useSubscribe();

  const [name, setName] = useState<string>("");
  const [company, setCompany] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [type, setType] = useState<string>("");

  const handleSubmit = () => {
    const payload = {
      name,
      company_name: company,
      phone,
      email,
      type: "cargo",
    };

    createSubscribe(payload);
  };

  if (SubscribeState.joined) {
    return <SuccessSection />;
  }

  return (
    <div className="min-h-screen lg:min-h-[532px] bg-base-200 py-10">
      <div className="mb-5 mx-auto w-full lg:w-5xl h-full flex flex-col place-items-center place-content-center gap-5 ">
        <div className="bg-base-100 p-6 w-full lg:w-3xl shadow-md rounded-lg ">
          <div className="text-5xl font-bold mb-2">{t("hero.cta")}</div>
          <div className="text-base font-normal leading-7 mb-5">
            Create a request so that our team can provide you a tailor-made
            offer.
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mb-2">
            <Input
              label="Full Name"
              placeholder="Write your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={FormState?.errors?.name as string | undefined}
            />
            <Input
              label="Company"
              placeholder="Write your company name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              error={FormState?.errors?.company_name as string | undefined}
            />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mb-2">
            <Input
              label="Phone"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              error={FormState?.errors?.phone as string | undefined}
            />
            <Input
              label="Email"
              placeholder="Write your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={FormState?.errors?.email as string | undefined}
            />
          </div>
          <Input
            label="Additional Information"
            placeholder="Write a message..."
            type="textarea"
          />

          <div className="flex gap-5 place-items-center mt-5">
            <Button
              className="rounded-md"
              variant="primary"
              shape="wide"
              onClick={handleSubmit}
              isLoading={createSubscribeResult?.isLoading}
            >
              Submit
            </Button>

            <span className="text-sm leading-5">
              By submitting a form, you agree with our Privacy Policy
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ConnectRequestScreen;
