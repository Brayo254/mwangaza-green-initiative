"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { FiArrowRight, FiWind, FiZap, FiSmile, FiCheck } from "react-icons/fi";
import Button from "@/components/Button";

const initiatives = [
  {
    icon: FiZap,
    title: "Clean Cookstoves",
    description:
      "We distribute subsidized energy-efficient Jiko stoves that use 50% less wood than traditional cookstoves, reducing deforestation and cooking costs.",
  },
  {
    icon: FiWind,
    title: "Briquette Production",
    description:
      "Local production sites turn agricultural waste like maize cobs and sugarcane bagasse into eco-friendly briquettes, providing a cheaper alternative to charcoal.",
  },
  {
    icon: FiSmile,
    title: "Health Impact",
    description:
      "Clean cookstoves dramatically reduce indoor air pollution, protecting families from respiratory diseases and improving overall health outcomes.",
  },
];

const faqs = [
  {
    question: "What is the Clean Energy Transition program?",
    answer:
      "Our Clean Energy Transition program tackles deadly indoor air pollution caused by traditional wood-burning stoves by distributing clean cookstoves and promoting eco-friendly briquettes.",
  },
  {
    question: "How much do the cookstoves cost?",
    answer:
      "We subsidize the cookstoves to make them affordable for low-income families. Contact us to learn about pricing and subsidy availability in your area.",
  },
  {
    question: "What are the health benefits?",
    answer:
      "Clean cookstoves reduce indoor air pollution by up to 70%, significantly lowering the risk of respiratory infections, eye problems, and other health issues, especially for women and children.",
  },
  {
    question: "Where can I get the briquettes?",
    answer:
      "We have local production sites across Nairobi and surrounding areas. Contact us to find the nearest distribution point or to learn about starting a production site.",
  },
];

const impacts = [
  "70% less indoor air pollution",
  "50% reduction in wood usage",
  "Lower household cooking costs",
  "Reduced deforestation",
  "Better respiratory health",
  "Income from briquette production",
];

export default function CleanEnergyPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center">
        <Image
          src="/image8.jpg"
          alt="Clean cooking"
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
            <h1 className="font-quattrocento text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Clean Energy Transition
            </h1>
            <p className="font-sans text-lg text-gray-200 leading-relaxed">
              Clean Cooking, Clear Lungs - Combating indoor air pollution through
              efficient cookstoves and sustainable briquettes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-quattrocento text-3xl font-bold text-accent mb-6">
                Cleaner Homes, Healthier Families
              </h2>
              <div className="space-y-4 font-sans text-accent3 leading-relaxed">
                <p>
                  Indoor air pollution from traditional wood-burning stoves is a
                  silent killer in Kenyan homes, causing respiratory diseases that
                  claim thousands of lives each year, especially among women and
                  children.
                </p>
                <p>
                  Our Clean Energy Transition program tackles this crisis on two
                  fronts: distributing efficient cookstoves and establishing local
                  production of eco-friendly briquettes.
                </p>
                <p>
                  We work with communities, local manufacturers, and health workers
                  to ensure every family has access to clean, affordable cooking
                  solutions.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative h-[400px] rounded-xl overflow-hidden"
            >
              <Image
                src="/image7.jpg"
                alt="Modern cookstove"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Initiatives */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-quattrocento text-3xl md:text-4xl font-bold text-accent mb-4">
              Our Approach
            </h2>
            <p className="font-sans text-accent3 max-w-2xl mx-auto">
              Two pillars of our clean energy transition.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {initiatives.map((initiative, index) => (
              <motion.div
                key={initiative.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 bg-secondary/10 rounded-lg flex items-center justify-center mb-6">
                  <initiative.icon className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="font-quattrocento text-xl font-bold text-accent mb-3">
                  {initiative.title}
                </h3>
                <p className="font-sans text-accent3 leading-relaxed">
                  {initiative.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-quattrocento text-3xl font-bold text-white mb-6">
                Real Impact
              </h2>
              <p className="font-sans text-white/80 mb-8 leading-relaxed">
                Our clean energy solutions create measurable improvements for
                families and the environment.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {impacts.map((impact) => (
                  <div
                    key={impact}
                    className="flex items-center gap-3 text-white"
                  >
                    <FiCheck className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="font-sans text-sm">{impact}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative h-[350px] rounded-xl overflow-hidden"
            >
              <Image
                src="/image9.jpg"
                alt="Happy family"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-quattrocento text-3xl font-bold text-accent mb-4">
              Switch to Clean Energy
            </h2>
            <p className="font-sans text-accent3 max-w-2xl mx-auto mb-8">
              Join thousands of families who have already made the switch to
              cleaner, healthier cooking.
            </p>
            <Link href="/contact">
              <Button variant="primary">Get a Cookstove</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-quattrocento text-3xl font-bold text-accent mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-6 shadow-sm border border-gray-100"
              >
                <h3 className="font-quattrocento text-lg font-bold text-accent mb-2">
                  {faq.question}
                </h3>
                <p className="font-sans text-accent3 leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}