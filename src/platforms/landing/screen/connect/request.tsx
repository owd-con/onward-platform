import { Button, Divider, Input } from "@/components";
import type { RootState } from "@/services/store";
import { useSubscribe } from "@/services/subscribe/hooks";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import SuccessSection from "./section/success";
import SelectDropdown from "../../components/ui/select-dropdown";

type Type = { label: string; value: string };

const ConnectRequestScreen = () => {
  const { t } = useTranslation("connect");
  const FormState = useSelector((state: RootState) => state.form);
  const SubscribeState = useSelector((state: RootState) => state.subscribe);

  const { createSubscribe, createSubscribeResult } = useSubscribe();

  const [name, setName] = useState<string>("");
  const [company, setCompany] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [type, setType] = useState<Type | null>(null);

  const handleSubmit = () => {
    const payload = {
      name,
      company_name: company,
      phone,
      email,
      type: type?.value,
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
          <Divider />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mb-4">
            <Input
              label="Full Name"
              placeholder="Write your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={FormState?.errors?.name as string | undefined}
            />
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mb-2">
            <Input
              label="Company"
              placeholder="Write your company name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              error={FormState?.errors?.company_name as string | undefined}
            />
            <SelectDropdown<Type>
              label="Company Type"
              data={[
                { label: "Cargo", value: "cargo" },
                { label: "Trucking", value: "tracking" },
                { label: "Express", value: "express" },
                { label: "Others", value: "dll" },
              ]}
              renderItem={(type) => type.label}
              value={type}
              onChange={setType}
              placeholder="Select your company type"
              onClear={() => setType(null)}
              getLabel={(item) => item.label} // input display
              error={FormState?.errors?.type as string | undefined}
            />
          </div>
          <Divider />
          <div className="flex flex-col lg:flex-row gap-5 place-items-center ">
            <Button
              className="rounded-md lg:!btn-wide"
              variant="primary"
              shape="block"
              onClick={handleSubmit}
              isLoading={createSubscribeResult?.isLoading}
            >
              Submit
            </Button>

            <span className="text-sm leading-5">
              By submitting a form, you agree with our{" "}
              <span
                onClick={() => window.open("/privacy-policy", "_blank")}
                className="cursor-pointer underline font-semibold"
              >
                Privacy Policy
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ConnectRequestScreen;
