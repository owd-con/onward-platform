import { Button } from "@/components";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const JoinSection = () => {
  const { t } = useTranslation("connect");
  const navigate = useNavigate();

  return (
    <div className="grid-background-footer bg-secondary min-h-auto lg:min-h-[532px] py-20 flex flex-col place-items-center place-content-center">
      <div className="space-y-5 mx-auto w-full lg:w-6xl h-full flex flex-col place-items-center place-content-center text-center">
        <div className="text-3xl lg:text-5xl font-bold text-base-100 mb-10">
          {t("join.title")}
        </div>
        <div className="text-base lg:text-lg font-normal w-xs lg:w-3xl mx-auto text-center text-base-100 mb-10">
          {t("join.paragraph")}
        </div>

        <Button
          size="lg"
          variant="primary"
          className="text-base leading-7 font-normal"
          onClick={() => navigate("/connect/request", { viewTransition: true })}
        >
          {t("join.cta")}
        </Button>
      </div>
    </div>
  );
};

export default JoinSection;
