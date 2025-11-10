import { setRequestLocale } from "next-intl/server";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LenisProvider } from "@/components/LenisProvider";
import { SectionTitle } from "@/components/SectionTitle";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <LenisProvider>
      <Navbar />
      <main className="pt-32 pb-16">
        <div className="container">
          <SectionTitle
            title="Contact"
            subtitle="Get in touch with us"
          />
          <div className="mt-16 max-w-4xl mx-auto bg-white rounded-xl shadow-soft-lg p-8 md:p-12">
            <p className="text-center text-text-secondary">
              Contact form implementation coming soon...
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </LenisProvider>
  );
}
