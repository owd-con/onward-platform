import {
  IconArrowTopRight,
  IconConnect,
  IconCustomerService,
  IconFinance,
  IconNoteEdit,
  IconOperationRecord,
  IconSystem,
  IconSystemDesign,
  IconTruck,
} from "@/assets/icons";
import { Button } from "@/components";
import { useTranslation } from "react-i18next";

import GridFX from "../../home/component/gridFx";
import { useNavigate } from "react-router-dom";
import { Line1, Line2, Line3, Line4, Line5 } from "@/shared/vector";

const orbVars = (
  opts: Partial<{
    amp: [number, number];
    driftX: [number, number];
    driftY: [number, number];
    rot: [number, number];
    dur: [number, number];
    delay: [number, number];
    glow: string;
  }> = {}
) => {
  const r = (min: number, max: number) => Math.random() * (max - min) + min;
  const amp = r(...(opts.amp ?? [6, 12])); // px
  const driftX = r(...(opts.driftX ?? [8, 20])); // px
  const driftY = r(...(opts.driftY ?? [6, 16])); // px
  const rot = r(...(opts.rot ?? [3, 9])); // deg
  const dur = r(...(opts.dur ?? [7, 12])); // s
  // negative delay starts mid-cycle -> great desync
  const delay = -r(...(opts.delay ?? [0, dur])); // s
  const glow = opts.glow ?? "var(--color-primary-shadow)";

  return {
    // TS needs string values for custom props:
    ["--amp" as string]: `${amp}px`,
    ["--driftX" as string]: `${driftX}px`,
    ["--driftY" as string]: `${driftY}px`,
    ["--rot" as string]: `${rot}deg`,
    ["--dur" as string]: `${dur}s`,
    ["--delay" as string]: `${delay}s`,
    ["--glow" as string]: glow,
  } as React.CSSProperties;
};

