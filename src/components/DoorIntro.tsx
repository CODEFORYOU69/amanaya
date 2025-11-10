"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslations } from "next-intl";

export function DoorIntro() {
  const [isVisible, setIsVisible] = useState(true);
  const [canScroll, setCanScroll] = useState(false);
  const [hasKnocked, setHasKnocked] = useState(false);
  const [knockCount, setKnockCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const t = useTranslations("common");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Only apply transformations if user has knocked (scroll enabled)
  // Door rotation based on scroll (0 to -125deg for left, 0 to 125deg for right)
  const leftDoorRotation = useTransform(
    scrollYProgress,
    [0, 1],
    canScroll ? [0, -125] : [0, 0]
  );
  const rightDoorRotation = useTransform(
    scrollYProgress,
    [0, 1],
    canScroll ? [0, 125] : [0, 0]
  );

  // Zoom effect (scale from 1 to 1.5 for deeper entry effect)
  const scaleTransform = useTransform(
    scrollYProgress,
    [0, 1],
    canScroll ? [1, 1.5] : [1, 1]
  );

  // Text appears and grows as doors open, then fades
  const textOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.5, 0.8],
    canScroll ? [0, 1, 1, 0] : [0, 0, 0, 0]
  );
  const textScale = useTransform(
    scrollYProgress,
    [0, 0.2, 0.5],
    canScroll ? [0.3, 0.8, 1] : [0.3, 0.3, 0.3]
  );
  const knockTextOpacity = useTransform(
    scrollYProgress,
    [0, 0.15],
    canScroll ? [1, 0] : [1, 1]
  );

  // Overall opacity (entire intro fades out at the end)
  const containerOpacity = useTransform(
    scrollYProgress,
    [0.85, 1],
    canScroll ? [1, 0] : [1, 1]
  );

  // Interior reveal opacity (background image becomes visible as doors open)
  const interiorOpacity = useTransform(
    scrollYProgress,
    [0.2, 0.6],
    canScroll ? [0, 1] : [0, 0]
  );

  // Handle knocking animation
  const handleKnock = () => {
    const newCount = knockCount + 1;
    setKnockCount(newCount);

    if (newCount >= 2) {
      setHasKnocked(true);
      setCanScroll(true);
    }
  };

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setIsVisible(false);
      return;
    }

    // Auto-enable scroll after 10 seconds if user doesn't knock
    const autoTimer = setTimeout(() => {
      if (!hasKnocked) {
        setHasKnocked(true);
        setCanScroll(true);
      }
    }, 10000);

    return () => clearTimeout(autoTimer);
  }, [hasKnocked]);

  useEffect(() => {
    // Disable body scroll until intro is ready
    if (isVisible && !canScroll) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isVisible, canScroll]);

  // Check if animation is complete
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (latest >= 0.98 && isVisible) {
        setTimeout(() => setIsVisible(false), 300);
      }
    });

    return () => unsubscribe();
  }, [scrollYProgress, isVisible]);

  const handleSkip = () => {
    setIsVisible(false);
    document.body.style.overflow = "auto";
  };

  if (!isVisible) {
    return null;
  }

  return (
    <motion.div
      ref={containerRef}
      className="fixed inset-0 z-[100]"
      style={{ opacity: containerOpacity }}
    >
      {/* Height spacer for scroll-based animation (200vh to allow smooth scroll) */}
      <div className="h-[200vh] pointer-events-none" />

      {/* Fixed door container - blocks all content behind */}
      <div className="fixed inset-0 flex items-center justify-center bg-beige-100 overflow-hidden">
        {/* Interior reveal - visible behind opening doors */}
        <motion.div
          className="absolute inset-0 z-0"
          style={{ opacity: interiorOpacity }}
        >
          {/* Simulated interior view */}
          <div className="absolute inset-0 bg-gradient-to-b from-beige-200 via-beige-100 to-terracotta-50">
            {/* Chandelier silhouette at top */}
            <div className="absolute top-20 left-1/2 -translate-x-1/2 w-32 h-32 opacity-20">
              <div className="w-full h-full bg-gold-600 rounded-full blur-2xl" />
            </div>

            {/* Archway suggestion */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-64 h-96">
              <div className="w-full h-full border-4 border-gold-400/20 rounded-t-full" />
            </div>

            {/* Floor tiles pattern */}
            <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-terracotta-200/30 to-transparent">
              <div className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `repeating-linear-gradient(
                    0deg,
                    transparent,
                    transparent 50px,
                    rgba(201, 168, 117, 0.3) 50px,
                    rgba(201, 168, 117, 0.3) 51px
                  ),
                  repeating-linear-gradient(
                    90deg,
                    transparent,
                    transparent 50px,
                    rgba(201, 168, 117, 0.3) 50px,
                    rgba(201, 168, 117, 0.3) 51px
                  )`
                }}
              />
            </div>

            {/* Warm glow from inside */}
            <div className="absolute inset-0 bg-gradient-radial from-gold-200/20 via-transparent to-transparent" />
          </div>
        </motion.div>

        {/* Skip button */}
        {canScroll && (
          <motion.button
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={handleSkip}
            className="absolute top-8 right-8 z-30 px-6 py-3 text-sm font-medium text-text-primary
                     border-2 border-gold-500 rounded-full hover:bg-gold-50
                     transition-colors focus:outline-none focus:ring-2 focus:ring-gold-400
                     shadow-lg backdrop-blur-sm bg-white/90 pointer-events-auto"
            aria-label={t("skipIntro")}
          >
            {t("skipIntro")}
          </motion.button>
        )}

        {/* Knock instruction - visible before knocking */}
        {!hasKnocked && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: 1 }}
            className="absolute top-1/4 right-[15%] z-30 text-center"
            style={{ opacity: knockTextOpacity }}
          >
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mb-4"
            >
              <p className="text-xl md:text-2xl font-serif text-terracotta-700 mb-3">
                {t("doorWelcome")}
              </p>
              <p className="text-base md:text-lg text-text-secondary font-medium">
                {t("doorKnock")}
              </p>
            </motion.div>

            {/* Animated hand knocking */}
            <motion.button
              onClick={handleKnock}
              className="mx-auto w-20 h-20 flex items-center justify-center rounded-full
                       bg-gradient-to-br from-gold-400 to-gold-600 shadow-xl
                       hover:scale-110 transition-transform cursor-pointer
                       border-4 border-gold-300 pointer-events-auto"
              animate={{
                y: knockCount > 0 ? [0, -10, 0] : 0,
              }}
              transition={{ duration: 0.3 }}
            >
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
              </svg>
            </motion.button>

            <p className="mt-3 text-sm text-text-light">
              {knockCount === 1 ? t("doorKnockAgain") : t("doorKnockTwice")}
            </p>
          </motion.div>
        )}

        {/* Scroll indicator - visible after knocking */}
        {canScroll && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2"
          >
            <p className="text-sm text-text-secondary font-medium">{t("doorScroll")}</p>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-6 h-10 border-2 border-gold-500 rounded-full flex justify-center pt-2"
            >
              <div className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
            </motion.div>
          </motion.div>
        )}

        {/* Door panels with zoom container */}
        <motion.div
          className="perspective-1200 w-full h-full flex relative z-10"
          style={{ scale: scaleTransform }}
        >
          {/* Left door panel */}
          <motion.div
            className="preserve-3d w-1/2 h-full origin-left relative overflow-hidden"
            style={{ rotateY: leftDoorRotation }}
          >
            <div
              className="absolute inset-0 bg-gradient-to-r from-terracotta-600 via-terracotta-500 to-terracotta-400"
              style={{
                backgroundImage: `
                  linear-gradient(135deg, rgba(201, 168, 117, 0.2) 25%, transparent 25%),
                  linear-gradient(225deg, rgba(201, 168, 117, 0.2) 25%, transparent 25%),
                  linear-gradient(45deg, rgba(201, 168, 117, 0.2) 25%, transparent 25%),
                  linear-gradient(315deg, rgba(201, 168, 117, 0.2) 25%, transparent 25%)
                `,
                backgroundSize: "60px 60px",
                backgroundPosition: "0 0, 30px 0, 30px -30px, 0px 30px",
              }}
            >
              {/* Ornamental frame with gold accent */}
              <div className="absolute inset-4 border-4 border-gold-500/40 rounded-lg" />
              <div className="absolute inset-8 border-2 border-gold-400/20 rounded-md" />

              {/* Door handle/knocker area */}
              <div className="absolute top-1/2 right-12 -translate-y-1/2">
                <div className="w-24 h-48 border-4 border-gold-500 rounded-xl bg-gold-400/30 shadow-2xl relative">
                  {/* Knocker */}
                  <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-8 h-8
                               rounded-full bg-gold-600 shadow-xl ring-4 ring-gold-400/50
                               flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-gold-800" />
                  </div>
                  {/* Handle */}
                  <div className="absolute top-2/3 left-1/2 -translate-x-1/2 w-16 h-2
                               rounded-full bg-gold-600 shadow-lg" />
                </div>
              </div>

              {/* Decorative gold lines */}
              <div className="absolute top-1/4 right-16 w-16 h-px bg-gold-500/60" />
              <div className="absolute top-3/4 right-16 w-16 h-px bg-gold-500/60" />
            </div>
          </motion.div>

          {/* Right door panel */}
          <motion.div
            className="preserve-3d w-1/2 h-full origin-right relative overflow-hidden"
            style={{ rotateY: rightDoorRotation }}
          >
            <div
              className="absolute inset-0 bg-gradient-to-l from-terracotta-600 via-terracotta-500 to-terracotta-400"
              style={{
                backgroundImage: `
                  linear-gradient(135deg, rgba(201, 168, 117, 0.2) 25%, transparent 25%),
                  linear-gradient(225deg, rgba(201, 168, 117, 0.2) 25%, transparent 25%),
                  linear-gradient(45deg, rgba(201, 168, 117, 0.2) 25%, transparent 25%),
                  linear-gradient(315deg, rgba(201, 168, 117, 0.2) 25%, transparent 25%)
                `,
                backgroundSize: "60px 60px",
                backgroundPosition: "0 0, 30px 0, 30px -30px, 0px 30px",
              }}
            >
              {/* Ornamental frame with gold accent */}
              <div className="absolute inset-4 border-4 border-gold-500/40 rounded-lg" />
              <div className="absolute inset-8 border-2 border-gold-400/20 rounded-md" />

              {/* Mirror door handle area */}
              <div className="absolute top-1/2 left-12 -translate-y-1/2">
                <div className="w-24 h-48 border-4 border-gold-500 rounded-xl bg-gold-400/30 shadow-2xl relative">
                  {/* Knocker */}
                  <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-8 h-8
                               rounded-full bg-gold-600 shadow-xl ring-4 ring-gold-400/50
                               flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-gold-800" />
                  </div>
                  {/* Handle */}
                  <div className="absolute top-2/3 left-1/2 -translate-x-1/2 w-16 h-2
                               rounded-full bg-gold-600 shadow-lg" />
                </div>
              </div>

              {/* Decorative gold lines */}
              <div className="absolute top-1/4 left-16 w-16 h-px bg-gold-500/60" />
              <div className="absolute top-3/4 left-16 w-16 h-px bg-gold-500/60" />
            </div>
          </motion.div>

          {/* Center AMANAYA logo - appears and grows during scroll */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20
                       text-center space-y-4 pointer-events-none"
            style={{ opacity: textOpacity, scale: textScale }}
          >
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif text-gold-500
                       tracking-widest drop-shadow-2xl">
              AMANAYA
            </h1>
            <p className="text-lg md:text-xl text-terracotta-700 font-medium tracking-wide">
              {t("tagline")}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
