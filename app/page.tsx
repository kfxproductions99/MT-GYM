import { BookingProvider } from "@/components/booking/BookingProvider";
import { ZoneNav } from "@/components/nav/ZoneNav";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { ContactZone } from "@/components/sections/ContactZone";
import { Footer } from "@/components/sections/Footer";
import { GalleryZone } from "@/components/sections/GalleryZone";
import { Hero } from "@/components/sections/Hero";
import { MembershipZone } from "@/components/sections/MembershipZone";
import { PakistaniExperienceZone } from "@/components/sections/PakistaniExperienceZone";
import { ProgramsZone } from "@/components/sections/ProgramsZone";
import { TrainingFloorZone } from "@/components/sections/TrainingFloorZone";
import { WhyChooseZone } from "@/components/sections/WhyChooseZone";
import GymWalkthroughCanvas from "@/components/stage/GymWalkthroughCanvas";
import { FloatingWhatsApp } from "@/components/whatsapp/FloatingWhatsApp";
import { WhatsAppProvider } from "@/components/whatsapp/WhatsAppProvider";

export default function Home() {
  return (
    <LenisProvider>
      <WhatsAppProvider>
        <BookingProvider>
          <GymWalkthroughCanvas />
          <ZoneNav />
          <main className="relative z-10">
            <Hero />
            <TrainingFloorZone />
            <ProgramsZone />
            <WhyChooseZone />
            <MembershipZone />
            <GalleryZone />
            <PakistaniExperienceZone />
            <ContactZone />
          </main>
          <Footer />
          <FloatingWhatsApp />
        </BookingProvider>
      </WhatsAppProvider>
    </LenisProvider>
  );
}
