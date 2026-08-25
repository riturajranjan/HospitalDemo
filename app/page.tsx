import { CustomCursor } from "@/components/CustomCursor";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { BodyMap } from "@/components/BodyMap";
import { IntentSection } from "@/components/IntentSection";
import { Doctors } from "@/components/Doctors";
import { CarePulse } from "@/components/CarePulse";
import { Facilities } from "@/components/Facilities";
import { WellnessRings } from "@/components/WellnessRings";
import { Testimonial } from "@/components/Testimonial";
import { Insights } from "@/components/Insights";
import { CareConcierge } from "@/components/CareConcierge";
import { Emergency } from "@/components/Emergency";
import { Location } from "@/components/Location";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <BodyMap />
        <IntentSection />
        <Doctors />
        <CarePulse />
        <Facilities />
        <WellnessRings />
        <Testimonial />
        <Insights />
        <CareConcierge />
        <Emergency />
        <Location />
      </main>
      <Footer />
    </>
  );
}
