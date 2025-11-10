"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { staggerContainer, staggerItem } from "@/lib/motion/variants";

export function HeroSection() {
  const t = useTranslations("hero");
  const pathname = usePathname();
  const locale = pathname.split("/")[1];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-32">
      {/* Background with parallax */}
      <div className="absolute inset-0 z-0">
        {/* Placeholder for hero image - replace with ParallaxImage */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-beige-200 via-beige-100 to-terracotta-100"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 50%, rgba(212, 135, 111, 0.15) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(201, 168, 117, 0.2) 0%, transparent 50%)
            `,
          }}
        />
        {/* Gold accent gradients for luxury feel */}
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-gold-400/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-gold-400/10 to-transparent" />
      </div>

      {/* Content */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="container relative z-10 text-center px-6 md:px-12"
      >
        {/* Small gold accent line above title */}
        <motion.div
          variants={staggerItem}
          className="w-24 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mb-12"
        />

        <motion.h1
          variants={staggerItem}
          className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif text-terracotta-600 mb-10
                   leading-tight max-w-6xl mx-auto"
        >
          {t("title")}
        </motion.h1>

        <motion.p
          variants={staggerItem}
          className="text-xl md:text-2xl lg:text-3xl text-text-secondary mb-16 max-w-4xl mx-auto
                   leading-relaxed"
        >
          {t("subtitle")}
        </motion.p>

        {/* Gold accent line between subtitle and CTAs */}
        <motion.div
          variants={staggerItem}
          className="w-32 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mb-12"
        />

        <motion.div
          variants={staggerItem}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link
            href={`/${locale}/contact`}
            className="px-10 py-4 bg-gradient-to-r from-terracotta-500 to-terracotta-600 text-white rounded-full
                     hover:from-terracotta-600 hover:to-terracotta-700 transition-all hover:shadow-soft-xl
                     font-semibold text-lg border-2 border-gold-500/20 hover:border-gold-500/40
                     hover:scale-105 transform duration-300"
          >
            {t("cta")}
          </Link>
          <Link
            href={`/${locale}/suites`}
            className="px-10 py-4 border-2 border-gold-500 text-terracotta-600 rounded-full
                     hover:bg-gold-50 hover:border-gold-600 transition-all font-semibold text-lg
                     hover:scale-105 transform duration-300 shadow-soft"
          >
            {t("cta2")}
          </Link>
        </motion.div>

        {/* Removed scroll indicator - it was the bouncing element */}
      </motion.div>
    </section>
  );
}
