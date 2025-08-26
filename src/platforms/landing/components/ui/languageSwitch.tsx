import clsx from "clsx";
import { useTranslation } from "react-i18next";

const IDFlag = () => (
  <svg
    width="20"
    height="14"
    viewBox="0 0 20 14"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="20" height="7" fill="#FF0000" />
    <rect y="7" width="20" height="7" fill="#FFFFFF" />
  </svg>
);

const UKFlag = () => (
  <svg
    width="20"
    height="14"
    viewBox="0 0 20 14"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="20" height="14" fill="#012169" />
    <path d="M0 0l20 14M20 0L0 14" stroke="#FFF" strokeWidth="2" />
    <path d="M0 0l20 14M20 0L0 14" stroke="#C8102E" strokeWidth="1" />
    <rect x="8" width="4" height="14" fill="#FFF" />
    <rect y="5" width="20" height="4" fill="#FFF" />
    <rect x="8.5" width="3" height="14" fill="#C8102E" />
    <rect y="5.5" width="20" height="3" fill="#C8102E" />
  </svg>
);

export const LanguageSwitch = () => {
  const { i18n } = useTranslation();
  const isID = i18n.language === "id";

  const toggleLanguage = () => i18n.changeLanguage(isID ? "en" : "id");

  return (
    <button
      onClick={toggleLanguage}
      className="relative w-20 h-10 rounded-full bg-base-300 flex items-center justify-between px-2 cursor-pointer transition-colors duration-300"
    >
      {/* Track flags */}
      <span className="flex items-center relative z-0">
        <IDFlag />
      </span>
      <span className="flex items-center relative z-0">
        <UKFlag />
      </span>

      {/* Bulatan indikator sebagai "body" flag aktif */}
      <div
        className={clsx(
          "absolute top-1 h-8 w-8 rounded-full bg-base-100/80 shadow flex items-center justify-center transition-transform duration-300 ease-in-out",
          isID ? "translate-x-0 left-1" : "translate-x-8 left-3"
        )}
      >
        {isID ? <IDFlag /> : <UKFlag />}
      </div>
    </button>
  );
};
