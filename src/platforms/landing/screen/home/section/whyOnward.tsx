import { useTranslation } from "react-i18next";

import { Card } from "@/components";

const WhyOnwardSection = () => {
  const { t } = useTranslation("home");

  const features = t("whyOnward.features", { returnObjects: true }) as {
    title: string;
    desc: string;
  }[];

  const images = [
    "/images/card-8.png",
    "/images/card-3.png",
    "/images/card-4.png",
    "/images/card-5.png",
    "/images/card-6.png",
    "/images/card-7.png",
  ];

  return (
    <div className="py-20 min-h-screen bg-base-100">
      <div className="space-y-5 mx-auto w-full lg:w-6xl h-full flex flex-col place-items-center place-content-center">
        <div className="text-3xl lg:text-5xl font-bold text-center">
          {t("whyOnward.tagline")}
        </div>
        <div className="text-base lg:text-lg font-normal w-xs lg:w-3xl mx-auto text-center text-[theme(colors.gray.500)]">
          {t("whyOnward.paragraph")}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 w-full mt-14 px-2 lg:px-0">
          {features.map((feature, i) => {
            return (
              <Card
                key={i}
                className="w-full rounded-none  border-base-200 border-[0.5px]"
              >
                <Card.Media
                  src={images[i]}
                  className="h-[306px] rounded-none !border-none"
                />
                <Card.Body>
                  <div className="text-[theme(colors.green.800)] text-base font-semibold flex place-items-center gap-2">
                    {feature.title}
                  </div>
                  <div className="text-base text-[theme(colors.gray.500)]">
                    {feature.desc}
                  </div>
                </Card.Body>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WhyOnwardSection;
