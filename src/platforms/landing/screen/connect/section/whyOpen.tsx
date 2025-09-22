import { useTranslation } from "react-i18next";

function floatingAvatarStyle(delays: number): React.CSSProperties {
  const dur = 5 + Math.random() * 3; // 5s – 8s
  const delay = Math.random() * delays; // 0s – 3s
  const tx1 = -4 - Math.random() * 6; // -4px to -10px
  const tx2 = 4 + Math.random() * 6; // +4px to +10px
  const rot1 = -1 - Math.random() * 3; // -1deg to -4deg
  const rot2 = 1 + Math.random() * 3; // +1deg to +4deg

  return {
    ["--dur" as string]: `${dur.toFixed(2)}s`,
    ["--delay" as string]: `${delay.toFixed(2)}s`,
    ["--tx1" as string]: `${tx1.toFixed(1)}px`,
    ["--tx2" as string]: `${tx2.toFixed(1)}px`,
    ["--rot1" as string]: `${rot1.toFixed(1)}deg`,
    ["--rot2" as string]: `${rot2.toFixed(1)}deg`,
  };
}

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

          <div
            className="avatar-ball absolute h-10 w-10 lg:h-14 lg:w-14 bg-emerald-100 rounded-full p-1 border-2 border-base-100 lg:left-50 left-30"
            style={floatingAvatarStyle(2)}
          >
            <img src="/images/avatar-yellow.png" />
          </div>

          <div
            className="avatar-ball absolute h-8 w-8 lg:h-12 lg:w-12 bg-emerald-100 rounded-full p-1 border-2 border-base-100 lg:right-45 right-25"
            style={floatingAvatarStyle(10)}
          >
            <img src="/images/avatar-red.png" />
          </div>

          <div
            className="avatar-ball absolute h-8 w-8 lg:h-12 lg:w-12 bg-emerald-100 rounded-full p-1 border-2 border-base-100 lg:left-45 left-25"
            style={floatingAvatarStyle(12)}
          >
            <img src="/images/avatar-blue.png" />
          </div>

          <div
            className="avatar-ball absolute h-10 w-10 lg:h-14 lg:w-14 bg-emerald-100 rounded-full p-1 border-2 border-base-100 lg:right-60 right-35"
            style={floatingAvatarStyle(5)}
          >
            <img src="/images/avatar-yellow.png" />
          </div>

          <div
            className="avatar-ball absolute h-8 w-8 lg:h-12 lg:w-12 bg-emerald-100 rounded-full p-1 border-2 border-base-100 lg:left-50 left-30"
            style={floatingAvatarStyle(6)}
          >
            <img src="/images/avatar-red.png" />
          </div>

          <div
            className="avatar-ball absolute h-8 w-8 lg:h-12 lg:w-12 bg-emerald-100 rounded-full p-1 border-2 border-base-100 lg:right-50 right-30"
            style={floatingAvatarStyle(7)}
          >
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
