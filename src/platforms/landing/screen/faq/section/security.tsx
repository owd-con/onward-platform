import { Accordion } from "@/components";
import { useTranslation } from "react-i18next";

const SecuritySection = () => {
  const { t } = useTranslation("faq");

  const items = t("securityPayments.items", { returnObjects: true }) as {
    q: string;
    a: string;
  }[];

  return (
    <div className="mx-auto w-full lg:w-4xl h-full lg:pb-10 pb-5">
      <div className="text-green-800 text-xl lg:text-2xl font-bold leading-8 text-start capitalize">
        {t("securityPayments.title")}
      </div>

      <div className="py-5">
        <Accordion join>
          {items.map((item, i) => (
            <Accordion.Item
              key={i}
              title={item.q}
              defaultOpen
              className="!border-base-200 !rounded-none "
              titleClassName="text-green-800 text-lg lg:text-xl leading-6"
              contentClassName="text-base leading-6 text-gray-500"
            >
              {item.a}
            </Accordion.Item>
          ))}
        </Accordion>
      </div>
    </div>
  );
};

export default SecuritySection;
