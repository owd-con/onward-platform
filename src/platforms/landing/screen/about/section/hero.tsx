import { useTranslation } from "react-i18next";

import { Hero } from "@/components";

const HeroSection = () => {
  const { t } = useTranslation("about");

  return (
    <Hero className="items-start pt-40 relative !bg-[url('/images/lines.png'),_url('/images/pulse-2.png')] bg-no-repeat bg-[center_bottom] ">
      <div className="w-full lg:max-w-2xl text-center space-y-10 z-10">
        <h1 className="text-3xl lg:text-5xl text-primary font-bold">
          {t("hero.headline")}
        </h1>
        <p className="text-base lg:text-lg leading-7 font-normal text-base-content">
          {t("hero.subtext")}
        </p>
      </div>

      <div className="absolute bottom-1/7 left-1/3">
        <img src="/images/truck-1.png" />
      </div>
      <div className="absolute top-3/7 left-30">
        <img src="/images/ship-1.png" />
      </div>
      <div className="absolute top-5/9 right-50">
        <img src="/images/plane-1.png" />
      </div>
    </Hero>
  );
};

export default HeroSection;
