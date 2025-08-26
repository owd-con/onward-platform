import { Button, Input } from "@/components";
import { useTranslation } from "react-i18next";

const RequestScreen = () => {
  const { t } = useTranslation("connect");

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
            <Input label="Full Name" placeholder="Write your name" />
            <Input label="Company" placeholder="Write your company name" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mb-2">
            <Input label="Phone" placeholder="Enter your phone number" />
            <Input label="Email" placeholder="Write your email" />
          </div>
          <Input
            label="Additional Information"
            placeholder="Write a message..."
            type="textarea"
          />

          <div className="flex gap-5 place-items-center mt-5">
            <Button className="rounded-md" variant="primary" shape="wide">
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
export default RequestScreen;
