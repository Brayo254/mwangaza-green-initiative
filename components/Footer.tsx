"use client";

import Link from "next/link";
import { FiFacebook, FiInstagram, FiTwitter, FiLinkedin, FiMail, FiMapPin, FiPhone } from "react-icons/fi";

const socialLinks = [
  { name: "Facebook", icon: FiFacebook, href: "#" },
  { name: "Instagram", icon: FiInstagram, href: "#" },
  { name: "Twitter", icon: FiTwitter, href: "#" },
  { name: "LinkedIn", icon: FiLinkedin, href: "#" },
];

const quickLinks = [
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Regenerate 100", href: "/initiatives/the-regenerate-100-program" },
  { name: "Waste-to-Wealth", href: "/initiatives/waste-to-wealth-micro-enterprises" },
  { name: "Miti Ni Uhai", href: "/initiatives/miti-ni-uhai" },
  { name: "Clean Energy", href: "/services/clean-energy-transition" },
];

export default function Footer() {
  return (
    <footer className="bg-accent text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand & Contact */}
          <div className="space-y-6">
            <h3 className="font-quattrocento text-2xl font-bold text-white">
              Mwangaza Green Initiative
            </h3>
            <p className="font-sans text-gray-300 text-sm leading-relaxed">
              Empowering communities across Kenya through regenerative agriculture,
              waste transformation, and clean energy solutions.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-300">
                <FiMapPin className="w-5 h-5 flex-shrink-0" />
                <span className="font-sans text-sm">Nairobi, Kenya</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <FiMail className="w-5 h-5 flex-shrink-0" />
                <a href="mailto:hello@mwangaza-green.co.ke" className="font-sans text-sm hover:text-primary transition-colors">
                  hello@mwangaza-green.co.ke
                </a>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <FiPhone className="w-5 h-5 flex-shrink-0" />
                <a href="tel:+254719316562" className="font-sans text-sm hover:text-primary transition-colors">
                  +254 719 316 562
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-quattrocento text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="font-sans text-gray-300 text-sm hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-quattrocento text-lg font-semibold mb-6">Our Programs</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/initiatives/the-regenerate-100-program"
                  className="font-sans text-gray-300 text-sm hover:text-primary transition-colors"
                >
                  Regenerate 100 Program
                </Link>
              </li>
              <li>
                <Link
                  href="/initiatives/waste-to-wealth-micro-enterprises"
                  className="font-sans text-gray-300 text-sm hover:text-primary transition-colors"
                >
                  Waste-to-Wealth Enterprises
                </Link>
              </li>
              <li>
                <Link
                  href="/initiatives/miti-ni-uhai"
                  className="font-sans text-gray-300 text-sm hover:text-primary transition-colors"
                >
                  Miti Ni Uhai Schools Project
                </Link>
              </li>
              <li>
                <Link
                  href="/services/clean-energy-transition"
                  className="font-sans text-gray-300 text-sm hover:text-primary transition-colors"
                >
                  Clean Energy Transition
                </Link>
              </li>
            </ul>
          </div>

          {/* Social & CTA */}
          <div>
            <h4 className="font-quattrocento text-lg font-semibold mb-6">Connect With Us</h4>
            <div className="flex gap-4 mb-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="w-10 h-10 rounded-full bg-accent2 flex items-center justify-center text-gray-300 hover:bg-primary hover:text-white transition-all"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 bg-primary text-white font-sans text-sm font-semibold rounded-lg hover:bg-opacity-90 transition-all"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-accent2">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-sans text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Mwangaza Green Initiative. All rights reserved.
            </p>
            <p className="font-sans text-gray-400 text-sm">
              Made with love by{" "}
              <a
                href="https://wa.me/254719316562"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Brian: +254 719 316 562
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}