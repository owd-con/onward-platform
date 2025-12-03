import { useTranslation } from "react-i18next";
import { IDFlag, USFlag } from "../vector";

export const LanguageSwitch = () => {
  const { i18n } = useTranslation();
  const isID = i18n.language === "id";

  const toggleLanguage = () => {
    i18n.changeLanguage(isID ? "en" : "id");
  };

  return (
    <label className="swap swap-rotate cursor-pointer bg-base-300 rounded-full h-8 w-8">
      <input type="checkbox" checked={!isID} onChange={toggleLanguage} />

      <div className="swap-off flex items-center justify-center h-5 w-5">
        <IDFlag />
      </div>

      <div className="swap-on flex items-center justify-center h-5 w-5">
        <USFlag />
      </div>
    </label>
  );
};
