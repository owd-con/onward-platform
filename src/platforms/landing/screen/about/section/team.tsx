import { useTranslation } from "react-i18next";

const TeamSection = () => {
  const { t } = useTranslation("about");

  return (
    <div className="pt-20 pb-10 min-h-screen bg-base-100 bg-[url('/images/pattern.png')] bg-no-repeat flex flex-col place-content-between bg-center px-2 lg:px-0">
      <div className="space-y-5 mx-auto w-full lg:w-6xl h-full">
        <div className="text-primary text-sm font-semibold text-start uppercase">
          {t("team.title")}
        </div>
        <div className="text-3xl lg:text-5xl font-bold text-start text-base-content lg:mb-10 mb-5">
          {t("team.headline")}
        </div>

        <div className="w-full lg:w-2xl text-base lg:text-lg leading-7 text-base-content font-normal">
          {t("team.paragraph")}
        </div>
      </div>
    </div>
  );
};

export default TeamSection;
