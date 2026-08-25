import { Navbar } from '@/components/sections/navbar';
import { Hero } from '@/components/sections/hero';
import { TrustBar } from '@/components/sections/trust-bar';
import { CentersOfExcellence } from '@/components/sections/centers-of-excellence';
import { OurDoctors } from '@/components/sections/our-doctors';
import { AdvancedFacilities } from '@/components/sections/advanced-facilities';
import { PatientJourney } from '@/components/sections/patient-journey';
import { Testimonials } from '@/components/sections/testimonials';
import { InsurancePackages } from '@/components/sections/insurance-packages';
import { AppointmentBooking } from '@/components/sections/appointment-booking';
import { BlogPreview } from '@/components/sections/blog-preview';
import { ContactFooter } from '@/components/sections/contact-footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <CentersOfExcellence />
        <OurDoctors />
        <AdvancedFacilities />
        <PatientJourney />
        <Testimonials />
        <InsurancePackages />
        <AppointmentBooking />
        <BlogPreview />
        <ContactFooter />
      </main>
    </>
  );
}
