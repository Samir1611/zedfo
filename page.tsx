import AboutUs from "@/components/AboutUs";
import Cards from "@/components/cards/CardSlider";
import EveryNeed from "@/components/EveryNeed";
import { FeatureCards } from "@/components/layout/FeatureCards";
import { ZedfoHeader } from "@/components/layout/ZedfoHeader";
import TechThatPowers from "@/components/TechThatPowers";
import MobileAppShowCase from "@/components/mobile_showcase/MobileAppShowCase";

export default function Page() {
  return (
    <>
      <div className="flex flex-col custom-container md:mt-11 mt-6 space-y-11 lg:space-y-20">
        {/* <ZedfoHeader />
        <FeatureCards />
        <EveryNeed />
        <AboutUs />
        <Cards /> */}
        <TechThatPowers />
        {/* <MobileAppShowCase /> */}
      </div>
    </>
  );
}
