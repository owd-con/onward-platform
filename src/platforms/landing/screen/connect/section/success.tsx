import { Button } from "@/components";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const SuccessSection = () => {
  const { t } = useTranslation("connect");
  const navigate = useNavigate();

  return (
    <div className="min-h-screen lg:min-h-[532px] bg-base-200 py-10">
      <div className="mb-5 mx-auto w-full lg:w-5xl h-full flex flex-col place-items-center place-content-center gap-5">
        <div className="bg-base-100 p-6 w-full lg:w-3xl shadow-md rounded-lg text-center py-20">
          <div>🎉</div>
          <div className="text-5xl font-bold mb-5">
            {t("waitlistSuccess.headline")}
          </div>
          <div className="text-base font-normal leading-7 whitespace-pre-wrap">
            {t("waitlistSuccess.subtext")}
          </div>

          <div className="flex gap-5 place-items-center place-content-center mt-5">
            <Button onClick={() => navigate("/")}>
              {t("waitlistSuccess.ctaPrimary")}
            </Button>
            <Button onClick={() => navigate("/connect")} variant="primary">
              {t("waitlistSuccess.ctaSecondary")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessSection;
