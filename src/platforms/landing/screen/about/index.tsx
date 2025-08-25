import ContactSection from "./section/contact";
import HeroSection from "./section/hero";
import StorySection from "./section/story";
import TeamSection from "./section/team";
import ValueSection from "./section/value";

const AboutUsScreen = () => {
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
