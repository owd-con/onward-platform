import HeroSection from "./section/hero";
import HowItWorksSection from "./section/howItWorks";
import WhyOnwardSection from "./section/whyOnward";
import TrustedCarrierSection from "./section/trustedCarriers";
import ConnectSection from "./section/connect";

const LandingPage = () => {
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
