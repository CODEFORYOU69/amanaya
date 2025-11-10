"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SectionTitle } from "../SectionTitle";
import { RevealOnScroll } from "../RevealOnScroll";
import { motion, useScroll, useTransform } from "framer-motion";
import { hoverLift } from "@/lib/motion/variants";
import { useRef } from "react";

const suites = ["suite1", "suite2", "suite3"] as const;

export function SuitesSection() {
  const t = useTranslations("suites");
  const pathname = usePathname();
  const locale = pathname.split("/")[1];
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Parallax effects
  const titleY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const cardsY = useTransform(scrollYProgress, [0, 1], [40, -20]);

  return (
    <section ref={sectionRef} className="section bg-beige-50 relative overflow-hidden" style={{ marginTop: "6rem" }}>
      <div className="container">
        <motion.div style={{ y: titleY }}>
          <SectionTitle title={t("title")} subtitle={t("subtitle")} />
        </motion.div>

        <motion.div
          className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12"
          style={{ y: cardsY }}
        >
          {suites.map((suite, index) => (
            <RevealOnScroll key={suite} delay={index * 0.1}>
              <motion.div
                initial="rest"
                whileHover="hover"
                variants={hoverLift}
                className="group bg-white rounded-xl overflow-hidden cursor-pointer
                         border border-beige-200 hover:border-gold-400/50 transition-all duration-300"
              >
                {/* Image placeholder */}
                <div className="relative h-72 bg-gradient-to-br from-terracotta-200 via-beige-200 to-gold-100 overflow-hidden">
                  <div className="absolute inset-0 bg-zellige opacity-30" />
                  {/* Gold accent corner */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold-400/30 to-transparent" />
                  <div
                    className="absolute inset-0 bg-text-primary/10 group-hover:bg-text-primary/0
                             transition-colors duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-8 md:p-10">
                  {/* Small gold accent */}
                  <div className="w-12 h-0.5 bg-gradient-to-r from-gold-500 to-transparent mb-6" />

                  <h3 className="text-2xl font-serif text-terracotta-600 mb-6 group-hover:text-terracotta-700 transition-colors">
                    {t(`${suite}.name`)}
                  </h3>
                  <p className="text-text-secondary mb-8 leading-relaxed text-base">
                    {t(`${suite}.description`)}
                  </p>
                  <p className="text-sm text-text-light font-medium border-t border-gold-200 pt-6 mt-6
                              flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                    {t(`${suite}.features`)}
                  </p>
                </div>
              </motion.div>
            </RevealOnScroll>
          ))}
        </motion.div>

        <RevealOnScroll delay={0.4} className="mt-20 text-center relative z-10">
          <Link
            href={`/${locale}/suites`}
            className="inline-block px-10 py-4 border-2 border-gold-500 text-terracotta-600 text-lg
                     rounded-full hover:bg-gold-50 hover:border-gold-600 transition-all font-semibold
                     hover:scale-105 transform duration-300 shadow-soft bg-white"
          >
            {t("cta")}
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  );
}
