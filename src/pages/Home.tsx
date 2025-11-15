import Navigation from "@/components/Navigation";
import { HeroGeometric } from "@/components/ui/shape-landing-hero";
const Home = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroGeometric 
        badge="First AI-powered Studio"
        title1="PICO STUDIO"
        title2="Your All-in-One Solution"
        description="Service has never been faster, better, or more attuned to your needs."
        ctaText="Tell me more"
        ctaLink="/about"
      />
    </div>
  );
};
export default Home;