const HeroSection = () => {
  const { t } = useTranslation("connect");

  const navigate = useNavigate();

  return (
    <GridFX
      className="grid-background"
      spacing={55} // grid alignment (same as your CSS grid)
      dotSize={10} // dot diameter in px
      density={10} // how many active dots at once
      verticalProbability={0.5} // 0.5 = half vertical, half horizontal
      minSpeed={50} // dot speed in px/sec
      maxSpeed={500}
    >
      <div className="grid-background h-screen min-h-screen lg:h-[calc(100vh-65px)] ">
        <div className="bg-gradient-to-b from-base-100/20 to-primary/15 h-full ">
          <div className="space-y-5 mx-auto w-full lg:w-4xl h-full flex flex-col place-items-center place-content-center">
            <div className="bg-base-100 px-3 py-1 rounded-full shadow">
              <div className="flex gap-2 font-semibold text-transparent bg-clip-text bg-gradient-to-b from-base-100 to-primary place-items-center text-sm">
                ONWARD CONNECT
              </div>
            </div>
            <div className="text-3xl lg:text-5xl font-bold text-center">
              {t("hero.headline")}
            </div>
            <div className="text-base lg:text-lg leading-7 font-normal w-xs lg:w-4xl mx-auto text-center text-base-content/50">
              {t("hero.subtext")}
            </div>

            <Button
              variant="primary"
              styleType="soft"
              className="rounded-full font-semibold text-base leading-7 group gap-5 border-base-300 shadow animate"
              size="lg"
              onClick={() =>
                navigate("/connect/request", { viewTransition: true })
              }
            >
              {t("hero.cta")}
              <span className="h-8 w-8 bg-primary rounded-full text-base-100 flex place-items-center place-content-center group-hover:text-primary group-hover:bg-base-100">
                <IconArrowTopRight className="h-6 w-6" />
              </span>
            </Button>

            <div className="relative scale-90 sm:scale-100 origin-center">
              <img
                src="/images/connect.png"
                className="max-w-32 lg:max-w-full lg:h-auto"
              />

              <Line1 className="absolute -top-1 lg:top-11 -left-[68%] lg:-left-[70%] lg:w-auto w-28" />
              <Line2 className="absolute -top-1 lg:top-11 -right-[68%] lg:-right-[70%] lg:w-auto w-28 text-primary " />
              <Line3 className="absolute top-[42%] lg:top-[42.5%] -right-[68%] lg:-right-[45%] lg:w-auto w-28 text-primary" />
              <Line4 className="absolute top-[45%] lg:top-[43.5%] -right-[100%] lg:-right-[90%] lg:w-auto w-20 text-primary" />
              <Line5 className="absolute top-[18%] lg:top-[44%] -right-[68%] lg:-right-[61%] lg:w-auto w-28 text-primary" />

              {/* icon left */}
              <div
                className="absolute top-3 lg:top-6 -left-[70%] orb"
                style={orbVars()}
              >
                <div
                  className="h-5 w-5 lg:h-11 lg:w-11 flex place-items-center place-content-center
        bg-[radial-gradient(circle_at_center,_#d5d5d5,_#F1F5F9)]
        rounded shadow border border-base-100"
                >
                  <IconCustomerService />
                </div>
              </div>

              <div
                className="absolute top-9 lg:top-[35%] -left-[95%] lg:-left-[100%] orb"
                style={orbVars()}
              >
                <div
                  className="h-5 w-5 lg:h-11 lg:w-11 flex place-items-center place-content-center
        bg-[radial-gradient(circle_at_center,_#d5d5d5,_#F1F5F9)]
        rounded shadow border border-base-100"
                >
                  <IconOperationRecord />
                </div>
              </div>

              <div
                className="absolute top-9 lg:top-[35%] -left-[50%] lg:-left-[50%] orb"
                style={orbVars()}
              >
                <div
                  className="h-5 w-5 lg:h-11 lg:w-11 flex place-items-center place-content-center
        bg-[radial-gradient(circle_at_center,_#d5d5d5,_#F1F5F9)]
        rounded shadow border border-base-100"
                >
                  <IconFinance />
                </div>
              </div>

              <div className="absolute bottom-1/8 -left-[65%] orb">
                <div
                  className="h-5 w-5 lg:h-11 lg:w-11 flex place-items-center place-content-center
        bg-[radial-gradient(circle_at_center,_#d5d5d5,_#F1F5F9)]
        rounded shadow border border-base-100"
                >
                  <IconTruck />
                </div>
              </div>

              {/* icon right */}
              <div
                className="absolute top-3 lg:top-6 -right-[70%] orb"
                style={orbVars()}
              >
                <div
                  className="h-5 w-5 lg:h-11 lg:w-11 flex place-items-center place-content-center
        bg-[radial-gradient(circle_at_center,_rgba(0,255,60,0.25),_rgba(255,255,255,0.1))]
        rounded shadow border border-primary text-primary"
                >
                  <IconSystem />
                </div>
              </div>

              <div
                className="absolute top-[35%] -right-[100%] orb"
                style={orbVars()}
              >
                <div
                  className="h-5 w-5 lg:h-11 lg:w-11 flex place-items-center place-content-center
        bg-[radial-gradient(circle_at_center,_rgba(0,255,60,0.25),_rgba(255,255,255,0.1))]
        rounded shadow border border-primary text-primary"
                >
                  <IconNoteEdit />
                </div>
              </div>

              <div className="absolute top-[35%] -right-[50%] orb">
                <div
                  className="h-5 w-5 lg:h-11 lg:w-11 flex place-items-center place-content-center
        bg-[radial-gradient(circle_at_center,_rgba(0,255,60,0.25),_rgba(255,255,255,0.1))]
        rounded shadow border border-primary text-primary"
                >
                  <IconConnect />
                </div>
              </div>

              <div
                className="absolute bottom-1/8 -right-[65%] orb"
                style={orbVars()}
              >
                <div
                  className="h-5 w-5 lg:h-11 lg:w-11 flex place-items-center place-content-center
        bg-[radial-gradient(circle_at_center,_rgba(0,255,60,0.25),_rgba(255,255,255,0.1))]
        rounded shadow border border-primary text-primary"
                >
                  <IconSystemDesign />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </GridFX>
  );
};

export default HeroSection;
