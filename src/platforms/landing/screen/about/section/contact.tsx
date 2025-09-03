import { useTranslation } from "react-i18next";

import { Button } from "@/components";
import { useNavigate } from "react-router-dom";

const ContactSection = () => {
  const { t } = useTranslation("about");
  const navigate = useNavigate();

  return (
    <div className="grid-background-footer min-h-[500px] bg-secondary flex place-items-center place-content-center">
      <div className="space-y-5 mx-auto w-full lg:w-6xl h-full flex flex-col place-items-center place-content-center">
        <div className="text-base-100 text-3xl lg:text-5xl font-semibold text-center">
          {t("join.title")}
        </div>
        <div className="text-base lg:text-lg font-normal w-xs lg:w-3xl mx-auto text-center text-base-100 mb-10">
          {t("join.paragraph")}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button
            size="lg"
            className="text-primary text-base leading-7 font-normal"
            onClick={() => navigate("/a/dashboard")}
          >
            {t("join.ctaPrimary")}
          </Button>
          <Button
            size="lg"
            variant="primary"
            className="text-base leading-7 font-normal"
            onClick={() => navigate("/a/dashboard")}
          >
            {t("join.ctaSecondary")}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
