"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { FiArrowRight, FiAward, FiSun, FiHelpCircle, FiChevronUp, FiChevronDown } from "react-icons/fi";
import Button from "@/components/Button";

const initiatives = [
  {
    title: "Regenerate 100 Program",
    description:
      "Transforming smallholder farms across the Rift Valley and Eastern regions through regenerative agroecology, cover cropping, and water harvesting techniques.",
    image: "/image1.jpg",
    href: "/initiatives/the-regenerate-100-program",
  },
  {
    title: "Waste-to-Wealth Micro-Enterprises",
    description:
      "Turning plastic waste into economic opportunities through community collection hubs, recycling into paving bricks, and upcycling into handbags and mats.",
    image: "/image2.jpg",
    href: "/initiatives/waste-to-wealth-micro-enterprises",
  },
  {
    title: "Miti Ni Uhai Schools Project",
    description:
      "Establishing School Forests across 200+ primary schools with indigenous trees, fruit trees, and STEM-based environmental curriculum.",
    image: "/image3.jpg",
    href: "/initiatives/miti-ni-uhai",
  },
  {
    title: "Clean Energy Transition",
    description:
      "Combating indoor air pollution through subsidized clean cookstoves and local production of eco-friendly agricultural waste briquettes.",
    image: "/image4.jpg",
    href: "/services/clean-energy-transition",
  },
];

const stats = [
  { value: 200, suffix: "+", label: "Schools Partnered" },
  { value: 50, suffix: "%", label: "Wood Saved" },
  { value: 5000, suffix: "+", label: "Farmers Trained" },
  { value: 1000, suffix: "+", label: "Trees Planted" },
];

const faqs = [
  {
    question: "How does Mwangaza Green Initiative work with local communities?",
    answer:
      "We partner directly with community groups, schools, and smallholder farmers to implement sustainable solutions. Our approach focuses on capacity building, providing training and resources that empower communities to maintain and expand these initiatives independently.",
  },
  {
    question: "What makes your approach different from traditional NGO programs?",
    answer:
      "We focus on regenerative solutions that create lasting environmental and economic impact. Rather than temporary aid, we build micro-enterprises and educational programs that continue generating value for communities long after our initial intervention.",
  },
  {
    question: "How can I get involved or support your work?",
    answer:
      "We welcome partnerships with organizations, volunteers, and donors. You can reach out through our contact page to learn about collaboration opportunities, donations, or volunteer programs.",
  },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

function FAQItem({ faq, index }: { faq: { question: string; answer: string }; index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left cursor-pointer"
      >
        <h3 className="font-quattrocento text-lg font-bold text-accent">
          {faq.question}
        </h3>
        {isOpen ? (
          <FiChevronUp className="w-5 h-5 text-primary flex-shrink-0" />
        ) : (
          <FiChevronDown className="w-5 h-5 text-primary flex-shrink-0" />
        )}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 pb-6">
              <p className="font-sans text-accent3 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center">
        <Image
          src="/image5.jpg"
          alt="Lush green landscape"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-accent/90 via-accent/70 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h1 className="font-quattrocento text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Growing Kenya&apos;s Future Through Regeneration
            </h1>
            <p className="font-sans text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
              Mwangaza Green Initiative empowers communities across Kenya with
              sustainable agriculture, waste transformation, and clean energy
              solutions that protect the environment while creating economic
              opportunities.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/about">
                <Button variant="primary">Learn More</Button>
              </Link>
              <Link href="/contact">
                <Button variant="secondary">Get Involved</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="font-quattrocento text-4xl md:text-5xl font-bold text-white mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="font-sans text-gray-200 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Initiatives Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-quattrocento text-3xl md:text-4xl font-bold text-accent mb-4">
              Our Initiatives
            </h2>
            <p className="font-sans text-accent3 max-w-2xl mx-auto">
              We tackle environmental challenges while creating sustainable
              economic opportunities for Kenyan communities.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {initiatives.map((initiative, index) => (
              <motion.div
                key={initiative.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={initiative.image}
                    alt={initiative.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="font-quattrocento text-xl font-bold text-accent mb-3">
                    {initiative.title}
                  </h3>
                  <p className="font-sans text-accent3 leading-relaxed mb-6">
                    {initiative.description}
                  </p>
                  <Link
                    href={initiative.href}
                    className="inline-flex items-center gap-2 text-primary font-sans font-semibold hover:gap-3 transition-all cursor-pointer"
                  >
                    Learn More <FiArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-accent2">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-quattrocento text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Make a Difference?
            </h2>
            <p className="font-sans text-gray-300 max-w-2xl mx-auto mb-8">
              Join us in building a sustainable future for Kenya. Whether you want
              to volunteer, partner, or learn more, we would love to hear from you.
            </p>
            <Link href="/contact">
              <Button variant="primary">Get in Touch</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-quattrocento text-3xl md:text-4xl font-bold text-accent mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <FAQItem key={faq.question} faq={faq} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}