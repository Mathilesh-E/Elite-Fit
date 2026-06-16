import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { TrustStrip } from "@/components/site/TrustStrip";
import { Facilities } from "@/components/site/Facilities";
import { Programs } from "@/components/site/Programs";
import { Trainers } from "@/components/site/Trainers";
import { Pricing } from "@/components/site/Pricing";
import { Transformation } from "@/components/site/Transformation";
import { WorkoutGallery } from "@/components/site/WorkoutGallery";
import { Testimonials } from "@/components/site/Testimonials";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { AIConcierge } from "@/components/site/AIConcierge";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { Marquee } from "@/components/site/Marquee";
import { Locations } from "@/components/site/Locations";
import { CursorGlow } from "@/components/site/CursorGlow";
import { ScrollSection } from "@/components/site/Motion";
import { GymTour } from "@/components/site/GymTour";
import { CalorieCalculator } from "@/components/site/CalorieCalculator";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ELITEFIT — The Future of Fitness" },
      {
        name: "description",
        content:
          "Luxury fitness platform engineered for elite performance. AI-driven coaching, 23 sanctuary zones, 150+ hand-picked trainers, four membership tiers.",
      },
      { property: "og:title", content: "ELITEFIT — The Future of Fitness" },
      {
        property: "og:description",
        content: "Luxury fitness. Elite coaching. Data-driven results. Apply for membership.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <ScrollProgress />
      <CursorGlow />
      <Nav />
      <Hero />
      <TrustStrip />
      <ScrollSection>
        <Facilities />
      </ScrollSection>
      <Marquee />
      <ScrollSection>
        <Programs />
      </ScrollSection>
      <ScrollSection>
        <Trainers />
      </ScrollSection>
      <ScrollSection>
        <GymTour />
      </ScrollSection>
      <ScrollSection>
        <WorkoutGallery />
      </ScrollSection>
      <ScrollSection>
        <CalorieCalculator />
      </ScrollSection>
      <ScrollSection>
        <Transformation />
      </ScrollSection>
      <ScrollSection>
        <Locations />
      </ScrollSection>
      <ScrollSection>
        <Pricing />
      </ScrollSection>
      <ScrollSection>
        <Testimonials />
      </ScrollSection>
      <ScrollSection>
        <Contact />
      </ScrollSection>
      <Footer />
      <AIConcierge />
    </main>
  );
}
