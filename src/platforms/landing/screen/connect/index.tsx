import HeroSection from "./section/hero";
import JoinSection from "./section/join";
import KeyFeatureSection from "./section/keyFeatures";
import TechSection from "./section/tech";
import WhatIsSection from "./section/whatIs";
import WhyOpenSection from "./section/whyOpen";

const ConnectScreen = () => {
  return (
    <div>
      <HeroSection />
      <WhatIsSection />
      <KeyFeatureSection />
      <TechSection />
      <WhyOpenSection />
      <JoinSection />
    </div>
  );
};
export default ConnectScreen;
