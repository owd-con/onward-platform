import { useTranslation } from "react-i18next";

import ArcPath from "../components/ArcPath";
import { generateArcs } from "../components/arc";

const HeroSection = () => {
  const { t } = useTranslation("about");
  const W = 1200,
    H = 600; // SVG viewport
  return (
    <div className='grid-background h-screen lg:h-[calc(100vh-65px)]'>
      <div className='bg-gradient-to-b from-base-100/20 to-primary/10 h-full'>
        <div className='absolute w-full' style={{ aspectRatio: `${W} / ${H}` }}>
          <img
            src='/images/indonesia.png'
            alt=''
            className=' inset-0 w-full h-full object-contain !opacity-45'
          />
          <div className='hidden lg:block'>
            <ArcPath
              className='inset-0 w-full h-full opacity-50 absolute'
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
          </div>
        </div>
        <div className='z-10 relative space-y-5 mx-auto w-full lg:w-4xl h-full flex flex-col place-items-center place-content-center'>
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
