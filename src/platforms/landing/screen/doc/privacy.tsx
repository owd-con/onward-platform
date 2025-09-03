import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import ContactSection from "../about/section/contact";

const PrivacyScreen = () => {
  const { t } = useTranslation("privacy");

  useEffect(() => {
    document.title =
      "Privacy Policy – Onward | Answers to Your Shipping Questions";
  }, []);

  const collects = t("sections.collect.list", {
    returnObjects: true,
  }) as string[];
  const usages = t("sections.usage.list", { returnObjects: true }) as string[];

  return (
    <div>
      <div className="min-h-screen lg:min-h-[500px] py-20">
        <div className="mx-auto w-full lg:w-4xl h-full space-y-4 flex flex-col ">
          <div className="text-3xl lg:text-5xl font-bold text-base-content mb-10">
            {t("title")}
          </div>
          <div className="text-base lg:text-lg font-normal leading-7 text-base-content/70 mb-5">
            {t("intro.p1")} <br />
            {t("intro.p2")}
            <br />
            {t("intro.p3")}
          </div>

          <div className="px-2 lg:px-0 space-y-4">
            <div className="text-xl font-bold leading-8 text-start capitalize">
              {t("sections.collect.title")}
            </div>

            <ol className="list-decimal list-inside space-y-3 ps-5">
              {collects?.map((collect, i) => (
                <li key={i}>{collect}</li>
              ))}
            </ol>
          </div>

          <div className="px-2 lg:px-0 space-y-4">
            <div className="text-xl font-bold leading-8 text-start capitalize">
              {t("sections.usage.title")}
            </div>

            <ol className="list-decimal list-inside space-y-3 ps-5">
              {usages?.map((usage, i) => (
                <li key={i}>{usage}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
      <ContactSection />
    </div>
  );
};

export default PrivacyScreen;
