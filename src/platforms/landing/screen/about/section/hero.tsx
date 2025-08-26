import { useTranslation } from "react-i18next";

import { IconTruck } from "@/assets/icons";
import ArcPath from "../components/ArcPath";
import { generateArcs } from "../components/arc";

const HeroSection = () => {
  const { t } = useTranslation("about");
  const W = 1200,
    H = 600; // SVG viewport
  return (
    <div className='grid-background h-screen lg:h-[calc(100vh-65px)]'>
      <div className='bg-gradient-to-b from-base-100/20 to-primary/10 h-full'>
        <img
          src='/images/indonesia.png'
          alt=''
          className='absolute inset-0 w-full h-full object-contain !opacity-45'
        />
        <ArcPath
          className='absolute inset-0 w-full h-full opacity-50'
          width={W}
          height={H}
          bbox={{ minLon: 94, maxLon: 142, minLat: -12, maxLat: 7 }}
          arcs={generateArcs()}
          showShadow={false}
          ripples={{
            at: "both", // ripples at origins & destinations
            waves: 2, // two concentric waves
            maxRadius: 8, // px
            durSec: 1.0, // each wave lives 1s
            gapSec: 0.25, // stagger between waves
            strokeWidth: 1, // line thickness
            opacity: 1, // starting alpha
          }}
        />
        <div className='z-50 relative space-y-5 mx-auto w-full lg:w-4xl h-full flex flex-col place-items-center place-content-center'>
          <div className='bg-base-100 px-3 py-1 rounded-full shadow'>
            <div className='flex gap-2 text-transparent bg-clip-text bg-gradient-to-b from-base-100 to-primary place-items-center'>
              <IconTruck className='h-6 w-6 [--color1:theme(colors.green.200)] [--color2:theme(colors.green.600)]' />
              {t("hero.tagline")}
            </div>
          </div>
          <div className='text-3xl lg:text-5xl font-bold text-center'>
            {t("hero.headline")}
          </div>
          <div className='text-base lg:text-lg font-normal w-xs lg:w-2xl mx-auto text-center text-[theme(colors.gray.500)]'>
            {t("hero.subtext")}
          </div>
          <div className='h-65 block'></div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
