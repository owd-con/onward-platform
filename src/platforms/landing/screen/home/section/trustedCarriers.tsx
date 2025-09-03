import { useTranslation } from "react-i18next";

import { Button, Card } from "@/components";
import { IconBox, IconTruck } from "@/assets/icons";
import { useNavigate } from "react-router-dom";

const TrustedCarrierSection = () => {
  const { t } = useTranslation("home");
  const navigate = useNavigate();

  const coverage = t("trustedCarriers.coverage", {
    returnObjects: true,
  }) as string[];

  return (
    <div className="py-20 min-h-screen bg-base-100 bg-gradient-to-b from-base-100 to-primary/10">
      <div className="space-y-5 mx-auto w-full lg:w-6xl h-full flex flex-col place-items-center place-content-center">
        <div className="text-3xl lg:text-5xl font-bold text-center">
          {t("trustedCarriers.tagline")}
        </div>

        <div className="w-full mt-14">
          <Card
            size="md"
            background="base"
            className="w-full border border-base-200 rounded-none lg:card-side"
          >
            <Card.Media src="/images/card-9.png" className="w-full lg:w-1/2" />
            <Card.Body className="w-full lg:w-1/2">
              <Card.Header
                title={t("trustedCarriers.headline")}
                className="text-primary text-xl"
              />
              <div className="text-base leading-7 text-[theme(colors.gray.500)] mb-5 whitespace-pre-line">
                {t("trustedCarriers.paragraph")}
              </div>
              {coverage.map((item, i) => (
                <div
                  className="text-base leading-7 text-[theme(colors.gray.500)]"
                  key={i}
                >
                  {item}
                </div>
              ))}
            </Card.Body>
          </Card>
        </div>

        <div>
          <div className="grid grid-cols-1 lg:grid-cols-2 w-full mt-14 px-2 lg:px-0">
            <Card className="w-full rounded-none relative">
              <Card.Media
                position="top"
                src="/images/card-1.png"
                className="h-[306px] rounded-none"
              />

              <div className="absolute top-5 left-5 bg-base-100/10 backdrop-blur-3xl px-4 py-2 rounded-full text-base-100">
                For Shipper
              </div>
              <Card.Body>
                <div className="text-[theme(colors.green.800)] text-base font-semibold flex place-items-center gap-2">
                  <IconBox className="h-5 w-5 text-primary" />
                  {t("forShippers.headline")}
                </div>
                <div className="text-base text-[theme(colors.gray.500)]">
                  {t("forShippers.paragraph")}
                </div>
              </Card.Body>
              <Card.Actions className="!justify-start p-5 pt-0">
                <Button
                  variant="primary"
                  className="shadow-lg"
                  onClick={() => navigate("/a/dashboard")}
                >
                  {t("forShippers.cta")}
                </Button>
              </Card.Actions>
            </Card>
            <Card className="w-full rounded-none relative">
              <Card.Media
                src="/images/card-2.png"
                className="h-[306px] rounded-none"
              />
              <div className="absolute top-5 left-5 bg-base-100/10 backdrop-blur-3xl px-4 py-2 rounded-full text-base-100">
                For Carrier
              </div>
              <Card.Body>
                <div className="text-[theme(colors.green.800)] text-base font-semibold flex place-items-center gap-2">
                  <IconTruck className="h-5 w-5 text-primary" />
                  {t("forCarriers.headline")}
                </div>
                <div className="text-base text-[theme(colors.gray.500)]">
                  {t("forCarriers.paragraph")}
                </div>
              </Card.Body>
              <Card.Actions className="!justify-start p-5 pt-0">
                <Button
                  variant="primary"
                  className="shadow-lg"
                  onClick={() => navigate("/a/dashboard")}
                >
                  {t("forCarriers.cta")}
                </Button>
              </Card.Actions>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustedCarrierSection;
