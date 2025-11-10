"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { LocaleSwitcher } from "./LocaleSwitcher";

export function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "", label: t("home") },
    { href: "/suites", label: t("suites") },
    { href: "/experiences", label: t("experiences") },
    { href: "/galerie", label: t("gallery") },
    { href: "/services", label: t("services") },
    { href: "/contact", label: t("contact") },
  ];

  const getLocalizedHref = (href: string) => {
    const locale = pathname.split("/")[1];
    return `/${locale}${href}`;
  };

  const isActive = (href: string) => {
    const localizedHref = getLocalizedHref(href);
    return pathname === localizedHref;
  };

  return (
    <>
      <nav
        data-lenis-prevent
        className={`fixed top-0 left-0 right-0 z-[110] transition-all duration-300 ${
          isScrolled
            ? "bg-beige-100/95 backdrop-blur-md shadow-soft"
            : "bg-beige-100/0"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Logo */}
            <Link
              href={getLocalizedHref("")}
              className="text-2xl md:text-3xl font-serif font-semibold text-terracotta-600
                       hover:text-gold-500 transition-colors"
            >
              AMANAYA
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={getLocalizedHref(link.href)}
                  className={`text-sm font-medium transition-colors relative group ${
                    isActive(link.href)
                      ? "text-terracotta-600"
                      : "text-text-primary hover:text-terracotta-500"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-terracotta-500 transition-all ${
                      isActive(link.href) ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              ))}
            </div>

            {/* CTA and Language Switcher */}
            <div className="hidden lg:flex items-center gap-4">
              <LocaleSwitcher />
              <Link
                href={getLocalizedHref("/contact")}
                className="px-8 py-3 bg-terracotta-500 text-white rounded-full
                         hover:bg-terracotta-600 transition-colors font-medium text-sm
                         shadow-soft hover:shadow-soft-lg"
              >
                {t("book")}
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-3">
              <LocaleSwitcher />
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-text-primary hover:text-terracotta-500 transition-colors"
                aria-label="Toggle menu"
                aria-expanded={isMobileMenuOpen}
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isMobileMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-text-primary/20 backdrop-blur-sm z-[105] lg:hidden"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-beige-100 z-[115] lg:hidden
                       shadow-soft-xl overflow-y-auto"
            >
              <div className="p-6">
                {/* Close button */}
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="absolute top-6 right-6 p-2 text-text-primary hover:text-terracotta-500"
                  aria-label="Close menu"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                {/* Logo */}
                <Link
                  href={getLocalizedHref("")}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-3xl font-serif font-semibold text-terracotta-600 mb-8"
                >
                  AMANAYA
                </Link>

                {/* Navigation Links */}
                <nav className="space-y-2">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        href={getLocalizedHref(link.href)}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`block px-4 py-3 rounded-lg text-lg font-medium transition-colors ${
                          isActive(link.href)
                            ? "bg-terracotta-100 text-terracotta-600"
                            : "text-text-primary hover:bg-beige-200"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                {/* CTA Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-8"
                >
                  <Link
                    href={getLocalizedHref("/contact")}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block w-full px-8 py-4 bg-terracotta-500 text-white text-center
                             rounded-full hover:bg-terracotta-600 transition-colors font-medium
                             shadow-soft"
                  >
                    {t("book")}
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
