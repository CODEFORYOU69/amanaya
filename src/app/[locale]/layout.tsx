import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { notFound } from "next/navigation";
import { Playfair_Display, Inter, Noto_Naskh_Arabic, Cairo } from "next/font/google";
import { locales, type Locale } from "@/lib/i18n/locales";
import { getDirection } from "@/lib/i18n/isRTL";
import "../globals.css";

// Font configurations
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const notoArabic = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-arabic",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cairo",
  display: "swap",
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });

  const metaByLocale: Record<
    Locale,
    { title: string; description: string; url: string }
  > = {
    fr: {
      title: "AMANAYA - Maison d'hôtes de luxe à Marrakech",
      description: t("subtitle"),
      url: "https://amanaya.ma/fr",
    },
    en: {
      title: "AMANAYA - Luxury Guesthouse in Marrakech",
      description: t("subtitle"),
      url: "https://amanaya.ma/en",
    },
    ar: {
      title: "أمانايا - دار ضيافة فاخرة في مراكش",
      description: t("subtitle"),
      url: "https://amanaya.ma/ar",
    },
    es: {
      title: "AMANAYA - Casa de huéspedes de lujo en Marrakech",
      description: t("subtitle"),
      url: "https://amanaya.ma/es",
    },
  };

  const meta = metaByLocale[locale as Locale] || metaByLocale.fr;

  return {
    title: {
      default: meta.title,
      template: `%s | AMANAYA`,
    },
    description: meta.description,
    keywords: [
      "Marrakech",
      "luxury",
      "riad",
      "Morocco",
      "hotel",
      "guesthouse",
      "spa",
      "hammam",
    ],
    authors: [{ name: "AMANAYA" }],
    creator: "AMANAYA",
    publisher: "AMANAYA",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    metadataBase: new URL("https://amanaya.ma"),
    alternates: {
      canonical: meta.url,
      languages: {
        fr: "/fr",
        en: "/en",
        ar: "/ar",
        es: "/es",
      },
    },
    openGraph: {
      type: "website",
      locale,
      url: meta.url,
      title: meta.title,
      description: meta.description,
      siteName: "AMANAYA",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: "AMANAYA - Luxury Guesthouse in Marrakech",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ["/og-image.jpg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  // Ensure that the incoming `locale` is valid
  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  // Fetch messages for the locale
  const messages = await getMessages();

  // Get text direction for the locale
  const dir = getDirection(locale as Locale);

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${playfair.variable} ${inter.variable} ${notoArabic.variable} ${cairo.variable}`}
    >
      <body className="antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
