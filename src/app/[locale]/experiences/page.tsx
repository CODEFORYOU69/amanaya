import { setRequestLocale } from "next-intl/server";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LenisProvider } from "@/components/LenisProvider";
import { SectionTitle } from "@/components/SectionTitle";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ExperiencesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <LenisProvider>
      <Navbar />
      <main className="pt-32 pb-16">
        <div className="container">
          <SectionTitle
            title="Experiences"
            subtitle="Authentic Moroccan experiences"
          />
          <div className="mt-16">
            <p className="text-center text-text-secondary">
              Experiences details coming soon...
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </LenisProvider>
  );
}
