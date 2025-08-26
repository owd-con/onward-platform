import { useEffect } from "react";

import ConnectSection from "./section/connect";
import HeroSection from "./section/hero";
import HowItWorksSection from "./section/howItWorks";
import TrustedCarrierSection from "./section/trustedCarriers";
import WhyOnwardSection from "./section/whyOnward";

const LandingPage = () => {
  useEffect(() => {
    document.title = "Onward – Redefining Logistics in Indonesia";
  }, []);

  return (
    <div>
      <HeroSection />
      <HowItWorksSection />
      <WhyOnwardSection />
      <TrustedCarrierSection />
      <ConnectSection />
    </div>
  );
};

export default LandingPage;
