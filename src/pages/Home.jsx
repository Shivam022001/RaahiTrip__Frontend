import AdventureSection from "../components/AdventureSection";
import DestinationsSection from "../components/DestinationsSection";
import NewsletterBanner from "../components/NewsletterBanner";
import PopularPackages from "../components/PopularPackages";
import RevealOnScroll from "../components/RevealOnScroll";
import SearchBar from "../components/SearchBar";
import TravelInspiration from "../components/TravelInspiration";
import WhyTravelSection from "../components/WhyTravelSection";

const Home = () => {
  return (
    <div className="w-full overflow-x-clip bg-white pb-6 sm:pb-10">
      <div className="relative z-30">
        <SearchBar />
      </div>

      <RevealOnScroll variant="up">
        <DestinationsSection />
      </RevealOnScroll>

      <RevealOnScroll variant="zoom" delay={60}>
        <AdventureSection />
      </RevealOnScroll>

      <RevealOnScroll variant="up" delay={60}>
        <PopularPackages />
      </RevealOnScroll>

      <RevealOnScroll variant="up" delay={60}>
        <WhyTravelSection />
      </RevealOnScroll>

      <RevealOnScroll variant="up" delay={60}>
        <TravelInspiration />
      </RevealOnScroll>

      <RevealOnScroll variant="zoom" delay={60}>
        <NewsletterBanner />
      </RevealOnScroll>
    </div>
  );
};

export default Home;
