import { Hero } from "@/components/sections/hero";
import { DiscoverySection } from "@/components/discovery/discovery-section";
import { SearchBridge } from "@/components/sections/search-bridge";
import { WhyTrustUs } from "@/components/trust/why-trust-us";
import { TripDesignerTeaser } from "@/components/sections/trip-designer-teaser";
import { FlightIntelligenceSection } from "@/components/flights/flight-intelligence-section";
import { StatsCounters } from "@/components/trust/stats-counters";
import { Destinations } from "@/components/sections/destinations";
import { WhyPoland } from "@/components/sections/why-poland";
import { Experiences } from "@/components/sections/experiences";
import { Food } from "@/components/sections/food";
import { MapSection } from "@/components/sections/map-section";
import { Testimonials } from "@/components/sections/testimonials";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Features } from "@/components/sections/features";
import { Gallery } from "@/components/sections/gallery";
import { CommunitySection } from "@/components/trust/community-section";
import { Newsletter } from "@/components/sections/newsletter";
import { SeasonalHomepage } from "@/components/trust/seasonal-homepage";

export default function HomePage() {
  return (
    <SeasonalHomepage>
      <Hero />
      <DiscoverySection />
      <SearchBridge />
      <WhyTrustUs />
      <TripDesignerTeaser />
      <FlightIntelligenceSection />
      <StatsCounters />
      <Destinations />
      <WhyPoland />
      <Experiences />
      <Food />
      <MapSection />
      <Testimonials />
      <HowItWorks />
      <Features />
      <Gallery />
      <CommunitySection />
      <Newsletter />
    </SeasonalHomepage>
  );
}
