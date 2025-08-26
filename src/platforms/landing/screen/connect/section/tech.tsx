import {
  Arrow1,
  Polygon,
  RestApi,
  Vector1,
  Vector2,
  Vector3,
} from "@/platforms/landing/components/vector";
import { useTranslation } from "react-i18next";

const TechSection = () => {
  const { t } = useTranslation("connect");

  return (
    <div className="grid-background min-h-screen lg:min-h-[500px]">
      <div className="bg-gradient-to-b from-primary/15 to-base-100/15 py-20">
        <div className="mx-auto w-full lg:w-6xl h-full gap-10">
          <div className="space-y-5 w-full lg:w-3xl mx-auto">
            <div className="text-primary text-sm font-semibold text-center uppercase">
              {t("tech.title")}
            </div>
            <div className="text-3xl lg:text-5xl font-bold text-center text-secondary mb-10">
              {t("tech.tagline")}
            </div>
            <div className="text-base lg:text-lg font-normal leading-7 text-base-content/70 text-center">
              {t("tech.paragraph")}
            </div>
          </div>

          <div className="relative flex flex-col lg:flex-row place-items-center place-content-around mt-20 px-2 lg:px-0">
            <div className="relative border-2 rounded-xl border-emerald-700 border-dashed lg:min-h-56 lg:min-w-96 min-h-full min-w-full bg-emerald-50">
              <div className="absolute -top-12 left-1/2 -translate-x-1/2">
                <img src="/images/connect-white.png" />
              </div>

              <div className="relative min-h-56 lg:min-w-96 min-w-full flex items-center place-content-center">
                <div className="absolute bottom-10">
                  <div className="relative flex items-center">
                    <div className="absolute -left-40 -top-8 min-w-auto h-12">
                      <img
                        src="/images/kubernetes.png"
                        className="object-contain h-12"
                      />
                    </div>
                    <Vector1 className="absolute text-emerald-600 w-32 -left-22 -top-5" />
                    <Polygon className="absolute text-emerald-600 w-44 " />
                  </div>
                </div>
                <div className="absolute bottom-20">
                  <div className="relative flex items-center">
                    <div className="absolute -left-40 -top-11 min-w-auto h-12">
                      <img
                        src="/images/microservice.png"
                        className="object-contain h-12"
                      />
                    </div>
                    <Vector2 className="absolute text-emerald-400 w-15 -left-5 -top-6.5" />
                    <Polygon className="absolute text-emerald-400 w-44 " />
                  </div>
                </div>
                <div className="absolute bottom-30">
                  <div className="relative flex items-center">
                    <div className="absolute -left-40 -top-14 min-w-auto h-12">
                      <img
                        src="/images/go.png"
                        className="object-contain h-12"
                      />
                    </div>
                    <Vector3 className="absolute text-emerald-200 w-32 -left-22 -top-10" />
                    <Polygon className="absolute text-emerald-200 w-44 " />
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute lg:left-[441px] left-37 top-62 lg:top-27 rotate-90 lg:rotate-0 ">
              <Arrow1 className="text-secondary lg:w-30 w-15" />
            </div>

            <RestApi className="[--color1:theme(colors.emerald.600)] [--color2:theme(colors.green.50)] lg:-mt-5 mt-10 mb-10 lg:mb-0" />

            <div className="absolute lg:right-[375px] right-38 bottom-70.5 lg:top-27 rotate-90 lg:rotate-0 ">
              <Arrow1 className="text-secondary lg:w-30 w-15" />
            </div>

            <div className="relative border-2 rounded-xl border-emerald-700 border-dashed min-h-56 min-w-80 bg-base-100 mt-8 lg:mt-0 ">
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 border-2 border-emerald-700 rounded-xl p-4 bg-base-100 shadow-lg">
                <div className="text-primary text-sm font-bold">
                  Your Application
                </div>
              </div>

              <div className="grid grid-cols-2 place-items-center pt-10 p-5 gap-2">
                <img src="/images/next-js.png" />
                <img src="/images/swift.png" />
                <img src="/images/angular-js.png" />
                <img src="/images/flutter.png" />
                <img src="/images/vue-js.png" />
                <img src="/images/react-js.png" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechSection;
