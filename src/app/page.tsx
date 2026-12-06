import { Navbar } from "@/components/chrome/Navbar";
import { SignalSpine } from "@/components/chrome/SignalSpine";
import { ContactSection } from "@/components/sections/ContactSection";
import { CredentialsSection } from "@/components/sections/CredentialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FlagshipSection } from "@/components/sections/FlagshipSection";
import { Footer } from "@/components/sections/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { MetricsSection } from "@/components/sections/MetricsSection";
import { MoreBuildsSection } from "@/components/sections/MoreBuildsSection";
import { PillarsSection } from "@/components/sections/PillarsSection";
import { StackSection } from "@/components/sections/StackSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <SignalSpine />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection />
        <MetricsSection />
        <PillarsSection />
        <FlagshipSection />
        <MoreBuildsSection />
        <StackSection />
        <CredentialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
