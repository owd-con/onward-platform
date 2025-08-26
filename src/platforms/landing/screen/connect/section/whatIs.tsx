import { useTranslation } from "react-i18next";

const WhatIsSection = () => {
  const { t } = useTranslation("connect");

  return (
    <div className="min-h-screen lg:min-h-[500px] py-20 bg-gradient-to-b from-primary/15 via-base-100 to-primary/15">
      <div className="mx-auto w-full lg:w-6xl h-full grid grid-cols-1 lg:grid-cols-2 place-items-center gap-10 px-2 lg:px-0">
        <div className="space-y-5">
          <div className="text-primary text-sm font-semibold text-start uppercase">
            {t("whatIs.title")}
          </div>
          <div className="text-3xl lg:text-5xl font-bold text-start text-secondary mb-10">
            {t("whatIs.tagline")}
          </div>
          <div className="text-base lg:text-lg font-normal leading-7 text-base-content/70">
            {t("whatIs.paragraph")}
          </div>
        </div>
        <div className="flex items-center content-center">
          <img src="/images/card-11.png" />
        </div>
      </div>
    </div>
  );
};

export default WhatIsSection;
