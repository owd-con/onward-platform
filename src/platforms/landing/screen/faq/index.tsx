import { useEffect } from "react";

import ContactSection from "../about/section/contact";
import CarrierSection from "./section/carriers";
import ConnectSection from "./section/connect";
import GeneralSection from "./section/general";
import SecuritySection from "./section/security";
import ShipperSection from "./section/shipper";
import StartedSection from "./section/started";

const FAQScreen = () => {
  useEffect(() => {
    document.title = "FAQ – Onward | Answers to Your Shipping Questions";
  }, []);

  return (
    <div>
      <div className='min-h-screen lg:min-h-[500px] py-20'>
        <div className='mx-auto w-full lg:w-4xl h-full mb-10 flex flex-col place-items-center place-content-center'>
          <div className='text-3xl lg:text-5xl font-bold text-center text-base-content mb-10'>
            FAQ
          </div>
          <div className='text-base lg:text-lg text-center font-normal leading-7 text-base-content/70 max-w-md'>
            Dapatkan jawaban cepat seputar quote, carrier, pembayaran, tracking,
            dan area layanan.
          </div>
        </div>

        <div className='px-2 lg:px-0'>
          <GeneralSection />
          <ShipperSection />
          <CarrierSection />
          <ConnectSection />
          <SecuritySection />
          <StartedSection />
        </div>
      </div>
      <ContactSection />
    </div>
  );
};
export default FAQScreen;
