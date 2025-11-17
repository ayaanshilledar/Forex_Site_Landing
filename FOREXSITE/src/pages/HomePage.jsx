import { HeroSection } from "../sections/HeroSection"
import { LogoCarousel } from "../sections/LogoCarousel"
import { Features } from "../sections/Features"
import PricingSection from "../sections/PricingSection"
import Testimonals from "../sections/Testimonals"
import { CtaSection } from "../sections/CtaSection"
import FooterSection  from "../sections/FooterSection"

const HomePage = () => {
  return (
    <div className="bg-black mx-auto">
        <HeroSection />
        {/*Logo Carousel*/}
        <LogoCarousel />

        {/*Features Section*/}
        <Features />
        
        {/*Pricing Section*/}
         <PricingSection />

        {/*Testimonals Section*/}
        <Testimonals />
         {/*CTA Section*/}
        <CtaSection />

         {/*Footer Section*/}
          <FooterSection />
    </div>
  )
}

export default HomePage