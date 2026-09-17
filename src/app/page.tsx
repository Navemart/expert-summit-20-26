import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileWhatsappBar } from "@/components/MobileWhatsappBar";
import { FaqModal } from "@/components/FaqModal";

import { Hero } from "@/components/cards/Hero";
import { RoomHighlight } from "@/components/cards/RoomHighlight";
import { Countdown } from "@/components/cards/Countdown";
import { SeatsStatus } from "@/components/cards/SeatsStatus";
import { SoundCard } from "@/components/cards/SoundCard";
import { AtmosphereImage } from "@/components/cards/AtmosphereImage";
import { Schedule } from "@/components/cards/Schedule";
import { Workshops } from "@/components/cards/Workshops";
import { SpecialGuest } from "@/components/cards/SpecialGuest";
import { Pricing } from "@/components/cards/Pricing";
import { WhoFor } from "@/components/cards/WhoFor";
import { CommunityAndArrival } from "@/components/cards/CommunityAndArrival";
import { WideExperienceImage } from "@/components/cards/WideExperienceImage";
import { FiveExperiences } from "@/components/cards/FiveExperiences";
import { TeamActivity } from "@/components/cards/TeamActivity";
import { VenueCard } from "@/components/cards/VenueCard";
import { ClosingCTA } from "@/components/cards/ClosingCTA";

export default function Home() {
  return (
    <>
      <Header />

      <main className="page-shell flex-1 pb-10 pt-4 md:pt-5">
        <div className="flex flex-col gap-4">
          {/* Row 1 — hero + the critical facts (room, countdown+video, seats, sound) */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2">
            <Hero className="md:col-span-2 lg:col-span-6 lg:row-span-2" />
            <Countdown className="lg:col-span-3 lg:col-start-7 lg:row-start-1" />
            <RoomHighlight className="lg:col-span-3 lg:col-start-10 lg:row-start-1" />
            <SeatsStatus className="lg:col-span-3 lg:col-start-10 lg:row-start-2" />
            <SoundCard className="lg:col-span-3 lg:col-start-7 lg:row-start-2" />
          </div>

          {/* Row 2 — atmosphere image + schedule + workshops, same top line */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
            <AtmosphereImage className="lg:col-span-3" />
            <Schedule className="md:col-span-2 lg:col-span-6" />
            <Workshops className="lg:col-span-3" />
          </div>

          {/* Row 3 — special guest, full-width */}
          <SpecialGuest />

          {/* Row 3b — price, fit, community & arrival */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Pricing />
            <WhoFor />
            <CommunityAndArrival />
          </div>

          {/* Row 4 — wide experience image + five experiences */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
            <WideExperienceImage className="md:col-span-2 lg:col-span-6" />
            <FiveExperiences className="md:col-span-2 lg:col-span-6" />
          </div>

          {/* Row 5 — two photo cards + closing CTA */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
            <TeamActivity className="lg:col-span-3" />
            <VenueCard className="lg:col-span-3" />
            <ClosingCTA className="md:col-span-2 lg:col-span-6" />
          </div>
        </div>
      </main>

      <Footer />
      <MobileWhatsappBar />
      <FaqModal />
    </>
  );
}
