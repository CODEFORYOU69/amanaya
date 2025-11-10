import { setRequestLocale } from "next-intl/server";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LenisProvider } from "@/components/LenisProvider";
import { SectionTitle } from "@/components/SectionTitle";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function SuitesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <LenisProvider>
      <Navbar />
      <main className="pt-32 pb-16">
        <div className="container">
          <SectionTitle
            title="Suites"
            subtitle="Discover our luxury accommodations"
          />
          <div className="mt-16">
            <p className="text-center text-text-secondary">
              Suites gallery coming soon...
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </LenisProvider>
  );
}
