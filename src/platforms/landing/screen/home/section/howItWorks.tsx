import clsx from "clsx";
import { useTranslation } from "react-i18next";

import { IconCheckCircle, IconClipboard, IconHandshake } from "@/assets/icons";
import { Card } from "@/components";

const HowItWorksSection = () => {
  const { t } = useTranslation("home");

  const steps = t("howItWorks.steps", { returnObjects: true }) as {
    title: string;
    desc: string;
  }[];

  return (
    <div className="py-10 min-h-screen lg:min-h-[700px] flex place-items-center place-content-center bg-gradient-to-b from-primary/10 to-base-100">
      <div className="space-y-5 mx-auto w-full lg:w-5xl h-full flex flex-col place-items-center place-content-center">
        <div className="text-3xl lg:text-5xl font-bold text-center">
          {t("howItWorks.tagline")}
        </div>
        <div className="text-base lg:text-lg w-xs lg:w-3xl mx-auto text-center text-base-content/70">
          {t("howItWorks.headline")}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 w-full mt-14 px-2 lg:px-0">
          {steps.map((step, i) => {
            const isFirst = i === 0;
            const isLast = i === steps.length - 1;

            return (
              <Card
                key={i}
                className={clsx(
                  "w-full rounded-none relative",
                  isFirst &&
                    "before:-bottom-24 before:w-24 before:h-24 before:border-t before:border-r before:border-base-200 before:-left-24 before:absolute before:bg-gradient-to-bl before:from-primary/10 before:to-base-100",
                  isLast &&
                    "before:-bottom-24 before:hidden before:lg:block before:absolute before:w-24 before:h-24 before:border-t before:border-l before:border-base-200 before:-right-24 before:bg-gradient-to-br before:from-primary/10 before:to-base-100"
                )}
              >
                <Card.Body>
                  <div className="h-10 w-10 rounded shadow-lg flex place-items-center place-content-center border border-base-200">
                    {isFirst ? (
                      <IconClipboard className="h-6 w-6 [--color1:theme(colors.green.200)] [--color2:theme(colors.green.600)]" />
                    ) : isLast ? (
                      <IconHandshake className="h-6 w-6 [--color1:theme(colors.green.200)] [--color2:theme(colors.green.600)]" />
                    ) : (
                      <IconCheckCircle className="h-6 w-6 [--color1:theme(colors.green.200)] [--color2:theme(colors.green.600)]" />
                    )}
                  </div>
                  <div className="text-[theme(colors.green.800)] text-base flex place-items-center gap-2 font-medium">
                    {step.title}
                  </div>
                  <div className="text-base text-[theme(colors.gray.500)]">
                    {step.desc}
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

export default HowItWorksSection;
