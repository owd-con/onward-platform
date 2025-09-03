import { useTranslation } from "react-i18next";

import { Button, Card } from "@/components";
import clsx from "clsx";
import { useNavigate } from "react-router-dom";

const ConnectSection = () => {
  const { t } = useTranslation("home");
  const navigate = useNavigate();

  const features = t("connect.features", {
    returnObjects: true,
  }) as string[];

  return (
    <div className="grid-background-footer min-h-screen bg-secondary flex place-items-center place-content-center py-20">
      <div className="space-y-5 mx-auto w-full lg:w-6xl h-full flex flex-col place-items-center place-content-center">
        <div className="text-3xl lg:text-5xl text-base-100 font-bold text-center">
          {t("connect.headline")}
        </div>
        <div className="text-base lg:text-lg font-normal w-xs lg:w-3xl mx-auto text-center text-base-100 mb-10">
          {t("connect.paragraph")}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
          <Button
            size="lg"
            className="text-primary text-base leading-7 font-normal"
            onClick={() => navigate("/connect")}
          >
            {t("connect.ctaExplore")}
          </Button>
          <Button
            size="lg"
            variant="primary"
            className="text-base leading-7 font-normal"
            onClick={() => navigate("/connect/request")}
          >
            {t("connect.ctaWaitlist")}
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-10 px-2 lg:px-0">
          {features.map((feature, i) => {
            return (
              <Card
                key={i}
                className={clsx(
                  "w-full rounded-2xl overflow-hidden border-base-200 border-[0.5px] relative",
                  i === 2 && "bg-gradient-to-b from-primary/10 to-base-100"
                )}
              >
                {i === 0 ? (
                  <Card.Media
                    src={"/images/card-10.png"}
                    className="h-[240px] rounded-none !border-none"
                  />
                ) : i === 1 ? (
                  <div className="relative h-[240px] bg-[url('/images/pulse.png')] bg-no-repeat bg-[top_center] ">
                    <div className="absolute top-5 translate-x-31">
                      <img src="/images/truck-1.png" />
                    </div>
                    <div className="absolute bottom-3 left-10">
                      <img src="/images/ship-1.png" />
                    </div>
                    <div className="absolute bottom-3 right-10">
                      <img src="/images/plane-1.png" />
                    </div>
                  </div>
                ) : (
                  <div className="relative h-[240px] flex place-content-center place-items-center">
                    <img
                      src="/images/cart-3.png"
                      className="absolute bottom-2 left-1/2 -translate-x-1/2"
                    />
                    <img
                      src="/images/cart-2.png"
                      className="absolute bottom-10  left-1/2 -translate-x-1/2"
                    />
                    <img
                      src="/images/cart-1.png"
                      className="absolute bottom-20 top- left-1/2 -translate-x-1/2"
                    />
                  </div>
                )}
                <Card.Body>
                  <div className="text-base leading-7 text-center text-[theme(colors.gray.500)]">
                    {feature}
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

export default ConnectSection;
