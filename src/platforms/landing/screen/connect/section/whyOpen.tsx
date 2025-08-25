import { useTranslation } from "react-i18next";

const WhyOpenSection = () => {
  const { t } = useTranslation("connect");

  return (
    <div className="grid-background min-h-screen lg:min-h-[500px] py-20">
      <div className="mx-auto w-full lg:w-6xl h-full grid grid-cols-1 lg:grid-cols-2 items-center gap-10 px-2 lg:px-0">
        <div className="space-y-5 ">
          <div className="text-primary text-sm font-semibold text-start uppercase">
            {t("whyOpen.title")}
          </div>
          <div className="text-3xl lg:text-5xl font-bold text-start text-secondary mb-10">
            {t("whyOpen.tagline")}
          </div>
          <div className="text-base lg:text-lg font-normal leading-7 text-base-content/70">
            {t("whyOpen.paragraph")}
          </div>
        </div>
        <div className="flex items-center content-center relative">
          <img src="/images/ufo.png" />

          <div className="absolute h-10 w-10 lg:h-14 lg:w-14 bg-emerald-100 rounded-full p-1 border-2 border-base-100 -top-6 lg:left-50 left-30">
            <img src="/images/avatar-yellow.png" />
          </div>

          <div className="absolute h-8 w-8 lg:h-12 lg:w-12 bg-emerald-100 rounded-full p-1 border-2 border-base-100 lg:top-7 top-3 lg:right-45 right-25">
            <img src="/images/avatar-red.png" />
          </div>

          <div className="absolute h-8 w-8 lg:h-12 lg:w-12 bg-emerald-100 rounded-full p-1 border-2 border-base-100 lg:top-17 top-8 lg:left-45 left-25">
            <img src="/images/avatar-blue.png" />
          </div>

          <div className="absolute h-10 w-10 lg:h-14 lg:w-14 bg-emerald-100 rounded-full p-1 border-2 border-base-100 lg:top-26 top-14 lg:right-60 right-35">
            <img src="/images/avatar-yellow.png" />
          </div>

          <div className="absolute h-8 w-8 lg:h-12 lg:w-12 bg-emerald-100 rounded-full p-1 border-2 border-base-100 lg:top-40 top-23 lg:left-50 left-30">
            <img src="/images/avatar-red.png" />
          </div>

          <div className="absolute h-8 w-8 lg:h-12 lg:w-12 bg-emerald-100 rounded-full p-1 border-2 border-base-100 lg:top-45 top-27 lg:right-50 right-30">
            <img src="/images/avatar-blue.png" />
          </div>

          <div className="absolute lg:bottom-28 bottom-16 lg:left-13 left-10 lg:w-28 w-21 lg:h-9 h-auto py-1 lg:px-0 text-[8px] text-base-100 bg-gradient-to-tr from-emerald-700 to-emerald-600 text-center flex place-items-center place-content-center rounded-full shadow-xl">
            Order & Shipment Management
          </div>

          <div className="absolute lg:bottom-15 bottom-9 lg:left-40 left-20 lg:w-24 w-23 lg:h-9 h-auto text-[8px] text-base-100 bg-gradient-to-tr from-emerald-700 to-emerald-600 text-center flex place-items-center place-content-center rounded-full shadow-xl px-3">
            Fleet Management System
          </div>

          <div className="absolute lg:bottom-15 bottom-9 lg:right-40 right-18 lg:w-28 w-24 lg:h-9 h-auto text-[8px] text-base-100 bg-gradient-to-tr from-emerald-700 to-emerald-600 text-center flex place-items-center place-content-center rounded-full shadow-xl">
            Transportation Management System
          </div>

          <div className="absolute lg:bottom-28 bottom-16 lg:right-13 right-8 lg:w-32 w-25 lg:h-9 h-auto text-[8px] text-base-100 bg-gradient-to-tr from-emerald-700 to-emerald-600 text-center flex place-items-center place-content-center rounded-full shadow-xl px-0 py-1 lg:px-3">
            Warehouse Management System
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyOpenSection;
