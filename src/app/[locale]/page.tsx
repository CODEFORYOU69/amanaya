import { setRequestLocale } from "next-intl/server";
import { DoorIntro } from "@/components/DoorIntro";
import { LenisProvider } from "@/components/LenisProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { SuitesSection } from "@/components/sections/SuitesSection";
import { ExperiencesSection } from "@/components/sections/ExperiencesSection";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <LenisProvider>
      <DoorIntro />
      <Navbar />
      <main>
        <HeroSection />
        <SuitesSection />
        <ExperiencesSection />
        {/* Additional sections can be added here:
         * - GallerySection
         * - ServicesSection
         * - LocationSection
         * - ContactSection
         */}
      </main>
      <Footer />
    </LenisProvider>
  );
}
