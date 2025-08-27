import {
  IconArrowTopRight,
  IconHandshakeSolid,
  IconLayer,
  IconRewindTime,
  IconUsersThree,
} from "@/assets/icons";
import clsx from "clsx";
import { useTranslation } from "react-i18next";

const ValueSection = () => {
  const { t } = useTranslation("about");

  const items = t("values.items", { returnObjects: true }) as {
    label: string;
    desc: string;
  }[];

  const icons = [
    <IconHandshakeSolid className="h-16 w-16" />,
    <IconLayer className="h-16 w-16" />,
    <IconRewindTime className="h-16 w-16" />,
    <IconUsersThree className="h-16 w-16" />,
  ];

  return (
    <div className="grid-background-footer min-h-screen lg:min-h-[800px] bg-secondary py-20 px-2 lg:px-0">
      <div className="space-y-20 mx-auto w-full lg:w-6xl h-full flex flex-col place-content-center">
        <div className="space-y-5">
          <div className="text-base-100 text-sm font-semibold text-start uppercase">
            {t("values.title")}
          </div>
          <div className="text-3xl lg:text-5xl font-bold w-full lg:w-2xl text-start text-base-100 mb-10">
            {t("values.headline")}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {items.map((item, i) => (
            <div
              className={clsx(
                "relative text-primary group w-full",
                i % 2 === 1 ? "mt-5" : ""
              )}
              key={i}
            >
              <div className="p-6 rounded-2xl shadow bg-base-100 card-cut hover:bg-primary hover:text-base-100 flex flex-col place-content-between min-h-72 ">
                {icons[i]}
                <div>
                  <h3 className="font-bold leading-7 text-xl">{item.label}</h3>
                  <p className="mt-4 text-base-content font-normal leading-7 group-hover:text-base-100">
                    {item.desc}
                  </p>
                </div>
              </div>

              <div className="absolute top-0 right-0 w-14 h-14 rounded-full bg-base-100 shadow flex items-center justify-center group-hover:bg-primary group-hover:text-base-100">
                <IconArrowTopRight className="h-8 w-8" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ValueSection;
