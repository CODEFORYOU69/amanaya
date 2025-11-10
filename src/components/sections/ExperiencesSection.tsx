"use client";

import { useTranslations } from "next-intl";
import { SectionTitle } from "../SectionTitle";
import { RevealOnScroll } from "../RevealOnScroll";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const experiences = ["exp1", "exp2", "exp3"] as const;

export function ExperiencesSection() {
  const t = useTranslations("experiences");
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Parallax effects for different elements
  const titleY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const cardsY = useTransform(scrollYProgress, [0, 1], [150, -50]);

  return (
    <section ref={sectionRef} className="section bg-white relative overflow-hidden" style={{ marginTop: "8rem" }}>
      <div className="container">
        <motion.div style={{ y: titleY }}>
          <SectionTitle title={t("title")} subtitle={t("subtitle")} />
        </motion.div>

        <motion.div
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16"
          style={{ y: cardsY }}
        >
          {experiences.map((exp, index) => (
            <RevealOnScroll key={exp} delay={index * 0.15}>
              <div className="text-center group px-8 py-6">
                {/* Icon placeholder with gold accent ring */}
                <div className="relative w-24 h-24 mx-auto mb-10">
                  <div
                    className="absolute inset-0 rounded-full border-2 border-gold-400/30
                             group-hover:border-gold-500 transition-all duration-300"
                  />
                  <div
                    className="absolute inset-2 rounded-full bg-gradient-to-br
                             from-terracotta-400 via-terracotta-500 to-gold-500 flex items-center justify-center
                             group-hover:scale-110 transition-transform duration-300 shadow-soft-lg"
                  >
                    <svg
                      className="w-12 h-12 text-white drop-shadow-md"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                      />
                    </svg>
                  </div>
                  {/* Gold sparkle accent */}
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-gold-500 rounded-full animate-pulse" />
                </div>

                {/* Small gold line */}
                <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mb-8" />

                <h3 className="text-2xl font-serif text-terracotta-600 mb-6 group-hover:text-terracotta-700 transition-colors">
                  {t(`${exp}.name`)}
                </h3>
                <p className="text-text-secondary leading-relaxed text-base max-w-sm mx-auto">
                  {t(`${exp}.description`)}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
