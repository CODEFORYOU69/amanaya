"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { fadeInUp } from "@/lib/motion/variants";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

export function SectionTitle({
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionTitleProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const alignClass = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  }[align];

  return (
    <div ref={ref} className={`${alignClass} ${className}`}>
      {/* Gold accent line above title */}
      <motion.div
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="w-20 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent mb-8
                   mx-auto"
      />

      <motion.h2
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="text-4xl md:text-5xl lg:text-6xl font-serif text-terracotta-600 mb-6"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeInUp}
          transition={{ delay: 0.1 }}
          className="text-lg md:text-xl lg:text-2xl text-text-secondary max-w-4xl mx-auto
                   leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}

      {/* Gold accent line below subtitle */}
      <motion.div
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={fadeInUp}
        transition={{ delay: 0.2 }}
        className="w-16 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent mt-8
                   mx-auto"
      />
    </div>
  );
}
