import {
  IconEyeScan,
  IconLightBulb,
  IconShield,
  IconTarget,
  IconTargetArrow,
  IconTimeSetting,
} from "@/assets/icons";
import { Divider } from "@/components";
import { useTranslation } from "react-i18next";

const StorySection = () => {
  const { t } = useTranslation("about");

  return (
    <div className="pt-20 pb-10 min-h-screen bg-base-100 bg-[url('/images/indonesia.png'),_url('/images/pattern.png')] bg-no-repeat [background-position:center_80%,_center_top] flex flex-col place-content-between">
      <div className="space-y-5 mx-auto w-full lg:w-6xl h-full flex flex-col place-items-center place-content-center">
        <div className="text-3xl lg:text-5xl font-bold text-center">
          {t("story.title")}
        </div>
        <div className="text-base lg:text-lg font-normal w-xs lg:w-3xl mx-auto text-center text-[theme(colors.gray.500)]">
          {t("story.paragraphs")}
        </div>
      </div>

      <div className="relative flex mx-auto bg-base-100 w-full lg:w-4xl border border-base-200 rounded-3xl shadow p-5 lg:p-10 lg:pt-20 pt-10 place-content-center lg:gap-10 mt-30 lg:mt-0">
        <div className="bg-primary absolute -top-1/5  left-1/2 -translate-x-1/2 w-full lg:max-w-xl p-5 rounded-3xl grid grid-cols-4 place-items-center place-content-center">
          <div className="text-base-100 leading-6 font-bold capitalize text-center flex place-items-center place-content-center flex-col">
            <IconShield className="lg:h-14 lg:w-14 h-7 w-7" />
            safety
          </div>
          <div className="text-base-100 leading-6 font-bold capitalize text-center flex place-items-center place-content-center flex-col">
            <IconTimeSetting className="lg:h-14 lg:w-14 h-7 w-7" />
            Efficient
          </div>
          <div className="text-base-100 leading-6 font-bold capitalize text-center flex place-items-center place-content-center flex-col">
            <IconTarget className="lg:h-14 lg:w-14 h-7 w-7" />
            Precision
          </div>
          <div className="text-base-100 leading-6 font-bold capitalize text-center flex place-items-center place-content-center flex-col">
            <IconLightBulb className="lg:h-14 lg:w-14 h-7 w-7" />
            Precision
          </div>
        </div>
        <div className="flex-1 w-full lg:max-w-xs">
          <div className="flex text-base lg:text-lg text-primary lg:leading-7 font-bold place-items-center gap-5 mb-5">
            <IconEyeScan className="h-14 w-14" />
            {t("visionMission.visionTitle")}
          </div>
          <div className="text-base lg:text-lg lg:leading-7 text-base-content font-normal">
            {t("visionMission.vision")}
          </div>
        </div>
        <Divider direction="horizontal" />
        <div className="flex-1 w-full lg:max-w-xs">
          <div className="flex text-base lg:text-lg text-primary lg:leading-7 font-bold place-items-center gap-5 mb-5">
            <IconTargetArrow className="h-14 w-14" />
            {t("visionMission.missionTitle")}
          </div>
          <div className="text-base lg:text-lg lg:leading-7 text-base-content font-normal">
            {t("visionMission.mission")}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StorySection;
