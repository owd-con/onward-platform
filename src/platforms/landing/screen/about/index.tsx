import { useEffect } from "react";

import ContactSection from "./section/contact";
import HeroSection from "./section/hero";
import StorySection from "./section/story";
import TeamSection from "./section/team";
import ValueSection from "./section/value";

const AboutUsScreen = () => {
  useEffect(() => {
    document.title = "About Us – Onward | Connecting Shippers & Carriers";
  }, []);

  return (
    <div>
      <HeroSection />
      <StorySection />
      <ValueSection />
      <TeamSection />
      <ContactSection />
    </div>
  );
};
export default AboutUsScreen;
