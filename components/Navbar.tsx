"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { FiMenu, FiX } from "react-icons/fi";

const initiatives = [
  {
    name: "Regenerate 100 Program",
    href: "/initiatives/the-regenerate-100-program",
  },
  {
    name: "Waste-to-Wealth Micro-Enterprises",
    href: "/initiatives/waste-to-wealth-micro-enterprises",
  },
  {
    name: "Miti Ni Uhai (Trees are Life)",
    href: "/initiatives/miti-ni-uhai",
  },
  {
    name: "Clean Energy Transition",
    href: "/services/clean-energy-transition",
  },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isInitiativesOpen, setIsInitiativesOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <span className="font-quattrocento text-2xl font-bold text-primary">
              Mwangaza Green
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`font-sans text-base font-medium transition-colors ${
                  isActive(link.href)
                    ? "text-primary"
                    : "text-accent hover:text-primary"
                }`}
              >
                {link.name}
              </Link>
            ))}

            {/* Initiatives Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsInitiativesOpen(true)}
              onMouseLeave={() => setIsInitiativesOpen(false)}
            >
              <button className="flex items-center gap-1 font-sans text-base font-medium text-accent hover:text-primary transition-colors cursor-pointer">
                Initiatives
                <motion.span
                  animate={{ rotate: isInitiativesOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-xs"
                >
                  ▼
                </motion.span>
              </button>

              <AnimatePresence>
                {isInitiativesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-72 bg-white rounded-lg shadow-xl border border-gray-100 py-2"
                  >
                    {initiatives.map((initiative) => (
                      <Link
                        key={initiative.href}
                        href={initiative.href}
                        className="block px-4 py-3 font-sans text-sm text-accent hover:text-primary hover:bg-gray-50 transition-colors"
                      >
                        {initiative.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-accent hover:text-primary cursor-pointer"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <FiX className="w-6 h-6" />
            ) : (
              <FiMenu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-gray-100"
          >
            <div className="px-6 py-4 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block font-sans text-base font-medium ${
                    isActive(link.href)
                      ? "text-primary"
                      : "text-accent"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <div className="pt-2 border-t border-gray-100">
                <p className="font-sans text-sm font-semibold text-accent mb-2">
                  Initiatives
                </p>
                {initiatives.map((initiative) => (
                  <Link
                    key={initiative.href}
                    href={initiative.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-2 pl-4 font-sans text-sm text-accent hover:text-primary"
                  >
                    {initiative.name}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}